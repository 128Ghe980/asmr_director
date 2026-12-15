"""Verify the release manifest, optionally restoring missing runtime files from a ZIP64."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import stat
import sys
import tempfile
import zipfile
from contextlib import ExitStack
from pathlib import Path
from typing import BinaryIO

MANIFEST = Path(__file__).with_name("resources.json")
ROOTS = {"voxcpm2", "spatial", "forced-alignment", "faster-whisper-large-v3"}
CHUNK = 4 * 1024 * 1024


def read_manifest() -> dict[str, tuple[int, str]]:
    data = json.loads(MANIFEST.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict) or data.get("version") != 1:
        raise ValueError(f"{MANIFEST}: unsupported manifest")
    rows = data.get("files")
    if not isinstance(rows, list) or not rows:
        raise ValueError(f"{MANIFEST}: missing file list")
    files = {}
    names = set()
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get("path"), str):
            raise ValueError(f"{MANIFEST}: invalid resource record")
        name, size, digest = row["path"], row.get("size"), row.get("sha256")
        parts = name.split("/")
        # Release paths are ASCII. Restrict even the local manifest to safe Windows names.
        if (len(parts) < 2 or parts[0] not in ROOTS or name.lower() in names or
                any(not re.fullmatch(r"[a-zA-Z0-9_][a-zA-Z0-9_.-]*", p) or p.endswith(".")
                    or re.fullmatch(r"(?i:con|aux|prn|nul|com[0-9]|lpt[0-9])", p.split(".")[0])
                    for p in parts)):
            raise ValueError(f"{MANIFEST}: unsafe or duplicate path {name!r}")
        if (type(size) is not int or size < 0 or not isinstance(digest, str)
                or not re.fullmatch(r"[0-9a-fA-F]{64}", digest)):
            raise ValueError(f"{MANIFEST}: invalid size or SHA-256 for {name}")
        files[name] = (size, digest.lower())
        names.add(name.lower())
    return files


def inspect_file(path: Path, create_parents: bool = False) -> os.stat_result | None:
    """Walk absolute paths without resolving a junction or dangling link first."""
    if ".." in path.parts:
        raise ValueError(f"Parent traversal refused: {path}")
    for part in [*reversed(path.parents), path]:
        try:
            info = part.lstat()
        except FileNotFoundError:
            if part == path or not create_parents:
                return None
            part.mkdir()
            info = part.lstat()
        if (stat.S_ISLNK(info.st_mode)
                or getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT):
            raise ValueError(f"Link or junction refused: {part}")
        if part == path:
            if not stat.S_ISREG(info.st_mode) or info.st_nlink > 1:
                raise ValueError(f"Expected a regular, unlinked file: {part}")
            return info
        if not stat.S_ISDIR(info.st_mode):
            raise ValueError(f"Expected a directory: {part}")


def check_archive(bundle: zipfile.ZipFile, files: dict[str, tuple[int, str]]) -> None:
    seen = set()
    for item in bundle.infolist():
        name = item.orig_filename
        if name not in files or name in seen or item.filename != name:
            raise ValueError(f"Unexpected or duplicate ZIP member: {name!r}")
        if (item.external_attr & (stat.FILE_ATTRIBUTE_DIRECTORY | stat.FILE_ATTRIBUTE_REPARSE_POINT)
                or stat.S_IFMT(item.external_attr >> 16) not in (0, stat.S_IFREG)
                or item.flag_bits & 1 or item.compress_type != zipfile.ZIP_STORED
                or item.compress_size != item.file_size or item.file_size != files[name][0]):
            raise ValueError(f"Invalid ZIP member type, encoding or size: {name}")
        seen.add(name)
    if missing := files.keys() - seen:
        raise ValueError("Missing ZIP member: " + ", ".join(sorted(missing)))


def verify_stream(source: BinaryIO, name: str, expected: tuple[int, str],
                  output: BinaryIO | None = None) -> None:
    digest = hashlib.sha256()
    count = 0
    while chunk := source.read(CHUNK):
        count += len(chunk)
        digest.update(chunk)
        if output is not None:
            output.write(chunk)
    if (count, digest.hexdigest()) != expected:
        raise ValueError(f"Size or SHA-256 mismatch: {name}")


def remove_temp(path: Path, original: os.stat_result) -> None:
    current = inspect_file(path)
    if current is not None and os.path.samestat(current, original):
        path.unlink()


def stage_member(stack: ExitStack, source: BinaryIO, name: str, expected: tuple[int, str],
                 target: Path) -> tuple[Path, os.stat_result]:
    if inspect_file(target, create_parents=True) is not None:
        raise FileExistsError(f"Target appeared during import: {target}")
    with tempfile.NamedTemporaryFile(dir=target.parent, suffix=".part", delete=False) as out:
        temp = Path(out.name)
        stack.callback(remove_temp, temp, os.fstat(out.fileno()))
        verify_stream(source, name, expected, out)
        out.flush()
        os.fsync(out.fileno())
        return temp, os.fstat(out.fileno())


def restore(root: Path, archive: Path | None = None) -> None:
    runtime = root.absolute() / "runtime"
    files = read_manifest()
    with ExitStack() as stack:
        bundle = None
        if archive is not None:
            archive = archive.absolute()
            if inspect_file(archive) is None:
                raise ValueError(f"Archive not found: {archive}")
            bundle = stack.enter_context(zipfile.ZipFile(archive))
            check_archive(bundle, files)

        # Check every existing target before creating anything.
        missing = set()
        for name, expected in files.items():
            target = runtime / name
            info = inspect_file(target)
            if info is None:
                if bundle is None:
                    raise ValueError(f"Missing resource: {target}")
                missing.add(name)
                continue
            if info.st_size != expected[0]:
                raise ValueError(f"Existing resource has a different size: {target}")
            print(f"Checking {name}", flush=True)
            with target.open("rb") as source:
                verify_stream(source, str(target), expected)
        if bundle is None:
            return

        # Verify *all* members, including files already installed. Only stage missing ones.
        staged = {}
        for name, expected in files.items():
            target = runtime / name
            print(f"Reading ZIP: {name}", flush=True)
            try:
                with bundle.open(name) as source:
                    if name in missing:
                        staged[target] = stage_member(stack, source, name, expected, target)
                    else:
                        verify_stream(source, name, expected)
            except (OSError, EOFError, zipfile.BadZipFile, NotImplementedError) as exc:
                raise ValueError(f"Cannot import {name}: {exc}") from exc

        # Nothing becomes visible under a final filename until the entire ZIP has passed.
        # Windows rename fails if a target appears. POSIX rename can overwrite, so use link.
        for target, (temp, original) in staged.items():
            current = inspect_file(temp)
            if (inspect_file(target) is not None or current is None
                    or not os.path.samestat(current, original) or current.st_size != original.st_size):
                raise FileExistsError(f"Target or staging file changed during import: {target}")
            if os.name == "nt":
                temp.rename(target)
            else:
                os.link(temp, target)
                temp.unlink()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-root", type=Path, required=True, help="Project data root containing runtime/")
    parser.add_argument("--archive", type=Path, help="Install missing resources from this ZIP, else verify only")
    args = parser.parse_args()
    try:
        restore(args.data_root, args.archive)
    except (OSError, ValueError, zipfile.BadZipFile, NotImplementedError) as exc:
        print(f"Resource check failed ({args.archive or args.data_root}): {exc}", file=sys.stderr)
        return 1
    print(f"Resource verification passed: {args.data_root / 'runtime'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
