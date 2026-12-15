"""Configure a clean Windows studio. Never import an old workspace or secrets."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import re
import shutil
import socket
import subprocess
import sys
import tempfile
from zipfile import BadZipFile

if __package__:
    from . import resources
else:
    import resources

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
WEB = REPO / "apps/web"
CONFIG = REPO / ".local/deployment.json"


def data_root(path: Path) -> Path:
    root = path.absolute()
    if root == root.parent or root.name.lower() in ("ai", "temp") or ".." in root.parts:
        raise ValueError("Select a dedicated ASMR Director data folder, not a shared directory.")
    if root == REPO or root in REPO.parents or REPO in root.parents or root.resolve() != root:
        raise ValueError("Use a separate project data directory without junctions.")
    if root.exists() and not root.is_dir():
        raise ValueError(f"Not a directory: {root}")
    return root


def check_stopped(port: int) -> None:
    if not 1024 <= port <= 65535:
        raise ValueError("Invalid studio port.")
    with socket.socket() as probe:
        if probe.connect_ex(("127.0.0.1", port)) == 0:
            raise ValueError(f"Port {port} is in use. Stop the studio before rebuilding, or select a free port.")


def run(*args, **kwargs):
    subprocess.run([str(a) for a in args], check=True, **kwargs)


def install_venv(root: Path, name: str, torch_url: str | None) -> Path:
    folder = root / "runtime/python" / name
    if folder.resolve() != folder:
        raise ValueError(f"Linked environment path: {folder}")
    marker = folder / ".asmr-director-managed"
    if not folder.exists():
        folder.mkdir(parents=True)
        marker.touch(exist_ok=False)
    if not marker.is_file():
        raise ValueError(f"Refusing to change an unmanaged Python environment: {folder}")
    interpreter = folder / "Scripts/python.exe"
    if not interpreter.exists():
        run(sys.executable, "-m", "venv", folder)
    pip = (interpreter, "-m", "pip", "--disable-pip-version-check", "install")
    if name == "analysis":
        # Install in the isolated environment only, never into ComfyUI or the global interpreter.
        run(*pip, "torch==2.8.0", "--index-url", torch_url)
    run(*pip, "-r", HERE / f"requirements-{name}.txt")
    run(interpreter, "-m", "pip", "check")
    return interpreter


def environment(root, analysis, spatial, ffmpeg):
    runtime = root / "runtime"
    voice = runtime / "voxcpm2"
    return {key: str(value) for key, value in {
        "ASMR_DIRECTOR_RUNTIME_ROOT": runtime,
        "ASMR_NEXT_DIST_DIR": ".next",
        "ASMR_CLIP_ASSET_ROOT": runtime / "product-assets/clips/app",
        "ASMR_MIX_ASSET_ROOT": runtime / "storage/assets/mixes/app",
        "ASMR_VOICE_REFERENCE_ROOT": runtime / "voice-references",
        "ASMR_VOICE_REFERENCE_FFMPEG": ffmpeg,
        "ASMR_VOICE_WORK_ROOT": runtime / "voice-work",
        "ASMR_VOXCPM2_PROFILE_PATH": voice / "profile.json",
        "ASMR_VOXCPM2_PARAGRAPH_CLI_PATH": voice / "voxcpm2-cli.exe",
        "ASMR_VOICE_ANALYSIS_PYTHON": analysis,
        "ASMR_VOICE_ANALYSIS_MODEL": runtime / "faster-whisper-large-v3",
        "ASMR_VOICE_ALIGNMENT_PYTHON": analysis,
        "ASMR_VOICE_ALIGNMENT_MODEL": runtime / "forced-alignment",
        "ASMR_SPATIAL_PYTHON": spatial,
        "ASMR_SPATIAL_HRTF": runtime / "spatial/subj_A.sofa",
        "ASMR_SPATIAL_CACHE_ROOT": root / "cache/spatial",
        "ASMR_VIDEO_RUNNER_ROOT": REPO / "tools/comfy-batch",
    }.items()}


def save_config(config):
    CONFIG.parent.mkdir(exist_ok=True)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", delete=False, dir=CONFIG.parent) as out:
        path = Path(out.name)
        json.dump(config, out, ensure_ascii=False, indent=2)
        out.write("\n")
    try:
        path.replace(CONFIG)
    finally:
        path.unlink(missing_ok=True)


def setup(args):
    if sys.version_info < (3, 10):
        raise ValueError("Use Python 3.10+ for setup. Python 3.11 is recommended.")
    root = data_root(args.data_root)
    old = {}
    if CONFIG.exists():
        old = json.loads(CONFIG.read_text(encoding="utf-8-sig"))
        if old.get("version") != 1 or Path(old["dataRoot"]) != root:
            raise ValueError("Existing deployment points elsewhere. Review .local/deployment.json first.")
    port = args.port or old.get("port", 3001)
    check_stopped(port)
    if old and old["port"] != port:
        check_stopped(old["port"])
    if args.install_python:
        if not re.fullmatch(r"https://download\.pytorch\.org/whl/cu[0-9]{3}/?", args.torch_index_url or "") and not args.analysis_python:
            raise ValueError("Select an official CUDA wheel index for Torch 2.8 with -TorchIndexUrl.")
        if sys.version_info[:2] not in ((3, 11), (3, 12)):
            raise ValueError("Automatic venv creation requires Python 3.11 or 3.12.")
    for path in (args.analysis_python, args.spatial_python, args.ffmpeg):
        if path and not path.is_file():
            raise ValueError(f"Executable missing: {path}")
    for folder in ("service", "artifacts", "cache", "runtime", "tmp", "qa"):
        target = root / folder
        if target.resolve() != target:
            raise ValueError(f"Linked subdirectory: {target}")
    if not args.skip_web:
        npm = shutil.which("npm.cmd")
        if not npm or not shutil.which("node"):
            raise ValueError("Install Node.js and npm first.")
        for folder in ("node_modules", ".next"):
            target = WEB / folder
            if target.resolve() != target:
                raise ValueError(f"Refusing to rebuild a linked checkout: {target}")

    resources.restore(root, args.archive)
    for folder in ("service", "artifacts", "cache", "tmp", "qa"):
        (root / folder).mkdir(exist_ok=True)
    previous = old.get("env", {})

    def python_for(name, existing, key):
        if existing:
            return existing.absolute()
        if args.install_python:
            return install_venv(root, name, args.torch_index_url)
        return previous.get(key) or root / f"runtime/python/{name}/Scripts/python.exe"

    analysis = python_for("analysis", args.analysis_python, "ASMR_VOICE_ANALYSIS_PYTHON")
    spatial = python_for("spatial", args.spatial_python, "ASMR_SPATIAL_PYTHON")
    ffmpeg = (args.ffmpeg.absolute() if args.ffmpeg else
              previous.get("ASMR_VOICE_REFERENCE_FFMPEG") or shutil.which("ffmpeg") or "ffmpeg")
    env = environment(root, analysis, spatial, ffmpeg)
    if not args.skip_web:
        build_env = dict(os.environ, **env, NEXT_TELEMETRY_DISABLED="1")
        # Keep the build worker independent of the service and respect explicit Node limits.
        options = build_env.get("NODE_OPTIONS", "")
        if "--max-old-space-size" not in options.replace("_", "-"):
            build_env["NODE_OPTIONS"] = (options + " --max-old-space-size=4096").strip()
        if not args.skip_npm_ci:
            run(npm, "ci", "--prefer-offline", "--no-audit", "--no-fund", cwd=WEB, env=build_env)
        run(npm, "run", "build", "--", "--webpack", cwd=WEB, env=build_env)
    save_config({"version": 1, "dataRoot": str(root), "port": port, "env": env})
    print(f"Local configuration saved to {CONFIG}. Check the host with tools/doctor.ps1.")
    if not Path(env["ASMR_VOXCPM2_PROFILE_PATH"]).is_file():
        print("A first authorized voice is still required. See docs/DEPLOYMENT.md.")


def main():
    p = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    for key in ("data-root", "archive", "analysis-python", "spatial-python", "ffmpeg"):
        p.add_argument("--" + key, type=Path, required=key == "data-root")
    p.add_argument("--port", type=int)
    p.add_argument("--torch-index-url")
    for flag in ("install-python", "skip-web", "skip-npm-ci"):
        p.add_argument("--" + flag, action="store_true")
    try:
        setup(p.parse_args())
    except (OSError, ValueError, KeyError, BadZipFile, subprocess.CalledProcessError) as exc:
        p.exit(1, f"Setup failed: {exc}\n")


if __name__ == "__main__":
    main()
