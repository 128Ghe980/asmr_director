"""Explicit Japanese forced cuts from recognized whole-word timestamps.

This is not CTC alignment or content approval. It only accepts a unique ordered
word boundary with strong text anchors, then cuts the original PCM at the join.
"""
from __future__ import annotations

import argparse
import difflib
import hashlib
import importlib.util
import json
import math
from pathlib import Path


def _helper(name, filename):
    spec = importlib.util.spec_from_file_location(name, Path(__file__).with_name(filename))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


asr = _helper("japanese_voice_analysis", "analyze-voice-group.py")
ctc = _helper("japanese_source_protocol", "force-align-voice.py")


def select_word_cut(pcm, left_end, right_start):
    samples = asr.np.frombuffer(pcm, dtype="<i2")
    start, end = math.floor(left_end * asr.RATE + .5), math.floor(right_start * asr.RATE + .5)
    if not 0 < start <= end < len(samples):
        raise ctc.AlignmentError("invalid_pcm_cut")
    if start == end:
        frame = start
        window_start, window_end = max(0, frame - 240), min(len(samples), frame + 240)
        energy = sum(int(value) ** 2 for value in samples[window_start:window_end])
        method = "word_join"
    else:
        width = min(480, end - start)
        energy = sum(int(value) ** 2 for value in samples[start:start + width])
        best, window_start = energy, start
        midpoint = (start + end) / 2
        for position in range(start + 1, end - width + 1):
            energy += int(samples[position + width - 1]) ** 2 - int(samples[position - 1]) ** 2
            if energy < best or (energy == best and abs(position + width / 2 - midpoint) < abs(window_start + width / 2 - midpoint)):
                best, window_start = energy, position
        energy, window_end = best, window_start + width
        center = (window_start + window_end) // 2
        candidates = range(max(start, center - 48), min(end, center + 48) + 1)
        def rank(position):
            left, right = int(samples[position - 1]), int(samples[position])
            return (0 if left * right <= 0 else 1, abs(left) + abs(right), abs(position - center), position)
        frame = min(candidates, key=rank)
        method = "gap_energy"
    rms = math.sqrt(energy / (window_end - window_start)) / 32768
    return frame, {"method": method, "searchStartFrame": start, "searchEndFrame": end,
                   "energyStartFrame": window_start, "energyEndFrame": window_end,
                   "rmsDbfs": round(20 * math.log10(max(rms, 1e-8)), 6),
                   "zeroCrossing": int(samples[frame - 1]) * int(samples[frame]) <= 0}


def force_align(request, *, model_provider=None):
    source = ctc.read_source(request["inputWav"])
    token = asr._LANGUAGE.set("ja")
    try:
        clauses = [asr.normalize(clause) for clause in request["clauses"]]
        text = asr.normalize(request["inputText"])
        target = "".join(clauses)
        prefix = request["mode"] == "prefix"
        if (any(not clause for clause in clauses) or not text.startswith(target)
                or (prefix and (len(clauses) != 1 or len(target) >= len(text)))
                or (not prefix and text != target)):
            raise ctc.AlignmentError("input_text_mismatch")
        audio = asr.np.frombuffer(source["pcm"], dtype="<i2").astype(asr.np.float64) / 32768
        model = (model_provider or asr.load_model)(request["modelPath"])
        transcript, words = asr.transcribe(model, audio)
        if asr.normalize(transcript) != "".join(asr.normalize(word["text"]) for word in words):
            raise ctc.AlignmentError("incomplete_word_timestamps")
        duration, previous_end = source["sourceFrames"] / asr.RATE, 0
        if not words or len(words) > 2000:
            raise ctc.AlignmentError("boundary_unlocatable")
        for word in words:
            start, end = word["start"], word["end"]
            if (not math.isfinite(start) or not math.isfinite(end) or not previous_end <= start <= end <= duration + 1 / asr.RATE):
                raise ctc.AlignmentError("invalid_word_timestamps")
            previous_end = end
        offsets = [len(target)] if prefix else list(asr.np.cumsum([len(clause) for clause in clauses[:-1]]))
        cuts, boundaries, previous_cut = [], [], 0
        for offset in offsets:
            expected, following = text[:offset], text[offset:]
            terminal, similarity = asr.cutting_word_boundary(expected, following, words)
            context = following[:16]
            recognized_context = "".join(asr.normalize(word["text"]) for word in words[terminal + 1:])[:len(context)]
            context_similarity = difflib.SequenceMatcher(None, context, recognized_context, autojunk=False).ratio()
            if similarity < .85 or context_similarity < .85:
                raise ctc.AlignmentError("unreliable_word_boundary")
            left, right = words[terminal], words[terminal + 1]
            if left["end"] <= left["start"] or right["end"] <= right["start"]:
                raise ctc.AlignmentError("invalid_word_timestamps")
            frame, selection = select_word_cut(source["pcm"], left["end"], right["start"])
            if not previous_cut < frame < source["sourceFrames"]:
                raise ctc.AlignmentError("invalid_pcm_cut")
            cuts.append(frame)
            boundaries.append({"leftWordIndex": terminal, "rightWordIndex": terminal + 1,
                               "targetSimilarity": round(similarity, 6), "followingSimilarity": round(context_similarity, 6),
                               "selection": selection})
            previous_cut = frame
        return {"version": 1, "success": True, "method": "asr_word_forced", "mode": request["mode"],
                "sourceSha256": source["sourceSha256"],
                "inputTextSha256": hashlib.sha256(request["inputText"].encode("utf-8")).hexdigest(),
                "modelId": "faster-whisper-large-v3/cpu/int8", "language": "ja", "sampleRate": asr.RATE,
                "sourceFrames": source["sourceFrames"], "cutFrames": cuts, "sourceTranscript": transcript,
                "words": words, "boundaries": boundaries, "contentVerified": False}
    finally:
        asr._LANGUAGE.reset(token)


def process_request(path, **dependencies):
    try:
        request = ctc._parse_request(path)
    except (ctc.AlignmentError, OSError, ValueError, TypeError):
        return 2
    try:
        result = force_align(request, **dependencies)
    except (ctc.AlignmentError, asr.UnsafeGroup) as error:
        result = {"version": 1, "success": False, "code": str(error)}
    except Exception:
        result = {"version": 1, "success": False, "code": "alignment_failed"}
    asr.write_result(Path(request["outputJson"]), result)
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--request", required=True)
    raise SystemExit(process_request(parser.parse_args().request))
