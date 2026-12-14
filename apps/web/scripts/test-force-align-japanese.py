"""Japanese forced word joins: deterministic tests without synthesis/models."""
import hashlib
import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("japanese_forced", Path(__file__).with_name("force-align-japanese.py"))
helper = importlib.util.module_from_spec(spec)
spec.loader.exec_module(helper)


class JapaneseForcedTests(unittest.TestCase):
    def setUp(self):
        root = Path("I:/AI/asmr_director/qa/voice-group-analysis/python-tests")
        root.mkdir(parents=True, exist_ok=True)
        self.scratch = tempfile.TemporaryDirectory(dir=root)
        self.addCleanup(self.scratch.cleanup)
        self.source = Path(self.scratch.name) / "source.wav"
        # Continuous nonquiet PCM deliberately cannot pass normal quiet cutting.
        audio = helper.asr.np.sin(helper.asr.np.arange(86400) * .1) * .1
        helper.asr.sf.write(self.source, audio, 48000, subtype="PCM_16")
        self.clauses = ["少し休みましょう。", "お茶は温かいです。", "大丈夫。"]
        self.words = [{"text": "少し休みましょう", "start": .1, "end": .6},
                      {"text": "お茶は温かいです", "start": .6, "end": 1.2},
                      {"text": "大丈夫", "start": 1.2, "end": 1.7}]
        self.request = {"inputWav": str(self.source), "modelPath": "model", "mode": "prefix",
                        "clauses": self.clauses[:1], "inputText": "".join(self.clauses)}

    def run_alignment(self, request=None, words=None):
        words = self.words if words is None else words
        with patch.object(helper.asr, "transcribe", return_value=("".join(word["text"] for word in words), words)):
            return helper.force_align(request or self.request, model_provider=lambda _: None)

    def test_prefix_cuts_a_real_word_join_without_quiet_or_pcm_modification(self):
        before = self.source.read_bytes()
        result = self.run_alignment()
        self.assertEqual(result["method"], "asr_word_forced")
        self.assertEqual(result["cutFrames"], [28800])
        self.assertEqual(result["sourceSha256"], hashlib.sha256(before).hexdigest())
        self.assertEqual(result["words"], self.words)
        self.assertFalse(result["contentVerified"])
        self.assertEqual(before, self.source.read_bytes())

    def test_paragraph_returns_all_distinct_ordered_original_word_joins(self):
        result = self.run_alignment({**self.request, "mode": "paragraph", "clauses": self.clauses})
        self.assertEqual(result["cutFrames"], [28800, 57600])
        self.assertEqual([boundary["leftWordIndex"] for boundary in result["boundaries"]], [0, 1])

    def test_refuses_a_boundary_inside_one_asr_word(self):
        words = [{"text": "少し休みましょうお茶は温かいです", "start": .1, "end": 1.2}, self.words[-1]]
        with self.assertRaises(helper.asr.UnsafeGroup):
            self.run_alignment(words=words)

    def test_refuses_unrelated_low_match_and_out_of_order_audio(self):
        for words in [[{**self.words[0], "text": "全く違う文章"}, *self.words[1:]],
                      [self.words[0], {**self.words[1], "start": .5}, self.words[2]],
                      [self.words[0], {**self.words[1], "start": 1.2}, self.words[2]]]:
            with self.subTest(words=words), self.assertRaises((helper.asr.UnsafeGroup, helper.ctc.AlignmentError)):
                self.run_alignment(words=words)

    def test_kanji_only_japanese_is_kept_in_japanese_context(self):
        calls = []
        def transcribe(_model, _audio):
            calls.append(helper.asr._LANGUAGE.get())
            return "".join(word["text"] for word in self.words), self.words
        with patch.object(helper.asr, "transcribe", side_effect=transcribe):
            helper.force_align({**self.request, "mode": "paragraph", "clauses": self.clauses}, model_provider=lambda _: None)
        self.assertEqual(calls, ["ja"])
        self.assertEqual(helper.asr._LANGUAGE.get(), "zh")

    def test_rejects_a_transcript_with_only_partial_word_timestamps(self):
        with patch.object(helper.asr, "transcribe", return_value=("".join(self.clauses), self.words[:1])):
            with self.assertRaisesRegex(helper.ctc.AlignmentError, "incomplete_word_timestamps"):
                helper.force_align(self.request, model_provider=lambda _: None)

    def test_low_energy_search_stays_between_words_and_avoids_loud_midpoint(self):
        samples = helper.asr.np.full(96000, 8000, dtype="<i2")
        samples[45000:46000] = 0
        frame, selection = helper.select_word_cut(samples.tobytes(), .6, 1.1)
        self.assertGreaterEqual(frame, 45000)
        self.assertLess(frame, 46000)
        self.assertEqual(selection["searchStartFrame"], 28800)
        self.assertEqual(selection["searchEndFrame"], 52800)
        self.assertEqual(selection["method"], "gap_energy")
        self.assertEqual(selection["rmsDbfs"], -160)
        self.assertTrue(selection["zeroCrossing"])
        self.assertNotEqual(frame, round(.85 * 48000))

    def test_touching_words_use_their_join_without_searching_inside_either_word(self):
        samples = helper.asr.np.full(96000, 8000, dtype="<i2")
        frame, selection = helper.select_word_cut(samples.tobytes(), .6, .6)
        self.assertEqual(frame, 28800)
        self.assertEqual(selection["method"], "word_join")
        self.assertEqual(selection["searchStartFrame"], selection["searchEndFrame"])


if __name__ == "__main__":
    unittest.main()
