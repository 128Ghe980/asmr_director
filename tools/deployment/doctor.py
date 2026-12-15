"""Read-only checks for the production workstation. No inference or media uploads."""
from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from http.client import HTTPException
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, build_opener

ROOT = Path(__file__).resolve().parents[2]
BATCH_FILES = (
    "runner.py", "workflow_api.json", "README.zh.md", "run.bat",
    "custom_nodes/asmr_director_audio/__init__.py",
    "custom_nodes/asmr_director_audio/requirements.txt",
    "custom_nodes/asmr_director_audio/README.zh.md",
)
PROCESSORS = (
    "render-processed-voice.py", "spatial_d/__init__.py", "spatial_d/core.py",
    "spatial_d/near_field.py", "spatial_d/motion_convolution.py",
)
# Additional classes inserted by build_graph and concat in tools/comfy-batch/runner.py.
BATCH_NODES = {"CLFSelectVideoTailFrames", "ImageFromBatch", "SaveImage", "TrimAudioDuration"}
CONCAT_NODES = {
    "LoadVideo", "ConcatenateVideo", "SaveVideo", "CLFLoadVideoTailFrames",
    "ComfyMathExpression", "EmptyAudio", "LoadAudio", "AudioMerge", "AudioConcat",
}
SOUND_NODES = {"AsmrDirectorMixAudio", "AsmrDirectorBalancedSpatialAudioV2", "AsmrDirectorSpatialAudio"}


def read_json(path):
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError
    return data


def has_file(path):
    return path.is_file() and path.stat().st_size > 0


def check_profile(path):
    """Check every reference, including non-default ones, as required by the Web loader."""
    if not has_file(path):
        return "未初始化音色，请先用 voice.py 建立获授权的参考"
    data = read_json(path)
    refs = data.get("references")
    if (data.get("version") != 1 or data.get("provider") != "voxcpm2"
            or not isinstance(refs, list) or not 1 <= len(refs) <= 40):
        return "profile.json 格式或参考数量无效"
    for key in ("cliPath", "baseModelPath", "acousticModelPath"):
        if not has_file(path.parent / data[key]):
            return f"profile.json 缺少 {key} 对应文件"
    seen = set()
    for number, ref in enumerate(refs, 1):
        if (not re.fullmatch("[A-Za-z0-9][A-Za-z0-9_-]{0,79}", ref["id"]) or ref["id"] in seen
                or not ref.get("displayName") or ref.get("licenseStatus") != "user_confirmed"
                or not ref.get("consentConfirmedAt")):
            return f"第 {number} 条参考的 ID、名称或授权记录无效"
        seen.add(ref["id"])
        if not has_file(path.parent / ref["audioPath"]):
            return f"第 {number} 条参考缺少录音"
        transcript = ref.get("promptTextPath")
        if transcript and not has_file(path.parent / transcript):
            return f"第 {number} 条参考缺少原文"
        if not transcript and ref.get("generationDefaults", {}).get("referenceMode") == "with_reference_text":
            return f"第 {number} 条参考要求设置原文"
    if data.get("defaultReferenceId") not in seen:
        return "默认参考 ID 未匹配"


def check_resources(runtime):
    manifest = read_json(ROOT / "tools/deployment/resources.json")
    missing = []
    for item in manifest["files"]:
        path = runtime / item["path"]
        if not path.is_file() or path.stat().st_size != item["size"]:
            missing.append(item["path"])
    if missing:
        return "缺少或大小异常 " + "、".join(missing) + "，请运行 resources.py"


def probe(args, timeout=20):
    # Never pass through subprocess logs, configuration or secrets to the report.
    env = dict(os.environ, HF_HUB_OFFLINE="1", TRANSFORMERS_OFFLINE="1",
               PYTHONDONTWRITEBYTECODE="1", CUDA_CACHE_DISABLE="1")
    return subprocess.run(args, stdin=subprocess.DEVNULL, capture_output=True,
                          timeout=timeout, check=False, env=env)


def check_node():
    result = probe(["node", "--version"])
    version = re.match(rb"v(\d+)\.(\d+)\.", result.stdout)
    if result.returncode or not version or tuple(map(int, version.groups())) < (20, 9):
        return "Next.js 需要 Node.js 20.9 以上版本"


NATIVE_DLLS = ("cudart64_110.dll", "cublas64_11.dll", "cublasLt64_11.dll",
               "nvcuda.dll", "msvcp140.dll", "vcruntime140.dll", "vcomp140.dll")


def check_native_libraries(executable):
    if os.name != "nt":
        return "本包要求 Windows x64"
    locations = [Path(executable).parent, Path(os.environ["SystemRoot"]) / "System32"]
    locations.extend(Path(d.strip('"')) for d in os.environ.get("PATH", "").split(os.pathsep)
                     if d and Path(d.strip('"')).is_absolute())
    absent = [name for name in NATIVE_DLLS if not any(has_file(folder / name) for folder in locations)]
    if absent:
        return "请检查 NVIDIA 驱动、CUDA 11.x 和 VC++ x64 运行库，缺少 " + "、".join(absent)


def check_ffmpeg(executable):
    result = probe([executable, "-version"])
    if result.returncode or not result.stdout.startswith(b"ffmpeg version "):
        return "无法验证 FFmpeg，请检查 ASMR_VOICE_REFERENCE_FFMPEG"


