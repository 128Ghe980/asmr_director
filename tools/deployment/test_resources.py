"""Exercise the runtime importer with tiny, self-contained ZIP64 fixtures."""
import hashlib
import io
import json
import os
import stat
import sys
import tempfile
import unittest
import warnings
import zipfile
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

if __package__:
    from . import resources
else:
    import resources


class ResourceTests(unittest.TestCase):
    def setUp(self):
        base = Path(__file__).absolute().parents[2] / ".local" / "tmp"
        base.mkdir(parents=True, exist_ok=True)
        scratch = tempfile.TemporaryDirectory(dir=base)
        self.addCleanup(scratch.cleanup)
        self.folder = Path(scratch.name)
        self.root = self.folder / "数据 目录"
        self.runtime = self.root / "runtime"
        self.archive = self.folder / "models.zip"
        self.files = {"spatial/test.sofa": b"test-sofa", "voxcpm2/model.bin": b"model-1234"}
        self.first, self.last = [self.runtime / name for name in self.files]
        manifest = self.folder / "resources.json"
        change = patch.object(resources, "MANIFEST", manifest)
        change.start()
        self.addCleanup(change.stop)
        self.write_manifest(self.files)
        self.pack(self.files.items())

    def write_manifest(self, files):
        rows = [{"path": path, "size": len(body), "sha256": hashlib.sha256(body).hexdigest()}
                for path, body in files.items()]
        resources.MANIFEST.write_text(json.dumps({"version": 1, "files": rows}), encoding="utf-8")

    def pack(self, entries):
        with zipfile.ZipFile(self.archive, "w") as archive:
            for name, body in entries:
                with archive.open(name, "w", force_zip64=True) as stream:
                    stream.write(body)

    def run_cli(self, install=True, error=None):
        args = ["resources.py", "--data-root", str(self.root)]
        if install:
            args += ["--archive", str(self.archive)]
        stderr = io.StringIO()
        with patch.object(sys, "argv", args), patch.object(resources, "CHUNK", 3), \
                redirect_stdout(io.StringIO()), redirect_stderr(stderr):
            status = resources.main()
        if error is None:
            self.assertEqual(status, 0, stderr.getvalue())
        else:
            self.assertNotEqual(status, 0)
            self.assertIn(error, stderr.getvalue())

    def test_read_only_verify_install_and_repeat(self):
        self.run_cli(install=False, error=self.first.name)
        self.assertFalse(self.root.exists())
        self.run_cli()
        self.run_cli(install=False)
        for name, body in self.files.items():
            self.assertEqual((self.runtime / name).read_bytes(), body)
        os.utime(self.first, (999999999, 999999999))
        before = self.first.stat().st_mtime_ns
        self.last.unlink()
        self.run_cli()
        self.run_cli()
        self.assertEqual(self.first.stat().st_mtime_ns, before)
        self.assertEqual(self.last.read_bytes(), b"model-1234")
        self.assertFalse(list(self.root.rglob("*.part")))

    def test_same_size_conflict_preserves_data_and_installs_nothing(self):
        self.last.parent.mkdir(parents=True)
        self.last.write_bytes(b"model-0000")
        self.run_cli(install=False, error=self.first.name)
        self.run_cli(error=self.last.name)
        self.assertFalse(self.first.exists())
        self.assertEqual(self.last.read_bytes(), b"model-0000")

    def test_bad_final_member_does_not_publish_earlier_files(self):
        self.pack([("spatial/test.sofa", b"test-sofa"), ("voxcpm2/model.bin", b"model-0000")])
        self.run_cli(error=self.last.name)
        self.assertFalse(any(p.is_file() for p in self.root.rglob("*")))

    def test_write_error_identifies_member_and_cleans_staging_files(self):
        with patch.object(resources.os, "fsync", side_effect=OSError("disk full")):
            self.run_cli(error=self.first.name)
        self.assertFalse(any(p.is_file() for p in self.root.rglob("*")))
        self.run_cli()

    def test_concurrent_creation_does_not_overwrite_the_new_target(self):
        def insert_conflict(_):
            if not self.first.exists():
                self.first.write_bytes(b"concurrent file")

        with patch.object(resources.os, "fsync", side_effect=insert_conflict):
            self.run_cli(error=self.first.name)
        self.assertEqual(self.first.read_bytes(), b"concurrent file")
        self.assertFalse(self.last.exists())
        self.assertFalse(list(self.root.rglob("*.part")))

    def test_existing_good_files_do_not_skip_archive_validation(self):
        self.run_cli()
        self.archive.write_bytes(self.archive.read_bytes().replace(b"model-1234", b"model-4321"))
        self.run_cli(error=self.last.name)
        self.run_cli(install=False)
        self.first.write_bytes(b"bad-model")
        self.run_cli(install=False, error=self.first.name)

    def test_extra_duplicate_missing_or_link_zip_members(self):
        link = zipfile.ZipInfo("voxcpm2/model.bin")
        link.create_system = 3
        link.external_attr = (stat.S_IFLNK | 0o777) << 16
        first, last = self.files.items()
        for entries, error in [
            ([first], self.last.name),
            ([first, last, first], self.first.name),
            ([first, last, ("../escaped", b"extra")], "escaped"),
            ([first, (link, last[1])], self.last.name),
            ([first, ("voxcpm2/model.bin", b"short")], self.last.name),
        ]:
            with self.subTest(entries=entries), warnings.catch_warnings():
                warnings.simplefilter("ignore", UserWarning)
                self.pack(entries)
                self.run_cli(error=error)
                self.assertFalse(self.root.exists())
        self.assertFalse((self.folder / "escaped").exists())

    def test_manifest_cannot_redirect_writes(self):
        for bad in ["../outside", "spatial/../outside", "spatial/AUX.dat", "spatial/test:stream",
                    "SPATIAL/test.sofa", "spatial/Test.sofa", "spatial/test.", r"spatial\evil"]:
            with self.subTest(bad=bad):
                self.write_manifest({**self.files, bad: b"bad"})
                self.run_cli(error="unsafe")
                self.assertFalse(self.root.exists())

    def test_directory_junction_or_symlink_is_not_followed(self):
        outside = self.folder / "outside"
        outside.mkdir()
        self.root.mkdir()
        if os.name == "nt":
            import _winapi
            _winapi.CreateJunction(str(outside), str(self.runtime))
            self.addCleanup(self.runtime.rmdir)
        else:
            self.runtime.symlink_to(outside, target_is_directory=True)
            self.addCleanup(self.runtime.unlink)
        self.run_cli(error="junction")
        self.assertEqual(list(outside.iterdir()), [])

    def test_hard_link_is_not_accepted_as_an_existing_file(self):
        outside = self.folder / "outside"
        outside.write_bytes(b"test-sofa")
        self.first.parent.mkdir(parents=True)
        os.link(outside, self.first)
        self.run_cli(error=self.first.name)
        self.assertEqual(outside.read_bytes(), b"test-sofa")
        self.assertFalse(self.last.exists())


if __name__ == "__main__":
    unittest.main()
