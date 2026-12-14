import { describe, expect, it } from "vitest";
import { selectAsrWordCut } from "./voice-forced-word-timing";

describe("source-PCM Japanese word gap cuts", () => {
  it("finds a quiet valley inside the word gap instead of cutting a loud sentence tail at the midpoint", () => {
    const samples = new Int16Array(96_000).fill(8000);
    samples.fill(0, 45_000, 46_000);
    const pcm = new Uint8Array(samples.buffer), before = pcm.slice();
    const { frame, selection } = selectAsrWordCut(pcm, .6, 1.1);
    expect(frame).toBeGreaterThanOrEqual(45_000); expect(frame).toBeLessThan(46_000);
    expect(selection).toMatchObject({ method: "gap_energy", searchStartFrame: 28_800, searchEndFrame: 52_800,
      rmsDbfs: -160, zeroCrossing: true });
    expect(pcm).toEqual(before);
  });
  it("does not search inside touching words, and refuses overlapping timestamps", () => {
    const pcm = new Uint8Array(new Int16Array(96_000).fill(8000).buffer);
    expect(selectAsrWordCut(pcm, .6, .6)).toMatchObject({ frame: 28_800, selection: { method: "word_join",
      searchStartFrame: 28_800, searchEndFrame: 28_800 } });
    expect(() => selectAsrWordCut(pcm, .7, .6)).toThrow();
  });
});
