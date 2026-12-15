"""Fresh-host voice setup tests. All audio is synthetic and generated in .local/tmp."""

from contextlib import redirect_stderr, redirect_stdout
from datetime import datetime
import io
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import wave

if __package__:
    from . import voice
else:
    import voice


FFMPEG = shutil.which("ffmpeg")
PCM = b"\x10\x00\xf0\xff" * 8000


class VoiceSetupTests(unittest.TestCase):
    def setUp(self):
        tmp = Path(__file__).resolve().parents[2] / ".local" / "tmp"
        self.assertEqual(tmp.resolve(), tmp)
        tmp.mkdir(parents=True, exist_ok=True)
        workspace = tempfile.TemporaryDirectory(dir=tmp)
        self.addCleanup(workspace.cleanup)
        self.root = Path(workspace.name)
        self.engine = self.root / "runtime" / "voxcpm2"
        self.engine.mkdir(parents=True)
        self.profile = self.engine / "profile.json"
        self.voices = self.root / "runtime" / "voice-references"
        for filename in voice.ENGINE_FILES.values():
            (self.engine / filename).write_bytes(b"test only")
        self.audio = self.root / "录音 sample.wav"
        with wave.open(str(self.audio), "wb") as wav:
            wav.setparams((2, 2, 32000, 0, "NONE", "not compressed"))
            wav.writeframes((b"\x00\x10" * 32 + b"\x00\xf0" * 32) * 2000)
        self.options = ["--data-root", str(self.root), "--audio", str(self.audio)]
        self.consent = ["--confirm-consent"]

    def run_cli(self, extra):
        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            return voice.main(self.options + extra)

    def reject(self, extra):
        with self.assertRaises(SystemExit) as error:
            self.run_cli(extra)
        self.assertEqual(error.exception.code, 2)

    def reference(self, language):
        manifest = json.loads(self.profile.read_text(encoding="utf-8"))
        self.assertEqual(manifest["provider"], "voxcpm2")
        self.assertEqual(manifest["version"], 1)
        for key, name in voice.ENGINE_FILES.items():
            self.assertEqual(manifest[key], name)
        ref, = manifest["references"]
        self.assertEqual(ref["language"], language)
        self.assertEqual(ref["id"], manifest["defaultReferenceId"])
        self.assertEqual(ref["licenseStatus"], "user_confirmed")
        self.assertTrue(datetime.fromisoformat(ref["consentConfirmedAt"]).tzinfo)
        wav_file = (self.engine / ref["audioPath"]).resolve()
        self.assertTrue(wav_file.is_relative_to(self.voices))
        with wave.open(str(wav_file), "rb") as wav:
            self.assertEqual(wav.getparams()[:3], (1, 2, 16000))
            self.assertEqual(wav.getnframes(), ref["durationSeconds"] * 16000)
            self.assertTrue(any(wav.readframes(wav.getnframes())))
        return ref

    def test_explicit_consent_required_before_conversion(self):
        with patch.object(voice, "normalize") as convert:
            self.reject([])
            self.reject(["--confirm"])
            convert.assert_not_called()
        self.assertFalse(self.profile.exists())
        self.assertFalse(self.voices.exists())

    def test_existing_profile_is_never_overwritten(self):
        self.profile.write_bytes(b"preserve")
        with patch.object(voice, "normalize") as convert:
            self.reject(self.consent)
            convert.assert_not_called()
        self.assertEqual(self.profile.read_bytes(), b"preserve")
        self.assertFalse(self.voices.exists())

    def test_concurrent_creation_preserves_winner_and_cleans_own_files(self):
        def concurrent(*_):
            self.profile.write_bytes(b"winner")
            return PCM

        with patch.object(voice, "normalize", side_effect=concurrent):
            self.reject(self.consent)
        self.assertEqual(self.profile.read_bytes(), b"winner")
        self.assertEqual(list(self.voices.iterdir()), [])

    def test_unavailable_engine_and_bad_transcript(self):
        text = self.root / "text.txt"
        with patch.object(voice, "normalize") as convert:
            self.reject(self.consent + ["--language", "fr"])
            for content in [b"\xff", b" ! ", b"x" * 2001]:
                text.write_bytes(content)
                self.reject(self.consent + ["--transcript", str(text)])
            (self.engine / voice.ENGINE_FILES["baseModelPath"]).write_bytes(b"")
            self.reject(self.consent)
            convert.assert_not_called()
        self.assertFalse(self.profile.exists())

    def test_unsupported_file_rejected_before_ffmpeg(self):
        wrong = self.root / "sample.txt"
        wrong.write_bytes(PCM)
        self.options[-1] = str(wrong)
        with patch.object(voice.subprocess, "run") as run:
            self.reject(self.consent)
            run.assert_not_called()
        self.assertFalse(self.profile.exists())
        self.assertFalse(self.voices.exists())

    def test_invalid_conversion_does_not_publish(self):
        with patch.object(voice.subprocess, "run") as run:
            for pcm in (b"", bytes(32000), PCM[:8000], PCM + b"0", PCM * 31):
                run.return_value.stdout = pcm
                self.reject(self.consent)
            run.side_effect = subprocess.TimeoutExpired("ffmpeg", 60)
            self.reject(self.consent)
        self.assertFalse(self.profile.exists())
        self.assertFalse(self.voices.exists())

    def test_japanese_with_utf8_bom_transcript(self):
        source = self.audio.read_bytes()
        text = self.root / "台詞.txt"
        text.write_text("おやすみ。\n", encoding="utf-8-sig")
        with patch.object(voice.subprocess, "run") as run:
            run.return_value.stdout = PCM
            self.assertEqual(self.run_cli(self.consent + [
                "--language", "ja", "--transcript", str(text), "--ffmpeg", "local-ffmpeg",
            ]), 0)
            self.assertEqual(run.call_args.args[0][0], "local-ffmpeg")
        ref = self.reference("ja")
        self.assertEqual((self.engine / ref["promptTextPath"]).read_text(encoding="utf-8"), "おやすみ。")
        self.assertEqual(self.audio.read_bytes(), source)
        self.assertEqual(text.read_text(encoding="utf-8-sig"), "おやすみ。\n")

    @unittest.skipUnless(FFMPEG, "FFmpeg unavailable")
    def test_real_ffmpeg_wav(self):
        source = self.audio.read_bytes()
        self.assertEqual(self.run_cli(self.consent), 0)
        ref = self.reference("zh")
        self.assertNotIn("promptTextPath", ref)
        self.assertEqual(ref["durationSeconds"], 2)
        self.assertEqual(self.audio.read_bytes(), source)

    @unittest.skipUnless(FFMPEG, "FFmpeg unavailable")
    def test_real_ffmpeg_mp3(self):
        mp3 = self.root / "sample.MP3"
        subprocess.run([FFMPEG, "-nostdin", "-loglevel", "error", "-i", str(self.audio),
                        "-codec:a", "libmp3lame", str(mp3)], check=True)
        original = mp3.read_bytes()
        self.options[-1] = str(mp3)
        self.assertEqual(self.run_cli(self.consent), 0)
        self.assertAlmostEqual(self.reference("zh")["durationSeconds"], 2, delta=0.1)
        self.assertEqual(mp3.read_bytes(), original)


if __name__ == "__main__":
    unittest.main()
