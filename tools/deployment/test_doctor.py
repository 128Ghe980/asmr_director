"""Offline tests. No real interpreter probes, ComfyUI connections, models or user data."""
from contextlib import redirect_stdout
import io
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

if __package__:
    from . import doctor
else:
    import doctor


class DoctorTests(unittest.TestCase):
    def setUp(self):
        tmp = Path(__file__).resolve().parents[2] / ".local/tmp"
        self.assertEqual(tmp.resolve(), tmp)
        tmp.mkdir(parents=True, exist_ok=True)
        workspace = tempfile.TemporaryDirectory(dir=tmp)
        self.addCleanup(workspace.cleanup)
        self.root = Path(workspace.name)
        self.patch(doctor, "ROOT", self.root)
        self.native = self.patch(doctor, "check_native_libraries", return_value=None)
        self.patch(doctor.shutil, "which", return_value="npm")
        self.opener = self.patch(doctor, "build_opener")
        self.probe = self.patch(doctor, "probe", side_effect=self.fake_probe)
        runtime = self.root / "数据/runtime"
        self.profile = runtime / "voxcpm2/profile.json"
        self.config = self.root / ".local/deployment.json"
        runner = self.root / "batch"
        web = self.root / "apps/web"
        self.workflow = runner / "workflow_api.json"
        self.model = runtime / "asr/model.bin"
        self.cli = runtime / "voxcpm2/test-cli"
        for path in (self.model, self.cli, runtime / "align/pytorch_model.bin", runtime / "test.sofa",
                     runtime / "voxcpm2/test-voice", web / ".next/BUILD_ID", web / "node_modules/next/dist/bin/next",
                     *(runner / name for name in doctor.BATCH_FILES), *(web / "scripts" / name for name in doctor.PROCESSORS)):
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(b"x")
        self.write(self.root / "tools/deployment/resources.json", {
            "version": 1, "files": [{"path": "asr/model.bin", "size": 1, "sha256": "0" * 64}],
        })
        self.write(self.workflow, {"123": {"class_type": "TestH3"}})
        self.voice = {
            "version": 1, "provider": "voxcpm2", "cliPath": "test-cli", "baseModelPath": "../asr/model.bin",
            "acousticModelPath": str(self.model), "defaultReferenceId": "valid",
            "references": [{"id": "valid", "displayName": "shell", "licenseStatus": "user_confirmed",
                            "consentConfirmedAt": "2026-12-15T10:00:00Z", "audioPath": "test-voice"}],
        }
        self.write(self.profile, self.voice)
        self.write(self.config, {"version": 1, "dataRoot": str(runtime.parent), "env": {
            "ASMR_VOICE_ANALYSIS_PYTHON": "asr-python",
            "ASMR_VOICE_ALIGNMENT_PYTHON": "align-python",
            "ASMR_SPATIAL_PYTHON": "spatial-python",
            "ASMR_VOICE_ANALYSIS_MODEL": str(self.model.parent),
            "ASMR_VOICE_ALIGNMENT_MODEL": str(runtime / "align"),
            "ASMR_SPATIAL_HRTF": str(runtime / "test.sofa"),
            "ASMR_VOICE_REFERENCE_FFMPEG": "fake-ffmpeg",
            "ASMR_VOXCPM2_PROFILE_PATH": str(self.profile),
            "ASMR_VOXCPM2_PARAGRAPH_CLI_PATH": str(self.cli),
            "ASMR_VIDEO_RUNNER_ROOT": str(runner),
            "UNUSED_SECRET": "redacted_value",
        }})

    def patch(self, obj, attr, *args, **kwargs):
        mock = patch.object(obj, attr, *args, **kwargs)
        self.addCleanup(mock.stop)
        return mock.start()

    @staticmethod
    def fake_probe(args, **kwargs):
        stdout = b"v24.13.0" if args[0] == "node" else b"ffmpeg version 7.1"
        return subprocess.CompletedProcess(args, 0, stdout, b"redacted_value")

    @staticmethod
    def write(path, value):
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_text(json.dumps(value), encoding="utf-8")

    def check(self, code, *args):
        with redirect_stdout(io.StringIO()) as output:
            self.assertEqual(doctor.main(list(args)), code, output.getvalue())
        self.assertNotIn("redacted_value", output.getvalue())
        return output.getvalue()

    def test_local_only_honours_all_interpreters_without_model_calls(self):
        self.assertIn("未连接 ComfyUI", self.check(0))
        self.opener.assert_not_called()
        commands = [call.args[0] for call in self.probe.call_args_list]
        self.assertIn(["fake-ffmpeg", "-version"], commands)
        self.assertEqual({c[0] for c in commands if c[1] == "-B"}, {"asr-python", "align-python", "spatial-python"})
        self.assertFalse(any("from_pretrained" in str(c) for c in commands))

    def test_corrupt_manifest_resource_and_malformed_profile(self):
        self.model.write_bytes(b"wrong size")
        self.write(self.profile, {"version": 1})
        report = self.check(1)
        self.assertIn("asr/model.bin", report)
        self.assertIn("profile.json", report)

    def test_non_default_reference_and_default_id(self):
        self.voice["defaultReferenceId"] = "absent"
        self.write(self.profile, self.voice)
        self.assertIn("默认参考", self.check(1))
        self.voice["defaultReferenceId"] = "valid"
        self.voice["references"].append(dict(self.voice["references"][0], id="other", promptTextPath="missing.txt"))
        self.write(self.profile, self.voice)
        self.assertIn("第 2 条参考缺少原文", self.check(1))

    def test_missing_first_voice(self):
        self.profile.unlink()
        self.assertIn("voice.py", self.check(1))

    def test_invalid_config_and_missing_runner(self):
        self.workflow.unlink()
        self.assertIn("workflow_api.json", self.check(1))
        self.write(self.config, {"version": 0, "dataRoot": "relative"})
        self.assertIn("deployment.json", self.check(1))

    def test_missing_voice_libraries(self):
        self.native.return_value = "missing-test-library.dll"
        self.assertIn("VoxCPM2 本机动态库", self.check(1))

    def test_cuda_and_node_failures(self):
        def fail(args, **kwargs):
            return subprocess.CompletedProcess(args, 25 if args[0] == "align-python" else 0, b"v18.5.0")
        self.probe.side_effect = fail
        report = self.check(1)
        self.assertIn("无法使用 CUDA", report)
        self.assertIn("20.9", report)

    def test_comfy_explicit_get_only_and_optional_nodes(self):
        request = self.opener.return_value.open
        request.return_value.__enter__.return_value.read.return_value = json.dumps(
            {name: {} for name in doctor.BATCH_NODES | doctor.CONCAT_NODES | {"TestH3"}}
        ).encode()
        report = self.check(0, "--comfy-url", "http://127.0.0.1:8188/")
        request.assert_called_once_with("http://127.0.0.1:8188/object_info", timeout=10)
        self.assertIn("[可选] ASMR 后处理", report)
        request.return_value.__enter__.return_value.read.return_value = b'{"OtherNode":{}}'
        report = self.check(1, "--comfy-url", "http://localhost:8188")
        self.assertIn("TestH3", report)
        self.assertIn("CLFSelectVideoTailFrames", report)
        self.assertIn("ConcatenateVideo", report)

    def test_bad_comfy_url_and_timeout_do_not_leak_details(self):
        self.check(1, "--comfy-url", "http://user:redacted_value@localhost:8188")
        self.opener.assert_not_called()
        self.opener.return_value.open.side_effect = TimeoutError("redacted_value")
        self.assertIn("[缺项] ComfyUI", self.check(1, "--comfy-url", "http://localhost:8188"))


if __name__ == "__main__":
    unittest.main()