def check_python(executable, imports, cuda=False):
    code = imports + "\n"
    if cuda:
        code += "if not torch.cuda.is_available(): raise SystemExit(25)\n"
    result = probe([executable, "-B", "-c", code], timeout=90)
    if cuda and result.returncode == 25:
        return "PyTorch 无法使用 CUDA，中文强切不可用"
    if result.returncode:
        return "请检查解释器和依赖 " + imports


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def node_catalog(base):
    url = urlsplit(base)
    if (url.scheme not in ("http", "https") or not url.hostname or url.username is not None
            or url.query or url.fragment):
        raise ValueError
    opener = build_opener(ProxyHandler({}), NoRedirect())
    limit = 64 * 1024 * 1024
    with opener.open(base.rstrip("/") + "/object_info", timeout=10) as response:
        payload = response.read(limit + 1)
    if len(payload) > limit:
        raise ValueError
    info = json.loads(payload)
    if not isinstance(info, dict) or not info or not all(isinstance(item, dict) for item in info.values()):
        raise ValueError
    return set(info)


def check_comfy(base, classes, check):
    try:
        catalog = node_catalog(base)
    except (ValueError, OSError, HTTPException, UnicodeError):
        return "请核对服务状态与地址，只支持直接访问无凭据的 HTTP 或 HTTPS 地址"
    for label, group, optional in (("H3 分镜", classes | BATCH_NODES, False),
                                   ("多镜合片", CONCAT_NODES, False),
                                   ("ASMR 后处理", SOUND_NODES, True)):
        missing = sorted(group - catalog)
        check(label, lambda: missing and "缺少 " + "、".join(missing), optional=optional)


def main(argv=None):
    parser = argparse.ArgumentParser(description="检查本机 ASMR Director 的生产依赖")
    parser.add_argument("--comfy-url", help="提供后才会读取该 ComfyUI 的 /object_info")
    args = parser.parse_args(argv)
    errors = []

    def check(label, run, *, optional=False):
        try:
            issue = run()
        except (OSError, TypeError, AttributeError, ValueError, KeyError, HTTPException, subprocess.SubprocessError):
            issue = "无法读取或执行，请核对路径、配置及权限"
        if not issue:
            print("[通过]", label)
        elif optional:
            print("[可选]", label, issue)
        else:
            print("[缺项]", label, issue)
            errors.append(label)

    try:
        config = read_json(ROOT / ".local/deployment.json")
        env = config["env"]
        data = Path(config["dataRoot"])
        if config["version"] != 1 or not isinstance(env, dict) or not data.is_absolute():
            raise ValueError
    except (OSError, KeyError, TypeError, ValueError):
        print("[缺项] .local/deployment.json 不可用，请先运行 tools/setup.ps1")
        return 1

    web = ROOT / "apps/web"
    check("Python 3.10+", lambda: sys.version_info < (3, 10) and "请升级主解释器")
    check("Node.js", check_node)
    check("npm", lambda: not shutil.which("npm") and "请将 npm 加入 PATH")
    check("Next.js 依赖", lambda: not has_file(web / "node_modules/next/dist/bin/next") and "请执行 npm ci")
    check("Next.js 生产构建", lambda: not has_file(web / env.get("ASMR_NEXT_DIST_DIR", ".next") / "BUILD_ID")
          and "请构建生产版")
    check("音频资源大小", lambda: check_resources(data / "runtime"))
    check("VoxCPM2 音色与资源引用", lambda: check_profile(Path(env["ASMR_VOXCPM2_PROFILE_PATH"])))
    for key in ("ASMR_VOXCPM2_PARAGRAPH_CLI_PATH", "ASMR_SPATIAL_HRTF"):
        check(key, lambda: not has_file(Path(env[key])) and "文件缺失")
    for key, filename in (("ASMR_VOICE_ANALYSIS_MODEL", "model.bin"),
                          ("ASMR_VOICE_ALIGNMENT_MODEL", "pytorch_model.bin")):
        check(key, lambda: not has_file(Path(env[key]) / filename) and f"目录内未找到 {filename}")
    check("VoxCPM2 本机动态库", lambda: check_native_libraries(env["ASMR_VOXCPM2_PARAGRAPH_CLI_PATH"]))
    check("FFmpeg", lambda: check_ffmpeg(env["ASMR_VOICE_REFERENCE_FFMPEG"]))
    check("语音识别", lambda: check_python(env["ASMR_VOICE_ANALYSIS_PYTHON"],
          "import numpy, scipy.signal, soundfile; from opencc import OpenCC; from faster_whisper import WhisperModel"))
    check("中文对齐与 CUDA", lambda: check_python(env["ASMR_VOICE_ALIGNMENT_PYTHON"],
          "import numpy, scipy.signal, torch, accelerate; from opencc import OpenCC; "
          "from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor", cuda=True))
    check("空间音频", lambda: check_python(env["ASMR_SPATIAL_PYTHON"],
          "import numpy, scipy.signal, soundfile, h5py, pyloudnorm"))

    def check_runner():
        runner = Path(env["ASMR_VIDEO_RUNNER_ROOT"])
        missing = [name for name in BATCH_FILES if not has_file(runner / name)]
        missing.extend(name for name in PROCESSORS if not has_file(web / "scripts" / name))
        if missing:
            return "缺少 " + "、".join(missing)
        graph = read_json(runner / "workflow_api.json")
        classes = {node["class_type"] for node in graph.values()}
        if not classes or not all(isinstance(name, str) and name for name in classes):
            return "workflow_api.json 无效"
        if args.comfy_url is not None:
            check("ComfyUI /object_info", lambda: check_comfy(args.comfy_url, classes, check))

    check("批跑器与视频导出依赖", check_runner)
    if args.comfy_url is None:
        print("[跳过] 未指定 --comfy-url，未连接 ComfyUI")
    print(f"必需项异常 {len(errors)} 项。未验证策划服务、H3 权重、模型推理及实际合片。")
    return int(bool(errors))


if __name__ == "__main__":
    raise SystemExit(main())
