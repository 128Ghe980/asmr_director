import { z } from "zod";

const WordCutSelectionSchema = z.object({ method: z.enum(["word_join", "gap_energy"]),
  searchStartFrame: z.number().int().nonnegative(), searchEndFrame: z.number().int().nonnegative(),
  energyStartFrame: z.number().int().nonnegative(), energyEndFrame: z.number().int().positive(),
  rmsDbfs: z.number().finite().min(-160).max(0), zeroCrossing: z.boolean() }).strict();
export type WordCutSelection = z.infer<typeof WordCutSelectionSchema>;

export const AsrForcedTimingFields = {
  method: z.literal("asr_word_forced"), mode: z.enum(["paragraph", "prefix"]),
  modelId: z.literal("faster-whisper-large-v3/cpu/int8"), language: z.literal("ja"),
  sourceTranscript: z.string().max(8000),
  words: z.array(z.object({ text: z.string().min(1).max(500), start: z.number().finite().nonnegative(),
    end: z.number().finite().nonnegative() }).strict()).min(1).max(2000),
  boundaries: z.array(z.object({ leftWordIndex: z.number().int().nonnegative(), rightWordIndex: z.number().int().positive(),
    targetSimilarity: z.number().min(.85).max(1), followingSimilarity: z.number().min(.85).max(1), selection: WordCutSelectionSchema }).strict()).max(31),
};

export type AsrForcedTiming = z.infer<z.ZodObject<typeof AsrForcedTimingFields>> & { sourceFrames: number; cutFrames: number[] };
const normalize = (value: string) => value.normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();

/** Native timestamps must be ordered, source-bound whole-word joins. */
export function hasValidAsrForcedWordTimes(value: AsrForcedTiming): boolean {
  let previous = 0;
  if (normalize(value.sourceTranscript) !== value.words.map(word => normalize(word.text)).join("")) return false;
  if (value.boundaries.length !== value.cutFrames.length) return false;
  for (const word of value.words) {
    if (word.start < previous - 1 / 48_000 || word.end < word.start || word.end > value.sourceFrames / 48_000 + 1 / 48_000) return false;
    previous = word.end;
  }
  return value.boundaries.every((boundary, index) => {
    const left = value.words[boundary.leftWordIndex], right = value.words[boundary.rightWordIndex];
    const selection = boundary.selection, frame = value.cutFrames[index];
    const geometry = selection.method === "word_join"
      ? selection.searchStartFrame === selection.searchEndFrame && frame === selection.searchStartFrame
      : selection.searchEndFrame > selection.searchStartFrame && frame >= selection.searchStartFrame && frame <= selection.searchEndFrame
        && selection.energyStartFrame >= selection.searchStartFrame && selection.energyEndFrame <= selection.searchEndFrame
        && selection.energyEndFrame - selection.energyStartFrame === Math.min(480, selection.searchEndFrame - selection.searchStartFrame)
        && Math.abs(frame - Math.floor((selection.energyStartFrame + selection.energyEndFrame) / 2)) <= 48;
    return left && right && boundary.rightWordIndex === boundary.leftWordIndex + 1
      && left.end > left.start && right.end > right.start
      && (index === 0 || boundary.leftWordIndex > value.boundaries[index - 1].leftWordIndex)
      && selection.searchStartFrame === Math.round(left.end * 48_000) && selection.searchEndFrame === Math.round(right.start * 48_000)
      && selection.energyEndFrame > selection.energyStartFrame && selection.energyEndFrame <= value.sourceFrames && geometry;
  });
}

/** Select only inside the observed inter-word gap; contiguous words use their shared join. */
export function selectAsrWordCut(pcm: Uint8Array, leftEnd: number, rightStart: number): { frame: number; selection: WordCutSelection } {
  const samples = new DataView(pcm.buffer, pcm.byteOffset, pcm.byteLength);
  const frames = pcm.length / 2, start = Math.round(leftEnd * 48_000), end = Math.round(rightStart * 48_000);
  if (!(start > 0 && start <= end && end < frames)) throw new Error("Invalid ASR word gap");
  const at = (frame: number) => samples.getInt16(frame * 2, true);
  let frame: number, windowStart: number, windowEnd: number, energy = 0;
  if (start === end) {
    frame = start; windowStart = Math.max(0, frame - 240); windowEnd = Math.min(frames, frame + 240);
    for (let index = windowStart; index < windowEnd; index++) energy += at(index) ** 2;
  } else {
    const width = Math.min(480, end - start), midpoint = (start + end) / 2;
    for (let index = start; index < start + width; index++) energy += at(index) ** 2;
    let best = energy; windowStart = start;
    for (let position = start + 1; position <= end - width; position++) {
      energy += at(position + width - 1) ** 2 - at(position - 1) ** 2;
      if (energy < best || (energy === best && Math.abs(position + width / 2 - midpoint) < Math.abs(windowStart + width / 2 - midpoint))) {
        best = energy; windowStart = position;
      }
    }
    energy = best; windowEnd = windowStart + width;
    const center = Math.floor((windowStart + windowEnd) / 2);
    let rank: number[] | undefined; frame = center;
    for (let position = Math.max(start, center - 48); position <= Math.min(end, center + 48); position++) {
      const left = at(position - 1), right = at(position);
      const candidate = [left * right <= 0 ? 0 : 1, Math.abs(left) + Math.abs(right), Math.abs(position - center), position];
      const difference = rank ? candidate.findIndex((value, index) => value !== rank![index]) : -1;
      if (!rank || (difference >= 0 && candidate[difference] < rank[difference])) { rank = candidate; frame = position; }
    }
  }
  const rms = Math.sqrt(energy / (windowEnd - windowStart)) / 32768;
  return { frame, selection: { method: start === end ? "word_join" : "gap_energy", searchStartFrame: start, searchEndFrame: end,
    energyStartFrame: windowStart, energyEndFrame: windowEnd, rmsDbfs: Number((20 * Math.log10(Math.max(rms, 1e-8))).toFixed(6)),
    zeroCrossing: at(frame - 1) * at(frame) <= 0 } };
}

function similarity(left: string, right: string) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1));
    previous = current;
  }
  return 1 - previous[right.length] / Math.max(1, left.length, right.length);
}

/** Independently bind claimed word joins to the saved complete script. */
export function hasValidAsrForcedWordText(value: AsrForcedTiming, clauses: string[], inputText: string): boolean {
  const text = normalize(inputText), normalized = clauses.map(normalize), target = normalized.join("");
  if (normalized.some(clause => !clause) || !text.startsWith(target)
    || (value.mode === "paragraph" ? text !== target : normalized.length !== 1 || target.length >= text.length)) return false;
  const offsets = value.mode === "prefix" ? [target.length] : normalized.slice(0, -1).map((_, index) => normalized.slice(0, index + 1).join("").length);
  return offsets.length === value.boundaries.length && offsets.every((offset, index) => {
    const boundary = value.boundaries[index];
    const before = value.words.slice(0, boundary.leftWordIndex + 1).map(word => normalize(word.text)).join("");
    const context = text.slice(offset, offset + 16);
    const after = value.words.slice(boundary.rightWordIndex).map(word => normalize(word.text)).join("").slice(0, context.length);
    return similarity(text.slice(0, offset), before) >= .85 && similarity(context, after) >= .85;
  });
}
