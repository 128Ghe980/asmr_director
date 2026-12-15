"""Isolated setup tests. Never install packages or open the production catalog."""
import argparse
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

if __package__:
    from . import setup_host as host
else:
    import setup_host as host


class SetupTests(unittest.TestCase):
    def setUp(self):
        base = host.REPO / ".local/tmp"
        base.mkdir(parents=True, exist_ok=True)
        scratch = tempfile.TemporaryDirectory(dir=base)
        self.addCleanup(scratch.cleanup)
        self.root = Path(scratch.name)
        self.data = self.root / "用户 数据"
        self.repo = self.root / "checkout"
        self.repo.mkdir()
        self.config = self.repo / ".local/deployment.json"
        self.patch(host, "REPO", self.repo)
        self.patch(host, "WEB", self.repo / "apps/web")
        self.patch(host, "CONFIG", self.config)
        self.restore = self.patch(host.resources, "restore",
                                  side_effect=lambda root, _: (root / "runtime").mkdir(parents=True, exist_ok=True))
        self.run = self.patch(host, "run")
        self.stop = self.patch(host, "check_stopped")
        self.patch(host.shutil, "which", return_value="tool")
        self.opts = argparse.Namespace(data_root=self.data, archive=None, port=None,
            ffmpeg=None, analysis_python=None, spatial_python=None, skip_web=True,
            skip_npm_ci=False, install_python=False, torch_index_url=None)

    def patch(self, obj, key, *args, **kwargs):
        m = patch.object(obj, key, *args, **kwargs)
        self.addCleanup(m.stop)
        return m.start()

    def test_rejects_shared_or_source_directories(self):
        for path in (self.repo, self.repo / "data", self.root / "AI", self.root / "temp"):
            with self.subTest(path=path), self.assertRaises(ValueError):
                host.data_root(path)

    def test_port_existing_interpreters_and_keys(self):
        exe = self.root / "python.exe"
        exe.touch()
        self.opts.analysis_python = exe
        self.opts.port = 32501
        host.setup(self.opts)
        self.opts.analysis_python = self.opts.port = None
        host.setup(self.opts)
        cfg = json.loads(self.config.read_text(encoding="utf-8"))
        self.assertEqual(cfg["port"], 32501)
        self.assertFalse(any("API" in name for name in cfg["env"]))
        self.assertEqual(cfg["env"]["ASMR_VOICE_ALIGNMENT_PYTHON"], str(exe))
        self.assertEqual(cfg["env"]["ASMR_VOXCPM2_PROFILE_PATH"],
                         str(self.data / "runtime/voxcpm2/profile.json"))
        self.assertEqual(cfg["env"]["ASMR_VIDEO_RUNNER_ROOT"], str(self.repo / "tools/comfy-batch"))
        self.run.assert_not_called()

    def test_no_migration_or_config_change_on_failure(self):
        host.setup(self.opts)
        original = self.config.read_bytes()
        self.opts.data_root = self.root / "elsewhere"
        with self.assertRaises(ValueError):
            host.setup(self.opts)
        self.opts.data_root = self.data
        self.opts.port = 33801
        self.restore.side_effect = ValueError("corrupt")
        with self.assertRaisesRegex(ValueError, "corrupt"):
            host.setup(self.opts)
        self.assertEqual(self.config.read_bytes(), original)

    def test_web_install_and_rebuild(self):
        self.opts.skip_web = False
        host.setup(self.opts)
        self.assertEqual([c.args[1] for c in self.run.call_args_list], ["ci", "run"])
        self.assertEqual(self.run.call_args_list[-1].args[-1], "--webpack")
        self.run.reset_mock()
        self.opts.skip_npm_ci = True
        host.setup(self.opts)
        self.assertEqual(self.run.call_count, 1)

    def test_automatic_install_is_opt_in_and_isolated(self):
        self.opts.install_python = True
        self.opts.torch_index_url = "https://example.invalid"
        with self.assertRaisesRegex(ValueError, "Torch"):
            host.setup(self.opts)
        self.opts.torch_index_url = "https://download.pytorch.org/whl/cu129"
        self.patch(host.sys, "version_info", (3, 11, 9))
        (self.data / "runtime/python/analysis").mkdir(parents=True)
        with self.assertRaisesRegex(ValueError, "unmanaged"):
            host.setup(self.opts)
        self.run.assert_not_called()

    def test_automatic_install_does_not_change_external_interpreters(self):
        self.opts.install_python = True
        self.opts.torch_index_url = "https://download.pytorch.org/whl/cu129"
        self.patch(host.sys, "version_info", (3, 11, 9))
        host.setup(self.opts)
        pip_calls = [c for c in self.run.call_args_list if "pip" in c.args]
        self.assertEqual(len(pip_calls), 5)
        for command in pip_calls:
            self.assertTrue(Path(command.args[0]).is_relative_to(self.data / "runtime/python"))
