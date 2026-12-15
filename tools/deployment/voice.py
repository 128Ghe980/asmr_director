"""Initialize the first authorized VoxCPM2 voice on a fresh ASMR Director host."""

from __future__ import annotations

import argparse
from contextlib import suppress
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import subprocess
import unicodedata
from uuid import uuid4
import wave


ENGINE_FILES = {
    "cliPath": "voxcpm2-cli.exe",
    "baseModelPath": "VoxCPM2-BaseLM-Q8_0.gguf",
    "acousticModelPath": "VoxCPM2-Acoustic-F16.gguf",
}
RATE = 16000


def read_transcript(path: Path) -> str:
    if not path.is_file() or path.stat().st_size > 8192:
        raise ValueError("请提供不超过 2000 字的 UTF-8 原文文件。")
    text = path.read_text(encoding="utf-8-sig").strip()
    if ("\0" in text or len(text.encode("utf-16-le")) > 4000
            or not any(not c.isspace() and not unicodedata.category(c).startswith("P") for c in text)):
        raise ValueError("原文应含有实际台词且不超过 2000 字。没有原文可省略 --transcript。")
    return text


def normalize(audio: Path, ffmpeg: str) -> bytes:
    extension = audio.suffix.lower()
    if (extension not in {".mp3", ".wav"} or not audio.is_file()
            or not 0 < audio.stat().st_size <= 32 * 1024 * 1024):
        raise ValueError("请提供一个不超过 32 MiB 的本地 WAV 或 MP3 文件。")
    # Decode at most one second beyond the limit to detect long files without
    # silently truncating the recording or breaking its transcript alignment.
    try:
        result = subprocess.run([
            ffmpeg, "-hide_banner", "-nostdin", "-loglevel", "error", "-xerror",
            "-protocol_whitelist", "file,pipe", "-f", extension[1:], "-i", str(audio.resolve()),
            "-t", "31", "-map", "0:a:0", "-vn", "-sn", "-dn", "-ac", "1", "-ar", str(RATE),
            "-c:a", "pcm_s16le", "-f", "s16le", "pipe:1",
        ], check=True, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL, timeout=60)
    except (OSError, subprocess.SubprocessError) as exc:
        raise ValueError("音频转换失败，请检查录音和 --ffmpeg 指定的 FFmpeg。") from exc
    pcm = result.stdout
    if len(pcm) % 2 or not RATE * 2 <= len(pcm) <= RATE * 2 * 30 or not any(pcm):
        raise ValueError("请提供 1 至 30 秒的有声录音，建议使用 3 至 8 秒清晰人声。")
    return pcm


def publish(staged: Path, profile: Path) -> None:
    """Publish the complete file without replacing a concurrent setup."""
    if os.name == "nt":
        # Windows rename fails if the destination exists, including on exFAT.
        staged.rename(profile)
    else:
        os.link(staged, profile)
        # A failed unlink must not roll back the assets of a published profile.
        with suppress(OSError):
            staged.unlink()


def initialize(args: argparse.Namespace) -> Path:
    if not args.confirm_consent:
        raise ValueError("仅当你有权使用这份录音合成语音时，才可添加 --confirm-consent。")
    runtime = args.data_root.resolve() / "runtime"
    engine = runtime / "voxcpm2"
    references = runtime / "voice-references"
    if engine.resolve() != engine or references.resolve() != references:
        raise ValueError("请使用数据根内的实际运行目录，避免链接到其他位置。")
    profile = engine / "profile.json"
    if os.path.lexists(profile):
        raise FileExistsError("已有 profile.json，请在工作台添加其他声音。")
    for name in ENGINE_FILES.values():
        file = engine / name
        if not file.is_file() or not file.stat().st_size:
            raise ValueError(f"请先安装运行文件 {file}。")

    text = read_transcript(args.transcript) if args.transcript else None
    pcm = normalize(args.audio, args.ffmpeg)
    voice_id = f"user-{uuid4()}"
    folder = references / voice_id
    relative = f"../voice-references/{voice_id}"
    reference = {
        "id": voice_id, "displayName": "日语参考" if args.language == "ja" else "中文参考",
        "language": args.language, "durationSeconds": len(pcm) / (2 * RATE),
        "audioPath": f"{relative}/reference.wav", "licenseStatus": "user_confirmed",
        "consentConfirmedAt": datetime.now(timezone.utc).isoformat(timespec="milliseconds"),
    }
    manifest = {
        "version": 1, "provider": "voxcpm2", **ENGINE_FILES,
        "defaultReferenceId": voice_id, "references": [reference],
    }
    # Only this fresh directory belongs to this attempt. Never edit the source
    # recording, an existing voice, or the installed models.
    folder.mkdir(mode=0o700, parents=True)
    wav = folder / "reference.wav"
    transcript = folder / "reference.txt"
    staged = folder / "profile.tmp"
    try:
        with wav.open("xb") as stream, wave.open(stream, "wb") as output:
            output.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
            output.writeframes(pcm)
        if text:
            transcript.write_text(text, encoding="utf-8")
            reference["promptTextPath"] = f"{relative}/reference.txt"
        staged.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        publish(staged, profile)
    except Exception:
        for file in (staged, transcript, wav):
            file.unlink(missing_ok=True)
        folder.rmdir()
        raise
    return profile


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="首次安装时，添加一条已获授权的 VoxCPM2 参考声音。",
                                     allow_abbrev=False)
    parser.add_argument("--data-root", required=True, type=Path, help="ASMR Director 数据根目录")
    parser.add_argument("--audio", required=True, type=Path, help="1 至 30 秒 WAV 或 MP3，最多 32 MiB")
    parser.add_argument("--language", choices=("zh", "ja"), default="zh", help="录音语言，默认 zh")
    parser.add_argument("--transcript", type=Path, help="可选的 UTF-8 录音原文文件")
    parser.add_argument("--ffmpeg", default="ffmpeg", help="FFmpeg 可执行文件路径")
    parser.add_argument("--confirm-consent", required=True, action="store_true", help="确认你有权用此录音合成语音")
    args = parser.parse_args(argv)
    try:
        profile = initialize(args)
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
    print(f"已建立第一条参考声音。配置文件为 {profile}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
