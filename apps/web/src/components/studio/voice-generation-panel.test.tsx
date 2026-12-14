// @vitest-environment jsdom

import { StrictMode } from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getVoiceCandidateSourceFingerprint, type AudioCandidate } from "@/lib/asmr/audio-candidate";
import { demoProject } from "@/lib/asmr/mock-project";
import type { TimelineClip } from "@/lib/asmr/schema";
import { flattenClips } from "@/lib/asmr/view-model";
import { makeVoiceCandidateFixture } from "@/lib/asmr/voice-candidate-fixture";
import type { VoiceGenerationOptions } from "@/lib/asmr/voice-generation-options";
import type { VoiceLongTextResult } from "@/lib/asmr/voice-longtext-result";
import type { VoiceProviderCatalog } from "@/lib/asmr/voice-provider-catalog";
import type { VoiceRecognition } from "@/lib/asmr/voice-recognition";
import type { VoiceParagraphContext } from "@/lib/asmr/voice-paragraph-context";

import { VoiceGenerationPanel, type VoiceGenerationPanelProps } from "./voice-generation-panel";

const selectedClip = flattenClips(demoProject).find((clip) => clip.id === "voice_001")!;
const options: VoiceGenerationOptions = {
  provider: "gpt-sovits", voicePackId: "default", referenceMode: "with_reference_text", generationMode: "clip",
};
const catalog: VoiceProviderCatalog = {
  providers: [
    { id: "gpt-sovits", label: "GPT-SoVITS", available: true, defaultReferenceId: "default", references: [
      { id: "default", label: "原有声音", referenceModes: ["with_reference_text"] },
    ] },
    { id: "voxcpm2", label: "VoxCPM2", available: true, defaultReferenceId: "soft_zh", longText: { available: true, apiConfigured: true }, references: [
      { id: "normal_zh", label: "普通中文参考", referenceModes: ["reference_only"] },
      { id: "soft_zh", label: "温柔中文参考", referenceModes: ["reference_only", "with_reference_text"] },
    ] },
  ],
};

function candidate() {
  return makeVoiceCandidateFixture({ sourceFingerprint: getVoiceCandidateSourceFingerprint(selectedClip) });
}

function paragraphCandidate(): { take: AudioCandidate; context: VoiceParagraphContext } {
  const second = flattenClips(demoProject).find((clip) => clip.id === "voice_002")!;
  if (selectedClip.type !== "voice" || second.type !== "voice") throw new Error("Voice fixture required");
  const base = candidate();
  const context = { groupId: "paragraph_1", text: selectedClip.text + second.text,
    clips: [selectedClip, second].map((clip) => ({ clipId: clip.id, text: clip.text, emotion: clip.emotion, style: clip.style, pace: clip.pace })) };
  const asset = { assetId: "paragraph_first", uri: "asset://clip/paragraph_first", duration: 3 };
  const sourceAsset = { assetId: "paragraph_source", uri: "asset://clip/paragraph_source", duration: 5 };
  const take: AudioCandidate = { ...base, candidateId: "paragraph_candidate", asset,
    sourceFingerprint: getVoiceCandidateSourceFingerprint(selectedClip, undefined, context),
    provenance: { ...base.provenance, generationMode: "paragraph", paragraph: { version: 1, groupId: context.groupId,
      text: context.text, clipIds: context.clips.map((clip) => clip.clipId), sourceAsset, checkStatus: "passed", segments: [
        { clipId: selectedClip.id, text: selectedClip.text, asset, cutStartSeconds: 0, cutEndSeconds: 3,
          recognition: { stage: "complete", expectedText: selectedClip.text, followingText: second.text, sourceTranscript: context.text, targetTranscript: selectedClip.text } },
        { clipId: second.id, text: second.text, asset: { assetId: "paragraph_second", uri: "asset://clip/paragraph_second", duration: 2 }, cutStartSeconds: 3, cutEndSeconds: 5,
          recognition: { stage: "complete", expectedText: second.text, sourceTranscript: second.text, targetTranscript: second.text } },
      ] } } };
  return { take, context };
}

function manualParagraphCandidate() {
  const base = paragraphCandidate();
  if (selectedClip.type !== "voice") throw new Error("Voice fixture required");
  const clip = { ...selectedClip, text: "回来啦。" };
  const context = { ...base.context, text: "回来啦。先坐。", clips: base.context.clips.map((item, index) => ({ ...item, text: index ? "先坐。" : "回来啦。" })) };
  const textReview = { status: "needs_confirmation" as const, reason: "missing_final_particle" as const, expected: "回来啦", sourcePrefix: "回来了",
    expectedPinyin: "la5" as const, sourcePinyin: "le5" as const, similarity: 2 / 3,
    left: { transcript: "回来", words: [{ text: "回来", start: .1, end: 1 }], durationSeconds: 3 },
    right: { transcript: "先坐", words: [{ text: "先坐", start: .1, end: 1 }], durationSeconds: 2 },
    final: { transcript: "回来", words: [{ text: "回来", start: .1, end: 1 }], durationSeconds: 3 } };
  const take: AudioCandidate = { ...base.take, sourceFingerprint: getVoiceCandidateSourceFingerprint(clip, undefined, context), provenance: { ...base.take.provenance,
    paragraph: { ...base.take.provenance.paragraph!, text: context.text, checkStatus: "needs_confirmation",
      segments: base.take.provenance.paragraph!.segments.map((segment, index) => ({ ...segment, text: context.clips[index].text,
        recognition: { stage: "complete", expectedText: context.clips[index].text, ...(index ? {} : { followingText: context.clips[1].text, shortSentenceReview: textReview }),
          sourceTranscript: index ? "先坐" : "回来了先坐", targetTranscript: index ? "先坐" : "回来",
          sourceWords: index ? [{ text: "先坐", start: .1, end: 1 }] : [{ text: "回来了", start: .1, end: 1 }, { text: "先坐", start: 3.1, end: 4 }] }, ...(index ? {} : { textReview }) })) } } };
  return { take, context, clip, textReview };
}

function cuttingOnlyParagraphCandidate() {
  const fixture = manualParagraphCandidate();
  const paragraph = fixture.take.provenance.paragraph!;
  paragraph.checkStatus = "passed";
  for (const segment of paragraph.segments) {
    delete segment.textReview;
    if (segment.recognition) {
      segment.recognition.analysisMode = "cutting_only";
      delete segment.recognition.shortSentenceReview;
    }
  }
  return fixture;
}

function longTextCandidate() {
  const take = candidate();
  const longText: VoiceLongTextResult = {
    version: 1, analysisProvider: "api", analysisModel: "text-analysis-model", loudnessGainDb: 0, asrModel: "local-asr",
    groups: [0, 1, 2].map((index) => ({
      index, text: `慢慢放松，第 ${index + 1} 组。`, inputText: "慢慢放松。", paddingClauses: [], isFinal: index === 2, pauseAfter: "medium",
      seed: 901 + index, parameters: {}, asset: { assetId: `group_${index}`, uri: `asset://clip/group_${index}`, duration: 2 },
      internalPausesMs: [350], internalPauseClasses: ["medium"], leadingQuietMs: 0, trailingQuietMs: 0,
      transcript: "慢慢放松。", coverage: 1, cutStartSeconds: 0, cutEndSeconds: 2, attempts: 1,
    })),
    joins: [350, 440].map((actualDurationMs) => ({ durationMs: 350, actualDurationMs, source: "adjacent", category: "medium" })),
  };
  return { ...take, provenance: { ...take.provenance, generationMode: "long_text" as const, longText } };
}

function recognitionCandidate(group: Partial<VoiceLongTextResult["groups"][number]>) {
  const take = longTextCandidate();
  take.provenance.longText.groups = [{ ...take.provenance.longText.groups[0], isFinal: true, ...group }];
  take.provenance.longText.joins = [];
  return take;
}

function recognitionWithDifference(): VoiceRecognition {
  return {
    expectedText: "回来啦？外面是不是很冷？", sourceTranscript: "回来了，外面是不是很冷？快进来。",
    targetTranscript: "回来了，外面是不是很冷？", stage: "complete",
    contentComparison: { status: "different", similarity: 0.9, threshold: 0.9, substitutionCount: 1,
      expected: "回来啦外面是不是很冷", recognized: "回来了外面是不是很冷" },
  };
}

function props(overrides: Partial<VoiceGenerationPanelProps> = {}): VoiceGenerationPanelProps {
  return {
    options, onOptionsChange: vi.fn(), catalog, busy: false, candidates: [], selectedClip,
    onAdopt: vi.fn(), onDiscard: vi.fn(), onUndo: vi.fn(), canUndo: false, hasUndo: false,
    ...overrides,
  };
}

function control(name: string) {
  return screen.getByRole("combobox", { name }) as HTMLSelectElement;
}

function mockMediaCall(audio: HTMLAudioElement, method: "pause" | "load") {
  const mock = vi.fn();
  Object.defineProperty(audio, method, { value: mock, configurable: true });
  return mock;
}

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("voice generation panel", () => {
  it("lets users select Japanese text independently of the reference and preserves the choice across references", () => {
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" } });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(control("台词语言").value).toBe("auto");
    fireEvent.change(control("台词语言"), { target: { value: "ja" } });
    const japaneseOptions = { ...input.options, textLanguage: "ja" as const };
    expect(input.onOptionsChange).toHaveBeenLastCalledWith(japaneseOptions);
    view.rerender(<VoiceGenerationPanel {...input} options={japaneseOptions} />);
    expect(control("台词语言").value).toBe("ja");
    fireEvent.change(control("参考声音"), { target: { value: "normal_zh" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...japaneseOptions, voicePackId: "normal_zh", referenceMode: "reference_only" });
    view.rerender(<VoiceGenerationPanel {...input} options={japaneseOptions} busy />);
    expect(control("台词语言").disabled).toBe(true);
    fireEvent.change(control("台词语言"), { target: { value: "zh" } });
    expect(input.onOptionsChange).toHaveBeenCalledTimes(2);
  });

  it("offers normal adoption after cutting-only slices despite ASR word differences without extra text confirmation", () => {
    const { take, context, clip } = cuttingOnlyParagraphCandidate();
    const input = props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(), onRecheck: vi.fn(),
      options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("切分完成，待试听")).toBeTruthy();
    expect(screen.getByLabelText("候选 1 试听").getAttribute("src")).toContain("paragraph_first");
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByRole("button", { name: "确认并采用候选 1" })).toBeNull();
    expect(screen.queryByText(/各短句已通过文字|句尾语气词容错通过|台词已试听确认/)).toBeNull();
    const adopt = screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement;
    expect(adopt.disabled).toBe(false); fireEvent.click(adopt);
    expect(input.onAdopt).toHaveBeenCalledWith(take); expect(input.onConfirmText).not.toHaveBeenCalled();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} busy />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={{ ...context, text: context.text + "已修改。" }} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("offers force splitting for an ambiguous original without a playback, checkbox or confirmation gate", () => {
    const { take, context, clip } = cuttingOnlyParagraphCandidate();
    const paragraph = take.provenance.paragraph!;
    paragraph.checkStatus = "review";
    paragraph.failureRecognition = { ...paragraph.segments[0].recognition!, stage: "boundary_check" };
    paragraph.failedClipId = clip.id; paragraph.diagnosticCode = "ambiguous_boundary"; paragraph.segments = [];
    take.asset = paragraph.sourceAsset;
    const input = props({ selectedClip: clip, candidates: [take], onRecheck: vi.fn(), onCancelRecheck: vi.fn(), onForceSplit: vi.fn(), onCancelForceSplit: vi.fn(),
      options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("切点未确定 · 完整原音")).toBeTruthy();
    expect(screen.getByLabelText("候选 1 试听").getAttribute("src")).toContain("paragraph_source");
    expect(screen.getByRole("link", { name: "下载整段原音" })).toBeTruthy();
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByRole("button", { name: /重新切分|重新识别|取消切分/ })).toBeNull();
    expect(screen.queryByText(/可试听或重新切分/)).toBeNull();
    expect(screen.queryByRole("checkbox")).toBeNull(); expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "强制切分候选 1" }));
    expect(input.onForceSplit).toHaveBeenCalledWith(take);
    expect(input.onRecheck).not.toHaveBeenCalled(); expect(input.onAdopt).not.toHaveBeenCalled();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} busy forceSplittingCandidateId={take.candidateId} />);
    expect(screen.getByRole("button", { name: "强制切分候选 1" }).textContent).toBe("强制切分中…");
    expect((screen.getByRole("button", { name: "强制切分候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "取消强制切分" })); expect(input.onCancelForceSplit).toHaveBeenCalledOnce();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={{ ...context, text: context.text + "已修改。" }} />);
    expect((screen.getByRole("button", { name: "强制切分候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByRole("button", { name: /重新切分|重新识别|取消切分/ })).toBeNull();
    expect(input.onCancelRecheck).not.toHaveBeenCalled();
  });

  it("does not offer force splitting for ordinary clips, successful cuts or legacy text-review slices", () => {
    const input = props({ onForceSplit: vi.fn() });
    const view = render(<VoiceGenerationPanel {...input} candidates={[candidate()]} />);
    expect(screen.queryByRole("button", { name: /强制切分/ })).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} candidates={[recognitionCandidate({ checkStatus: "passed" })]} />);
    expect(screen.queryByRole("button", { name: /强制切分/ })).toBeNull();
    for (const fixture of [paragraphCandidate(), manualParagraphCandidate()]) {
      view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={fixture.context} candidates={[fixture.take]} />);
      expect(screen.queryByRole("button", { name: /强制切分/ })).toBeNull();
    }
  });

  it("labels forced output as awaiting listening and retains ordinary adoption and historical ASR", () => {
    const { take, context, clip } = cuttingOnlyParagraphCandidate();
    take.provenance.forcedSegmentation = { version: 1, method: "ctc_forced", sourceCandidateId: "original_review", createdAt: "2026-10-21T04:00:00.000Z", contentVerified: false,
      alignments: [{ method: "ctc_forced", mode: "paragraph", groupIndex: 0, sourceAssetId: "paragraph_source", sourceSha256: "a".repeat(64), inputTextSha256: "b".repeat(64),
        sampleRate: 48_000, sourceFrames: 240_000, contentVerified: false, modelId: "fixture-ctc", modelRevision: "fixture-revision", cutFrames: [144_000],
        characters: [{ char: "回", startSeconds: .1, endSeconds: .2, score: .00001 }] }] };
    const input = props({ selectedClip: clip, candidates: [take], onForceSplit: vi.fn() });
    render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("已强制切分，待试听")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /强制切分/ })).toBeNull();
    expect(screen.getByRole("link", { name: "下载整段原音" })).toBeTruthy();
    expect(screen.getByText("回来了先坐")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" })); expect(input.onAdopt).toHaveBeenCalledWith(take);
  });

  it("keeps cutting-only long-text group playback and ordinary adoption without claiming content verification", () => {
    const evidence: VoiceRecognition = { analysisMode: "cutting_only", stage: "complete", expectedText: "回来啦。",
      sourceTranscript: "回来先坐", targetTranscript: "回来", followingText: "先坐。" };
    const take = recognitionCandidate({ checkStatus: "passed", recognition: evidence, transcript: "回来", coverage: .5 });
    const input = props({ candidates: [take], options: { ...options, provider: "voxcpm2", generationMode: "long_text" } });
    render(<VoiceGenerationPanel {...input} />);
    expect(screen.getByLabelText("候选 1 第 1 组试听").getAttribute("src")).toBe("/api/assets/clip/group_0");
    expect(screen.getAllByText("切分完成，待试听。").length).toBeGreaterThan(0);
    expect(screen.queryByText(/容错通过|识别文字与源文一致|检查通过/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
  });

  it("offers ordinary adoption of historical text-review slices without requesting another confirmation", () => {
    const { take, context, clip } = manualParagraphCandidate();
    const input = props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(), options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("切分完成，待试听")).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByRole("button", { name: "确认并采用候选 1" })).toBeNull();
    expect(screen.getByLabelText("候选 1 短句 1 原声试听").getAttribute("src")).toBe("/api/assets/clip/paragraph_first");
    const adopt = screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement;
    expect(adopt.disabled).toBe(false); fireEvent.click(adopt);
    expect(input.onAdopt).toHaveBeenCalledWith(take); expect(input.onConfirmText).not.toHaveBeenCalled();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} busy />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={{ ...context, text: context.text + "已修改。" }} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows saved manual confirmation without claiming automatic text checks passed", () => {
    const { take, context, clip } = manualParagraphCandidate();
    const confirmationWarning = "短句音频已安全切分，部分文字待试听确认；请逐句确认后采用整段。";
    take.qualityWarnings = [confirmationWarning, "完整原音音量较低。"];
    take.provenance.paragraph!.manualTextConfirmation = { confirmedClipIds: [clip.id], sourceCandidateId: take.candidateId, confirmedAt: "2026-10-14T13:45:00.000Z" };
    const input = props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(), options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("历史试听确认记录已保存。")).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(false);
    expect(screen.queryByText(/各短句已通过文字、双侧识别/)).toBeNull();
    expect(screen.queryByText(/整段已通过 \d+ 个短句/)).toBeNull();
    expect(screen.getByText("历史识别文字存在字差，仅供参考；请试听并自行决定是否采用。")).toBeTruthy();
    expect(screen.queryByText(confirmationWarning)).toBeNull();
    expect(screen.getByText("完整原音音量较低。")).toBeTruthy();
    expect(take.qualityWarnings[0]).toBe(confirmationWarning);
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
  });

  it.each(["final_only", "source_only", "left_only", "both"])("labels a %s same-tone difference at its actual evidence location", (kind) => {
    const { take, context, clip: initialClip, textReview } = manualParagraphCandidate();
    const clip = { ...initialClip, text: "过来坐。" };
    context.clips[0].text = clip.text;
    context.text = clip.text + context.clips[1].text;
    take.sourceFingerprint = getVoiceCandidateSourceFingerprint(clip, undefined, context);
    take.provenance.paragraph!.text = context.text;
    const first = take.provenance.paragraph!.segments[0];
    first.text = clip.text;
    const finalText = kind === "final_only" || kind === "both" ? "过来做" : "过来坐";
    const sourceText = kind === "source_only" || kind === "both" ? "过来做" : "过来坐";
    const leftText = kind === "left_only" || kind === "both" ? "过来做" : "过来坐";
    first.textReview = { status: "needs_confirmation", reason: "same_tone_substitution", expected: "过来坐", sourcePrefix: sourceText, similarity: finalText === "过来坐" ? 1 : 2 / 3,
      differences: [{ index: 2, expected: "坐", recognized: "做", expectedPinyin: "zuo4", recognizedPinyin: "zuo4", rule: "same_tone" }],
      left: { transcript: leftText, words: [{ text: leftText, start: .1, end: 1 }], durationSeconds: 3 }, right: textReview.right,
      final: { transcript: finalText, words: [{ text: finalText, start: .1, end: 1 }], durationSeconds: 3 } };
    first.recognition = { ...first.recognition!, expectedText: first.text, sourceTranscript: sourceText + "先坐", targetTranscript: finalText,
      sourceWords: [{ text: sourceText, start: .1, end: 1 }, { text: "先坐", start: 3.1, end: 4 }], shortSentenceReview: first.textReview };
    const input = props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(),
      options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("短句识别（历史）").nextElementSibling?.textContent).toBe(finalText);
    expect(screen.getByText("整段原音识别").nextElementSibling?.textContent).toBe(sourceText + "先坐");
    expect(screen.getByText(/第 3 字：坐 → 做/)).toBeTruthy();
    if (leftText !== finalText) expect(screen.getByText("切点左侧识别").nextElementSibling?.textContent).toBe(leftText);
    expect(screen.queryByRole("checkbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take); expect(input.onConfirmText).not.toHaveBeenCalled();
  });

  it("identifies only the missing-particle window when final ASR retained the allowed particle variant", () => {
    const { take, context, clip, textReview } = manualParagraphCandidate();
    const first = take.provenance.paragraph!.segments[0];
    first.textReview = { ...textReview, final: { transcript: "回来了", words: [{ text: "回来了", start: .1, end: 1 }], durationSeconds: 3 } };
    first.recognition = { ...first.recognition!, targetTranscript: "回来了", shortSentenceReview: first.textReview };
    render(<VoiceGenerationPanel {...props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(),
      options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } })} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByText("短句识别（历史）").nextElementSibling?.textContent).toBe("回来了");
    expect(screen.getByText("切点左侧识别").nextElementSibling?.textContent).toBe("回来");
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("keeps every historical text-review slice playable and adopts only on the user ordinary action", () => {
    const { take, context, clip, textReview } = manualParagraphCandidate();
    context.clips[1].text = "坐下啦。";
    context.text = "回来啦。坐下啦。";
    take.sourceFingerprint = getVoiceCandidateSourceFingerprint(clip, undefined, context);
    const paragraph = take.provenance.paragraph!;
    paragraph.text = context.text;
    const first = paragraph.segments[0];
    const right = { transcript: "坐下啦", words: [{ text: "坐下啦", start: .1, end: 1 }], durationSeconds: 2 };
    first.textReview = { ...textReview, right };
    first.recognition = { ...first.recognition!, followingText: context.clips[1].text, sourceTranscript: "回来了坐下啦",
      sourceWords: [{ text: "回来了", start: .1, end: 1 }, { text: "坐下啦", start: 3.1, end: 4 }], shortSentenceReview: first.textReview };
    const second = paragraph.segments[1];
    second.text = context.clips[1].text;
    second.textReview = { ...textReview, expected: "坐下啦", sourcePrefix: "坐下啦", sourcePinyin: "la5", left: undefined, right: undefined,
      final: { transcript: "坐下", words: [{ text: "坐下", start: .1, end: 1 }], durationSeconds: 2 } };
    second.recognition = { stage: "complete", expectedText: second.text, sourceTranscript: "坐下啦", targetTranscript: "坐下",
      sourceWords: [{ text: "坐下啦", start: .1, end: 1 }], shortSentenceReview: second.textReview };
    const input = props({ selectedClip: clip, candidates: [take], onConfirmText: vi.fn(),
      options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getByLabelText("候选 1 短句 1 原声试听")).toBeTruthy();
    expect(screen.getByLabelText("候选 1 短句 2 原声试听")).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull(); expect(input.onAdopt).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take); expect(input.onConfirmText).not.toHaveBeenCalled();
  });

  it("keeps the short generation controls and paragraph candidates in their own workspace", () => {
    const { take, context } = paragraphCandidate();
    const short = candidate();
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" }, candidates: [short, take] });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="short" />);
    expect(control("生成方式").value).toBe("clip");
    expect(screen.getByLabelText("候选 1 试听").getAttribute("src")).toContain(short.asset.assetId);
    expect(screen.queryByLabelText("整段生成文案")).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} options={{ ...input.options, generationMode: "paragraph" }} />);
    expect(screen.queryByRole("combobox", { name: "生成方式" })).toBeNull();
    expect(screen.getByLabelText("候选 1 试听").getAttribute("src")).toContain("paragraph_first");
    expect(screen.getByLabelText("整段生成文案").textContent).toContain(context.text);
    expect((screen.getByLabelText("整段生成文案") as HTMLDetailsElement).open).toBe(false);
    expect(screen.getByLabelText("整段生成文案").querySelector("summary")?.textContent).toContain("生成范围");
    expect(screen.getByText("切分完成，待试听")).toBeTruthy();
    expect(screen.getByLabelText("候选 1 整段完整原音试听").getAttribute("src")).toContain("paragraph_source");
    expect(screen.getByRole("link", { name: "下载整段原音" }).getAttribute("href")).toContain("paragraph_source?download=1");
    expect(screen.getByLabelText("整段短句切分").children).toHaveLength(2);
  });
  it("invalidates paragraph adoption when another short sentence in the group changes", () => {
    const { take, context } = paragraphCandidate();
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "paragraph" }, candidates: [take] });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(false);
    const changed = { ...context, text: context.clips[0].text + "后半句已经修改。", clips: context.clips.map((clip, index) => index ? { ...clip, text: "后半句已经修改。" } : clip) };
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={changed} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("整段文案已修改，请重新生成。")).toBeTruthy();
  });
  it("preserves legacy review originals without exposing retry or group regeneration", () => {
    const { take, context } = paragraphCandidate();
    const review = { ...take, asset: take.provenance.paragraph!.sourceAsset,
      provenance: { ...take.provenance, paragraph: { ...take.provenance.paragraph!, checkStatus: "review" as const, segments: [] } } };
    const onRecheck = vi.fn();
    render(<VoiceGenerationPanel {...props({ candidates: [review], onRecheck, onRegenerateGroup: vi.fn(),
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "paragraph" } })} workspaceMode="paragraph" paragraphContext={context} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("完整原音 · 未保存切片")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /重新切分|重新识别/ })).toBeNull();
    expect(onRecheck).not.toHaveBeenCalled();
    expect(screen.queryByText("重生成内部组")).toBeNull();
    expect(screen.getByRole("link", { name: "下载整段原音" })).toBeTruthy();
    expect(screen.queryByText("未保存识别文本")).toBeNull();
  });
  it("renders one paragraph recognition disclosure using each short target and the successive source scope", () => {
    const { take, context } = paragraphCandidate();
    render(<VoiceGenerationPanel {...props({ candidates: [take], options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } })}
      workspaceMode="paragraph" paragraphContext={context} />);
    expect(screen.getAllByText("识别对照")).toHaveLength(1);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    expect(disclosure.open).toBe(false);
    expect(within(disclosure).getByText("整段原音识别").nextElementSibling?.textContent).toBe(context.text);
    expect(within(disclosure).getByText("剩余原音识别").nextElementSibling?.textContent).toBe(context.clips[1].text);
    expect(within(disclosure).getAllByText("目标台词").map((label) => label.nextElementSibling?.textContent)).toEqual(context.clips.map((clip) => clip.text));
    expect(within(disclosure).queryByText("未保存识别文本")).toBeNull();
    expect(within(disclosure).queryByText("本条试听与下载均为完整原音。")).toBeNull();
  });
  it("shows saved paragraph failure evidence without exposing a retry for stale candidates", () => {
    const { take, context } = paragraphCandidate();
    const failureRecognition: VoiceRecognition = { stage: "source_alignment", expectedText: context.clips[0].text,
      followingText: context.clips[1].text, sourceTranscript: "已保存的整段识别文字", alignment: { expected: "回来啦", recognizedPrefix: "回来了", reason: "uncertain_word_alignment" } };
    const review: AudioCandidate = { ...take, asset: take.provenance.paragraph!.sourceAsset, provenance: { ...take.provenance,
      paragraph: { ...take.provenance.paragraph!, checkStatus: "review", segments: [], diagnosticCode: "uncertain_word_alignment", failureRecognition, failedClipId: context.clips[0].clipId } } };
    const input = props({ candidates: [review], onRecheck: vi.fn(), options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    expect(within(disclosure).getByText("目标台词").nextElementSibling?.textContent).toBe(context.clips[0].text);
    expect(within(disclosure).getByText("整段原音识别").nextElementSibling?.textContent).toBe(failureRecognition.sourceTranscript);
    expect(within(disclosure).getByText("识别文字未能定位目标句的结束位置。")).toBeTruthy();
    expect(within(disclosure).queryByText("未保存识别文本")).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={{ ...context, text: context.text + "已修改。" }} />);
    expect(screen.queryByRole("button", { name: "重新切分候选 1" })).toBeNull();
  });
  it("scopes original-recording requests to the active audio workspace and resets on tab changes", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ recordings: [], truncated: false }) });
    vi.stubGlobal("fetch", fetcher);
    const input = props({ projectId: "project", options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" } });
    const view = render(<VoiceGenerationPanel {...input} workspaceMode="short" />);
    await waitFor(() => expect(fetcher).toHaveBeenCalledOnce());
    expect(new URL(String(fetcher.mock.calls[0][0]), "http://localhost").searchParams.get("workspaceMode")).toBe("short");
    const { context } = paragraphCandidate();
    view.rerender(<VoiceGenerationPanel {...input} workspaceMode="paragraph" paragraphContext={context} options={{ ...input.options, generationMode: "paragraph" }} />);
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
    expect(new URL(String(fetcher.mock.calls[1][0]), "http://localhost").searchParams.get("workspaceMode")).toBe("paragraph");
  });
  it("displays recovered paragraph failure evidence on saved originals without relabelling the first short target", async () => {
    const { context } = paragraphCandidate();
    const failureRecognition: VoiceRecognition = { stage: "source_alignment", expectedText: context.clips[0].text,
      followingText: context.clips[1].text, sourceTranscript: "此前已保存的整段识别结果", alignment: { expected: "回来啦", recognizedPrefix: "回来了", reason: "uncertain_word_alignment" } };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ truncated: false, recordings: [{
      recordingId: "current_11111111-2222-4333-8444-555555555555_1_1", runId: "11111111-2222-4333-8444-555555555555", group: 1, take: 1,
      expectedText: context.text, inputText: context.text, createdAt: "2026-10-14T08:20:00.000Z", duration: 5,
      audioUrl: "/api/voice-generation-recordings/current_11111111-2222-4333-8444-555555555555_1_1", status: "needs_review", historicalMatch: false,
      warning: "识别文字未能定位目标句的结束位置；请展开识别对照。", paragraphRecognition: { checkStatus: "review", clipIds: context.clips.map((clip) => clip.clipId),
        segments: [], diagnosticCode: "uncertain_word_alignment", failedClipId: context.clips[0].clipId, failureRecognition },
    }] }) }));
    render(<VoiceGenerationPanel {...props({ projectId: "p", options: { ...options, provider: "voxcpm2", generationMode: "paragraph" } })}
      workspaceMode="paragraph" paragraphContext={context} />);
    await screen.findByLabelText("完整原音 1 试听");
    const original = screen.getByRole("article", { name: "完整原音 1" });
    const evidence = within(original).getByText("识别对照").closest("details")!;
    expect(within(evidence).getByText("本条试听与下载均为完整原音。")).toBeTruthy();
    expect(within(evidence).getByText("整段台词").nextElementSibling?.textContent).toBe(context.text);
    expect(within(evidence).getByText("目标台词").nextElementSibling?.textContent).toBe(context.clips[0].text);
    expect(within(evidence).getByText("整段原音识别").nextElementSibling?.textContent).toBe(failureRecognition.sourceTranscript);
    expect(within(evidence).queryByText("未保存识别文本")).toBeNull();
  });
  it("does not expose a retry entry for saved, adopted or legacy long-text candidates", () => {
    if (selectedClip.type !== "voice") throw new Error("Voice fixture required");
    const take = recognitionCandidate({ text: selectedClip.text, inputText: selectedClip.text, internalPausesMs: [], internalPauseClasses: [] });
    take.provenance.longText.plan = { clauses: [selectedClip.text], groups: [{ start: 0, end: 0, text: selectedClip.text, pauseAfter: "medium" }], clausePauseClasses: [], provider: "rules", warnings: [] };
    const input = props({ candidates: [take], onRecheck: vi.fn(), onCancelRecheck: vi.fn() });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.queryByRole("button", { name: /重新切分|重新识别|取消切分/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
    for (const changes of [
      { selectedClip: { ...selectedClip, asset: { asset_id: take.asset.assetId, uri: take.asset.uri, duration: take.asset.duration } } },
      { busy: true, recheckingCandidateId: take.candidateId },
      { candidates: [candidate()] }, { candidates: [recognitionCandidate({})] },
    ]) {
      view.rerender(<VoiceGenerationPanel {...input} {...changes} />);
      expect(screen.queryByRole("button", { name: /重新切分|重新识别|取消切分/ })).toBeNull();
    }
    expect(screen.queryByText(/暂不能重新识别/)).toBeNull();
    expect(input.onRecheck).not.toHaveBeenCalled(); expect(input.onCancelRecheck).not.toHaveBeenCalled();
  });

  it("corrects only the exact legacy continuation warning for the same review group without mutating its candidate", () => {
    const text = "今天是不是又加班了？眼睛都红红的。";
    const legacy = `第 1 段“${text}”：识别文字与目标台词存在差异，已保留完整原音供试听，没有因此重新生成或丢弃录音。`;
    const unrelated = "识别文字与目标台词存在差异，请检查其他录音。";
    const take = recognitionCandidate({ text, checkStatus: "review", diagnosticCode: "unrecognized_continuation",
      recognition: { stage: "continuation_alignment", expectedText: text, sourceTranscript: "今天是不是又加班了眼睛都红红的嗯面快好了", followingText: "面快好了，" } });
    take.qualityWarnings = [legacy, unrelated];
    const before = JSON.stringify(take);
    const input = props({ candidates: [take] });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.queryByText(legacy)).toBeNull();
    expect(screen.getAllByRole("alert")[0].textContent).toContain("后续台词衔接未能定位");
    expect(screen.getByText(unrelated)).toBeTruthy();
    expect(JSON.stringify(take)).toBe(before);
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
    for (const group of [ { ...take.provenance.longText.groups[0], checkStatus: "passed" as const },
      { ...take.provenance.longText.groups[0], checkStatus: undefined },
      { ...take.provenance.longText.groups[0], diagnosticCode: "cut_text_mismatch" } ]) {
      view.rerender(<VoiceGenerationPanel {...input} candidates={[{ ...take, provenance: { ...take.provenance,
        longText: { ...take.provenance.longText, groups: [group] } } }]} />);
      expect(screen.getByText(legacy)).toBeTruthy();
      expect(screen.getByText(unrelated)).toBeTruthy();
    }
  });

  it("shows reference upload only for VoxCPM2 and locks selection during import without reporting generation", () => {
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" },
      onReferenceImported: vi.fn(), onReferenceCatalogRefresh: vi.fn(), onReferenceImportBusyChange: vi.fn() });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.getByRole("button", { name: "添加参考音频" })).toBeTruthy();
    view.rerender(<VoiceGenerationPanel {...input} referenceImportBusy />);
    expect(control("参考声音").disabled).toBe(true); expect(control("人声引擎").disabled).toBe(true);
    expect(screen.queryByText("正在生成")).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} options={options} />);
    expect(screen.queryByRole("button", { name: "添加参考音频" })).toBeNull();
    expect(screen.getByText(/添加参考音频请在/)).toBeTruthy();
  });

  it("previews a selected imported reference and stops the current clip preview when it plays", () => {
    const take = candidate();
    const withAudio: VoiceProviderCatalog = { providers: catalog.providers.map((provider) => provider.id === "voxcpm2" ? {
      ...provider, references: provider.references.map((reference) => reference.id === "soft_zh" ? { ...reference, audioUrl: "/api/voice-references/soft_zh/audio", durationSeconds: 15 } : reference),
    } : provider) };
    render(<VoiceGenerationPanel {...props({ catalog: withAudio, options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" }, candidates: [take] })} />);
    const referenceAudio = screen.getByLabelText("参考声音试听") as HTMLAudioElement;
    const candidateAudio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(screen.getByText("参考片段 · 15.0 秒")).toBeTruthy();
    const paused = mockMediaCall(candidateAudio, "pause"); fireEvent.play(candidateAudio); fireEvent.play(referenceAudio); expect(paused).toHaveBeenCalledOnce();
  });

  it("keeps successful source and cropped recognition collapsed beside the existing candidate actions", () => {
    const target = "回来啦？先坐一会儿。";
    const source = `${target}外面下雨了吗？`;
    const take = recognitionCandidate({ text: target, checkStatus: "passed", cutStartSeconds: 0.12, cutEndSeconds: 3.45,
      recognition: { expectedText: target, sourceTranscript: source, targetTranscript: target, stage: "complete" },
    });
    const input = props({ candidates: [take] });
    render(<VoiceGenerationPanel {...input} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    expect(disclosure.open).toBe(false);
    expect(screen.getByLabelText("候选 1 试听")).toBeTruthy();
    fireEvent.click(screen.getByText("识别对照"));
    expect(disclosure.open).toBe(true);
    expect(within(disclosure).getByText("完整原音识别").nextElementSibling?.textContent).toBe(source);
    expect(within(disclosure).getByText("目标台词").nextElementSibling?.textContent).toBe(target);
    expect(within(disclosure).getByText("裁剪后识别").nextElementSibling?.textContent).toBe(target);
    expect(within(disclosure).getByText("截取范围：0.12–3.45 秒。")).toBeTruthy();
    expect(within(disclosure).getByText("检查阶段：检查完成")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
  });

  it("shows a safely extracted candidate with recognized substitutions without labeling it a full-original fallback", () => {
    const recognition = recognitionWithDifference();
    const take = recognitionCandidate({ text: recognition.expectedText, checkStatus: "passed", cutStartSeconds: 0.1, cutEndSeconds: 2.5, recognition });
    const input = props({ candidates: [take] });
    render(<VoiceGenerationPanel {...input} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    expect(disclosure.open).toBe(false);
    fireEvent.click(screen.getByText("识别对照"));
    expect(within(disclosure).getByText("切分完成，待试听。")).toBeTruthy();
    expect(within(disclosure).getByText("截取范围：0.10–2.50 秒。")).toBeTruthy();
    expect(within(disclosure).getByText("文字相似度 90% · 阈值 90%")).toBeTruthy();
    expect(within(disclosure).getByText("第 3 字：啦 → 了")).toBeTruthy();
    expect(within(disclosure).queryByText(/保留完整原音|念错|读错/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
  });

  it("keeps the full-original fallback when content comparison passes but the group cut remains under review", () => {
    const recognition = { ...recognitionWithDifference(), stage: "target_validation" as const };
    const take = recognitionCandidate({ text: recognition.expectedText, checkStatus: "review", recognition });
    render(<VoiceGenerationPanel {...props({ candidates: [take] })} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    fireEvent.click(screen.getByText("识别对照"));
    expect(within(disclosure).getByText("保留完整原音，未采用裁剪。")).toBeTruthy();
    expect(within(disclosure).getByText("第 3 字：啦 → 了")).toBeTruthy();
    expect(within(disclosure).queryByText(/已截取目标片段/)).toBeNull();
  });

  it("explains an alignment failure with the actual recognized prefix and retained original", () => {
    const take = recognitionCandidate({ text: "回来啦？", checkStatus: "review", diagnosticCode: "uncertain_word_alignment",
      recognition: { expectedText: "回来啦？", sourceTranscript: "回来了，先坐一会儿。", stage: "source_alignment",
        alignment: { expected: "回来啦", recognizedPrefix: "回来了先坐", reason: "uncertain_word_alignment" },
      },
    });
    render(<VoiceGenerationPanel {...props({ candidates: [take] })} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    fireEvent.click(screen.getByText("识别对照"));
    expect(within(disclosure).getByText("保留完整原音，未采用裁剪。")).toBeTruthy();
    expect(within(disclosure).getByText("回来了，先坐一会儿。")).toBeTruthy();
    expect(within(disclosure).getByText("定位时识别前缀").nextElementSibling?.textContent).toBe("回来了先坐");
    expect(within(disclosure).getByText("检查阶段：目标句定位")).toBeTruthy();
    expect(within(disclosure).getByText("识别文字未能定位目标句的结束位置。")).toBeTruthy();
    expect(within(disclosure).queryByText("裁剪后识别")).toBeNull();
    expect(within(disclosure).queryByText(/录音与台词未能核对一致/)).toBeNull();
  });

  it("shows an unsuccessful cropped transcript without implying that the crop was adopted", () => {
    const take = recognitionCandidate({ text: "回来啦？", checkStatus: "review", diagnosticCode: "cut_text_mismatch",
      recognition: { expectedText: "回来啦？", sourceTranscript: "回来啦？慢慢来。", targetTranscript: "回来了", stage: "target_validation" },
    });
    render(<VoiceGenerationPanel {...props({ candidates: [take] })} />);
    const disclosure = screen.getByText("识别对照").closest("details")!;
    fireEvent.click(screen.getByText("识别对照"));
    expect(within(disclosure).getByText("尝试裁剪后识别（未采用）").nextElementSibling?.textContent).toBe("回来了");
    expect(within(disclosure).getByText("尝试裁剪后的识别文字未通过核对。")).toBeTruthy();
    expect(within(disclosure).getByText("保留完整原音，未采用裁剪。")).toBeTruthy();
  });

  it("distinguishes a saved empty recognition result from legacy candidates without recognition", () => {
    const take = recognitionCandidate({ checkStatus: "review", transcript: "旧字段不等于完整窗口识别",
      recognition: { expectedText: "回来啦？", sourceTranscript: "", stage: "unavailable" },
    });
    const input = props({ candidates: [take] });
    const view = render(<VoiceGenerationPanel {...input} />);
    let disclosure = screen.getByText("识别对照").closest("details")!;
    fireEvent.click(screen.getByText("识别对照"));
    expect(within(disclosure).getByText("本次未取得识别文本")).toBeTruthy();
    expect(within(disclosure).queryByText("未保存识别文本")).toBeNull();
    const legacy = recognitionCandidate({ transcript: "旧字段不等于完整窗口识别" });
    view.rerender(<VoiceGenerationPanel {...input} candidates={[legacy]} />);
    disclosure = screen.getByText("识别对照").closest("details")!;
    expect(within(disclosure).getByText("未保存识别文本")).toBeTruthy();
    expect(within(disclosure).queryByText("完整原音识别")).toBeNull();
    expect(within(disclosure).queryByText("旧字段不等于完整窗口识别")).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} candidates={[candidate()]} />);
    expect(within(screen.getByText("识别对照").closest("details")!).getByText("未保存识别文本")).toBeTruthy();
  });

  it("checks the sliding context for long-text candidates without invalidating ordinary clip takes", () => {
    const voiceContext = { version: 1 as const, followingClauses: ["接下来坐这里。"], isFinal: false };
    const longTake = { ...longTextCandidate(), candidateId: "window_take",
      sourceFingerprint: getVoiceCandidateSourceFingerprint(selectedClip, voiceContext) };
    const input = props({ voiceContext, candidates: [longTake, candidate()] });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(false);
    view.rerender(<VoiceGenerationPanel {...input} voiceContext={{ ...voiceContext, followingClauses: ["换到旁边坐吧。"] }} />);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "采用候选 2" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("exposes failed historical originals for playback and download while generation remains busy", async () => {
    const audioUrl = "/api/voice-generation-recordings/legacy_11111111-2222-4333-8444-555555555555_1_3";
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ recordings: [{
      recordingId: "legacy_11111111-2222-4333-8444-555555555555_1_3", runId: "11111111-2222-4333-8444-555555555555",
      group: 1, take: 3, createdAt: "2026-09-20T08:27:03.201Z", expectedText: "回来啦？", inputText: "回来啦？补充文案。",
      duration: 22.72, audioUrl, status: "needs_review", warning: "台词核对有疑问，请试听。", historicalMatch: true,
    }], truncated: false }) });
    vi.stubGlobal("fetch", fetcher);
    const input = props({ projectId: "project", busy: true, error: "台词未能核对一致。",
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" } });
    const view = render(<VoiceGenerationPanel {...input} />);
    const audio = await screen.findByLabelText("完整原音 1 试听");
    expect(audio.getAttribute("src")).toBe(audioUrl);
    expect(audio.hasAttribute("disabled")).toBe(false);
    const recordings = screen.getByRole("region", { name: "完整原始录音" }).querySelector("details")!;
    expect(recordings.open).toBe(true);
    expect(screen.getByRole("link", { name: "下载完整原音" }).getAttribute("href")).toBe(`${audioUrl}?download=1`);
    expect(screen.getByText("历史同文案")).toBeTruthy();
    expect(screen.getByText("台词未能核对一致。")).toBeTruthy();
    expect(String(fetcher.mock.calls[0][0])).toContain("projectId=project");
    fireEvent.click(screen.getByRole("button", { name: "刷新录音" }));
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
    view.rerender(<VoiceGenerationPanel {...input} busy={false} />);
    expect(recordings.open).toBe(true);
  });

  it.each(["needs_review", "checked"] as const)("shows saved recognition for a %s original without a candidate and keeps full-original playback", async (status) => {
    const audioUrl = "/api/voice-generation-recordings/current_11111111-2222-4333-8444-555555555555_1_1";
    const expectedText = "回来啦？";
    const sourceTranscript = "回来啦？先坐一会儿。";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ recordings: [{
      recordingId: "current_11111111-2222-4333-8444-555555555555_1_1", runId: "11111111-2222-4333-8444-555555555555",
      group: 1, take: 1, createdAt: "2026-09-21T08:00:00.000Z", expectedText, inputText: sourceTranscript,
      duration: 22.72, audioUrl, status, warning: "完整原音仍可试听。", historicalMatch: false,
      recognition: { stage: status === "checked" ? "complete" : "source_alignment", expectedText, sourceTranscript,
        ...(status === "checked" ? { targetTranscript: expectedText } : {}),
      },
    }], truncated: false }) }));
    render(<VoiceGenerationPanel {...props({ projectId: "project", candidates: [], error: status === "needs_review" ? "已取消生成。" : undefined,
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" },
    })} />);
    const audio = await screen.findByLabelText("完整原音 1 试听");
    fireEvent.click(screen.getByText("完整原始录音 · 1 条可试听"));
    const original = screen.getByRole("article", { name: "完整原音 1" });
    const disclosure = within(original).getByText("识别对照").closest("details")!;
    expect(disclosure.open).toBe(false);
    fireEvent.click(within(original).getByText("识别对照"));
    expect(disclosure.open).toBe(true);
    expect(within(disclosure).getByText("完整原音识别").nextElementSibling?.textContent).toBe(sourceTranscript);
    expect(within(disclosure).getByText("目标台词").nextElementSibling?.textContent).toBe(expectedText);
    expect(within(disclosure).getByText("本条试听与下载均为完整原音。")).toBeTruthy();
    expect(within(disclosure).queryByText(/已提取目标片段/)).toBeNull();
    expect(audio.getAttribute("src")).toBe(audioUrl);
    expect(within(original).getByRole("link", { name: "下载完整原音" }).getAttribute("href")).toBe(`${audioUrl}?download=1`);
    expect(screen.queryByRole("button", { name: /采用候选/ })).toBeNull();
  });

  it("shows accepted recognition differences on the original while playback and download still use the complete source", async () => {
    const audioUrl = "/api/voice-generation-recordings/current_11111111-2222-4333-8444-555555555555_1_1";
    const recognition = recognitionWithDifference();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ recordings: [{
      recordingId: "current_11111111-2222-4333-8444-555555555555_1_1", runId: "11111111-2222-4333-8444-555555555555",
      group: 1, take: 1, createdAt: "2026-09-23T08:00:00.000Z", expectedText: recognition.expectedText, inputText: recognition.sourceTranscript,
      duration: 23.36, audioUrl, status: "checked", warning: "检查已完成。这里保留模型输出的全部声音。", historicalMatch: false, recognition,
    }], truncated: false }) }));
    render(<VoiceGenerationPanel {...props({ projectId: "project", candidates: [],
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" },
    })} />);
    const audio = await screen.findByLabelText("完整原音 1 试听");
    fireEvent.click(screen.getByText("完整原始录音 · 1 条可试听"));
    const original = screen.getByRole("article", { name: "完整原音 1" });
    const disclosure = within(original).getByText("识别对照").closest("details")!;
    expect(disclosure.open).toBe(false);
    fireEvent.click(within(original).getByText("识别对照"));
    expect(within(disclosure).getByText("本条试听与下载均为完整原音。")).toBeTruthy();
    expect(within(disclosure).getByText("识别文字与源文有差异。")).toBeTruthy();
    expect(within(disclosure).getByText("文字相似度 90% · 阈值 90%")).toBeTruthy();
    expect(within(disclosure).getByText("第 3 字：啦 → 了")).toBeTruthy();
    expect(within(disclosure).queryByText(/已截取目标片段|未采用裁剪|念错|读错/)).toBeNull();
    expect(audio.getAttribute("src")).toBe(audioUrl);
    expect(within(original).getByRole("link", { name: "下载完整原音" }).getAttribute("href")).toBe(`${audioUrl}?download=1`);
  });

  it("polls originals during generation and stops polling after completion", async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ recordings: [], truncated: false }) });
    vi.stubGlobal("fetch", fetcher);
    const input = props({ projectId: "project", busy: true, options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" } });
    const view = render(<VoiceGenerationPanel {...input} />);
    await vi.advanceTimersByTimeAsync(2000);
    expect(fetcher).toHaveBeenCalledTimes(2);
    view.rerender(<VoiceGenerationPanel {...input} busy={false} />);
    await vi.advanceTimersByTimeAsync(2000);
    expect(fetcher).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(5000);
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it("loads older originals and preserves them when the latest page refreshes", async () => {
    const recording = (take: number) => ({
      recordingId: `current_11111111-2222-4333-8444-555555555555_1_${take}`, runId: "11111111-2222-4333-8444-555555555555",
      group: 1, take, createdAt: "2026-09-20T08:27:03.201Z", expectedText: "回来啦？", inputText: "回来啦？",
      duration: 1, audioUrl: `/api/voice-generation-recordings/current_11111111-2222-4333-8444-555555555555_1_${take}`,
      status: "not_checked", warning: "当前片段原音（未做分组检查）。", historicalMatch: false,
    });
    const fetcher = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ recordings: [recording(2)], truncated: true, nextCursor: "olderCursor" }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ recordings: [recording(1)], truncated: false, nextCursor: null }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ recordings: [recording(3), recording(2)], truncated: true, nextCursor: "refreshedCursor" }) });
    vi.stubGlobal("fetch", fetcher);
    render(<VoiceGenerationPanel {...props({ projectId: "project", options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" } })} />);
    await screen.findByLabelText("完整原音 1 试听");
    const disclosure = screen.getByRole("region", { name: "完整原始录音" }).querySelector("details")!;
    expect(disclosure.open).toBe(false);
    fireEvent.click(within(disclosure).getByText("完整原始录音 · 1 条可试听"));
    expect(disclosure.open).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "加载更多录音" }));
    await screen.findByLabelText("完整原音 2 试听");
    expect(String(fetcher.mock.calls[1][0])).toContain("cursor=olderCursor");
    fireEvent.click(screen.getByRole("button", { name: "刷新录音" }));
    await screen.findByLabelText("完整原音 3 试听");
    expect(screen.getByLabelText("完整原音 3 试听").getAttribute("src")).toContain("_1_1");
    expect(screen.queryByRole("button", { name: "加载更多录音" })).toBeNull();
  });

  it("labels review groups as complete originals awaiting listening confirmation", () => {
    const take = longTextCandidate();
    take.provenance.longText.groups[0].checkStatus = "review";
    render(<VoiceGenerationPanel {...props({ candidates: [take] })} />);
    expect(screen.getByText("完整原音 · 待试听确认")).toBeTruthy();
    expect(screen.getByLabelText("候选 1 第 1 组试听")).toBeTruthy();
  });

  it("plays the raw candidate even with binaural enabled and only reports normal media loading", () => {
    render(<VoiceGenerationPanel {...props({ binaural: true, candidates: [candidate()] })} />);
    const audio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(audio.getAttribute("src")).toBe("/api/assets/clip/voice_fixture_1");
    expect(audio.preload).toBe("none");
    expect(audio.autoplay).toBe(false);
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.play(audio);
    expect(screen.getByRole("status").textContent).toBe("正在准备试听…");
    fireEvent.canPlay(audio);
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.waiting(audio);
    expect(screen.getByRole("status")).toBeTruthy();
    fireEvent.playing(audio);
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.waiting(audio);
    fireEvent.pause(audio);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("retries raw audio and pauses the current preview only when retry playback starts", async () => {
    render(<VoiceGenerationPanel {...props({ binaural: true, candidates: [candidate()],
      selectedClip: { ...selectedClip, asset: { asset_id: "original", uri: "asset://clip/original", duration: 5 } },
    })} />);
    const audio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    const current = screen.getByLabelText("当前人声试听") as HTMLAudioElement;
    const pauseCurrent = mockMediaCall(current, "pause");
    pauseCurrent.mockImplementation(() => current.dispatchEvent(new Event("pause")));
    fireEvent.play(current);
    const load = mockMediaCall(audio, "load");
    const play = vi.spyOn(audio, "play").mockRejectedValueOnce(new Error("network failure"));
    fireEvent.error(audio);
    expect(screen.getByRole("alert").textContent).toBe("试听暂不可用，请重试。");
    fireEvent.click(screen.getByRole("button", { name: "重试候选 1 试听" }));
    expect(load).toHaveBeenCalledOnce();
    expect(play).toHaveBeenCalledOnce();
    expect(pauseCurrent).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "重试候选 1 试听" }));
    fireEvent.play(audio);
    expect(pauseCurrent).toHaveBeenCalledOnce();
    fireEvent.canPlay(audio);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("resets state and ignores late errors from the previous raw candidate source", () => {
    const input = props({ binaural: true, candidates: [candidate()] });
    const view = render(<VoiceGenerationPanel {...input} />);
    const oldAudio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    fireEvent.error(oldAudio);
    view.rerender(<VoiceGenerationPanel {...input} candidates={[{ ...candidate(),
      asset: { ...candidate().asset, assetId: "new_raw_take", uri: "asset://clip/new_raw_take" },
    }]} />);
    const newAudio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(newAudio).not.toBe(oldAudio);
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.play(newAudio);
    fireEvent.canPlay(newAudio);
    fireEvent.error(oldAudio);
    fireEvent.waiting(oldAudio);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    expect(oldAudio.getAttribute("src")).toBeNull();
  });

  it("keeps candidate and group original audio unchanged when binaural settings change", () => {
    const input = props({ binaural: true, candidates: [longTextCandidate()] });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.getByLabelText("候选 1 第 2 组试听").getAttribute("src")).toBe("/api/assets/clip/group_1");
    const before = screen.getByLabelText("候选 1 试听");
    view.rerender(<VoiceGenerationPanel {...input} binaural={false} />);
    const original = screen.getByLabelText("候选 1 试听");
    expect(original.getAttribute("src")).toBe("/api/assets/clip/voice_fixture_1");
    expect(original).toBe(before);
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.waiting(original);
    expect(screen.getByRole("status").textContent).toBe("正在准备试听…");
  });

  it("keeps the source valid in StrictMode and releases media when unmounted", () => {
    const view = render(<StrictMode><VoiceGenerationPanel {...props({ binaural: true, candidates: [candidate()] })} /></StrictMode>);
    const audio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(audio.getAttribute("src")).toBe("/api/assets/clip/voice_fixture_1");
    const pause = mockMediaCall(audio, "pause");
    const load = mockMediaCall(audio, "load");
    view.unmount();
    expect(pause).toHaveBeenCalledOnce();
    expect(load).toHaveBeenCalledOnce();
    expect(audio.getAttribute("src")).toBeNull();
    fireEvent.error(audio);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("selects the provider's default reference and prefers its transcript mode", () => {
    const input = props();
    render(<VoiceGenerationPanel {...input} />);
    fireEvent.change(control("人声引擎"), { target: { value: "voxcpm2" } });
    expect(input.onOptionsChange).toHaveBeenCalledWith({
      provider: "voxcpm2", voicePackId: "soft_zh", referenceMode: "with_reference_text", generationMode: "clip",
    });
  });

  it("allows only supported reference modes and updates them when the reference changes", () => {
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" } });
    const view = render(<VoiceGenerationPanel {...input} />);
    fireEvent.change(control("参考模式"), { target: { value: "reference_only" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, referenceMode: "reference_only" });
    fireEvent.change(control("参考声音"), { target: { value: "normal_zh" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, voicePackId: "normal_zh", referenceMode: "reference_only" });
    view.rerender(<VoiceGenerationPanel {...input} options={{ ...input.options, voicePackId: "normal_zh", referenceMode: "reference_only" }} />);
    expect(within(control("参考模式")).queryByRole("option", { name: "参考音频＋文本" })).toBeNull();
  });

  it("selects Japanese reference defaults from saved audio-only settings and shows each voice's parameters", () => {
    const japaneseCatalog: VoiceProviderCatalog = { providers: [catalog.providers[0], {
      ...catalog.providers[1], references: [...catalog.providers[1].references,
        { id: "yukino_ja", label: "雪之下", language: "ja", referenceModes: ["reference_only", "with_reference_text"],
          generationDefaults: { referenceMode: "with_reference_text", cfg: 2.5, timesteps: 10, seed: 43 } },
        { id: "yui_ja", label: "由比滨", language: "ja", referenceModes: ["reference_only", "with_reference_text"],
          generationDefaults: { referenceMode: "with_reference_text", cfg: 2.5, timesteps: 10, seed: 42 } },
      ],
    }] };
    const saved: VoiceGenerationOptions = { provider: "voxcpm2", voicePackId: "normal_zh", referenceMode: "reference_only", generationMode: "clip" };
    const input = props({ options: saved, catalog: japaneseCatalog });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.getByRole("option", { name: "雪之下 · 日语" })).not.toBeNull();
    expect(screen.getByRole("option", { name: "由比滨 · 日语" })).not.toBeNull();
    expect(screen.queryByLabelText("当前参考参数")).toBeNull();

    fireEvent.change(control("参考声音"), { target: { value: "yukino_ja" } });
    const snow = { ...saved, voicePackId: "yukino_ja", referenceMode: "with_reference_text" as const };
    expect(input.onOptionsChange).toHaveBeenLastCalledWith(snow);
    view.rerender(<VoiceGenerationPanel {...input} options={snow} />);
    expect(control("参考模式").value).toBe("with_reference_text");
    expect(screen.getByLabelText("当前参考参数").textContent).toBe("CFG 2.5 · 10 步 · 固定 Seed 43");

    fireEvent.change(control("参考声音"), { target: { value: "yui_ja" } });
    const yui = { ...snow, voicePackId: "yui_ja" };
    expect(input.onOptionsChange).toHaveBeenLastCalledWith(yui);
    view.rerender(<VoiceGenerationPanel {...input} options={yui} />);
    expect(screen.getByLabelText("当前参考参数").textContent).toBe("CFG 2.5 · 10 步 · 固定 Seed 42");

    fireEvent.change(control("参考声音"), { target: { value: "normal_zh" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith(saved);
    view.rerender(<VoiceGenerationPanel {...input} options={saved} />);
    expect(screen.queryByLabelText("当前参考参数")).toBeNull();
  });

  it("honors a supported reference default mode without changing ordinary reference choices", () => {
    const audioDefaultCatalog: VoiceProviderCatalog = { providers: [catalog.providers[0], {
      ...catalog.providers[1], references: [...catalog.providers[1].references,
        { id: "audio_default", label: "音频参考", referenceModes: ["reference_only", "with_reference_text"],
          generationDefaults: { referenceMode: "reference_only", cfg: 2, timesteps: 10, seed: 42 } },
      ],
    }] };
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" }, catalog: audioDefaultCatalog });
    render(<VoiceGenerationPanel {...input} />);
    fireEvent.change(control("参考声音"), { target: { value: "audio_default" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, voicePackId: "audio_default", referenceMode: "reference_only" });
    fireEvent.change(control("参考声音"), { target: { value: "soft_zh" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, voicePackId: "soft_zh", referenceMode: "with_reference_text" });
  });

  it("shows unavailable engines without letting the user select them", () => {
    const unavailable = { ...catalog.providers[1], available: false, references: [], defaultReferenceId: null, unavailableReason: "请检查 VoxCPM2 配置。" };
    render(<VoiceGenerationPanel {...props({ catalog: { providers: [catalog.providers[0], unavailable] } })} />);
    const option = screen.getByRole("option", { name: /VoxCPM2/ }) as HTMLOptionElement;
    expect(option.disabled).toBe(true);
    expect(control("人声引擎").disabled).toBe(false);
  });

  it("offers long-text generation only for VoxCPM2 and defaults its analysis to local", () => {
    const input = props();
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.queryByRole("combobox", { name: "生成方式" })).toBeNull();
    const voxOptions = { ...options, provider: "voxcpm2" as const, voicePackId: "soft_zh" };
    view.rerender(<VoiceGenerationPanel {...input} options={voxOptions} />);
    expect(control("生成方式").value).toBe("clip");
    expect(screen.queryByRole("combobox", { name: "文本分析" })).toBeNull();
    fireEvent.change(control("生成方式"), { target: { value: "long_text" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...voxOptions, generationMode: "long_text", analysisProvider: "local" });
    view.rerender(<VoiceGenerationPanel {...input} options={{ ...voxOptions, generationMode: "long_text" }} />);
    expect(control("文本分析").value).toBe("local");
    expect(screen.queryByText("文案将发送到已配置的外部 API。")).toBeNull();
  });

  it("preserves long-text settings across reference changes and resets them when switching to GPT", () => {
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text", analysisProvider: "api" } });
    render(<VoiceGenerationPanel {...input} />);
    fireEvent.change(control("参考模式"), { target: { value: "reference_only" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, referenceMode: "reference_only" });
    fireEvent.change(control("参考声音"), { target: { value: "normal_zh" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, voicePackId: "normal_zh", referenceMode: "reference_only" });
    fireEvent.change(control("人声引擎"), { target: { value: "gpt-sovits" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith(options);
  });

  it("disables unavailable long-text generation and explains why without changing the selection", () => {
    const unavailableCatalog: VoiceProviderCatalog = { providers: [catalog.providers[0], {
      ...catalog.providers[1], longText: { available: false, apiConfigured: true, reason: "请配置本地语音校验工具。" },
    }] };
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh" }, catalog: unavailableCatalog });
    render(<VoiceGenerationPanel {...input} />);
    expect((screen.getByRole("option", { name: "长文连续生成" }) as HTMLOptionElement).disabled).toBe(true);
    expect(screen.getByRole("alert").textContent).toBe("请配置本地语音校验工具。");
    fireEvent.change(control("生成方式"), { target: { value: "long_text" } });
    expect(input.onOptionsChange).not.toHaveBeenCalled();
  });

  it("requires a configured external API and discloses sending the script only when it is selected", () => {
    const unconfiguredCatalog: VoiceProviderCatalog = { providers: [catalog.providers[0], {
      ...catalog.providers[1], longText: { available: true, apiConfigured: false },
    }] };
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" }, catalog: unconfiguredCatalog });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect((screen.getByRole("option", { name: /外部 API/ }) as HTMLOptionElement).disabled).toBe(true);
    fireEvent.change(control("文本分析"), { target: { value: "api" } });
    expect(input.onOptionsChange).not.toHaveBeenCalled();
    expect(screen.queryByText("文案将发送到已配置的外部 API。")).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} catalog={catalog} />);
    fireEvent.change(control("文本分析"), { target: { value: "api" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, analysisProvider: "api" });
    view.rerender(<VoiceGenerationPanel {...input} catalog={catalog} options={{ ...input.options, analysisProvider: "api" }} />);
    expect(screen.getByText("文案将发送到已配置的外部 API。")).toBeTruthy();
    fireEvent.change(control("文本分析"), { target: { value: "local" } });
    expect(input.onOptionsChange).toHaveBeenLastCalledWith({ ...input.options, analysisProvider: "local" });
    view.rerender(<VoiceGenerationPanel {...input} options={{ ...input.options, analysisProvider: "local" }} />);
    expect(screen.queryByText("文案将发送到已配置的外部 API。")).toBeNull();
  });

  it("reports a previously selected API becoming unavailable instead of silently falling back", () => {
    const input = props({ options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text", analysisProvider: "api" }, catalog: { providers: [{
      ...catalog.providers[1], longText: { available: true, apiConfigured: false },
    }] } });
    render(<VoiceGenerationPanel {...input} />);
    expect(control("文本分析").value).toBe("api");
    expect(screen.getByRole("alert").textContent).toBe("请先配置外部文本 API。");
    expect(input.onOptionsChange).not.toHaveBeenCalled();
  });

  it("disables both long-text controls while generation is busy", () => {
    const input = props({ busy: true, options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" } });
    render(<VoiceGenerationPanel {...input} />);
    expect(control("生成方式").disabled).toBe(true);
    expect(control("文本分析").disabled).toBe(true);
    fireEvent.change(control("生成方式"), { target: { value: "clip" } });
    fireEvent.change(control("文本分析"), { target: { value: "api" } });
    expect(input.onOptionsChange).not.toHaveBeenCalled();
  });

  it("keeps long-text group counts and actual join durations inside collapsed generation details", () => {
    render(<VoiceGenerationPanel {...props({ candidates: [longTextCandidate()] })} />);
    const article = screen.getByRole("article", { name: "候选 1" });
    const details = within(article).getByText("生成详情").closest("details")!;
    expect(details.open).toBe(false);
    expect(within(details).getByText("长文连续生成")).toBeTruthy();
    expect(within(details).getByText("3 组")).toBeTruthy();
    expect(within(details).getByText("350 / 440 ms")).toBeTruthy();
    expect(within(details).getByText("外部 API")).toBeTruthy();
    expect(within(details).getByText("text-analysis-model")).toBeTruthy();
    expect(within(article).getAllByText("3 组")).toHaveLength(1);
    expect(within(article).getAllByText("350 / 440 ms")).toHaveLength(1);
  });

  it("requests only the chosen candidate group from collapsed details without adopting it", () => {
    const take = { ...longTextCandidate(), candidateId: "long_take" };
    const input = props({
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" },
      candidates: [candidate(), take], onRegenerateGroup: vi.fn(),
    });
    render(<VoiceGenerationPanel {...input} />);
    const article = screen.getByRole("article", { name: "候选 2" });
    const details = within(article).getByText("生成详情").closest("details")!;
    expect(details.open).toBe(false);
    expect(within(details).getByTitle("慢慢放松，第 2 组。")).toBeTruthy();
    fireEvent.click(within(details).getByRole("button", { name: "重生成候选 2 第 2 组" }));
    expect(input.onRegenerateGroup).toHaveBeenCalledExactlyOnceWith(take, 1);
    expect(input.onAdopt).not.toHaveBeenCalled();
    expect(input.onDiscard).not.toHaveBeenCalled();
    expect(screen.getByLabelText("候选 2 试听")).toBeTruthy();
    expect(within(screen.getByRole("article", { name: "候选 1" })).queryByRole("button", { name: /重生成候选/ })).toBeNull();
  });

  it.each(["busy", "loading", "stale"] as const)("blocks group regeneration when %s", (state) => {
    if (selectedClip.type !== "voice") throw new Error("Expected voice");
    const input = props({
      options: { ...options, provider: "voxcpm2", voicePackId: "soft_zh", generationMode: "long_text" },
      candidates: [longTextCandidate()], onRegenerateGroup: vi.fn(),
      busy: state === "busy", loading: state === "loading",
      selectedClip: state === "stale" ? { ...selectedClip, text: "刚刚编辑的新文案。" } : selectedClip,
    });
    render(<VoiceGenerationPanel {...input} />);
    const button = screen.getByRole("button", { name: "重生成候选 1 第 1 组" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(input.onRegenerateGroup).not.toHaveBeenCalled();
  });

  it("does not expose group regeneration for clip mode, discarded candidates, or an absent handler", () => {
    const input = props({ candidates: [longTextCandidate()], onRegenerateGroup: vi.fn() });
    const view = render(<VoiceGenerationPanel {...input} />);
    expect(screen.queryByRole("button", { name: /重生成候选/ })).toBeNull();
    const longOptions = { ...options, provider: "voxcpm2" as const, voicePackId: "soft_zh", generationMode: "long_text" as const };
    view.rerender(<VoiceGenerationPanel {...input} options={longOptions} candidates={[{ ...longTextCandidate(), status: "discarded" }]} />);
    expect(screen.queryByRole("button", { name: /重生成候选/ })).toBeNull();
    view.rerender(<VoiceGenerationPanel {...input} options={longOptions} onRegenerateGroup={undefined} />);
    expect(screen.queryByRole("button", { name: /重生成候选/ })).toBeNull();
  });

  it("previews the individual group asset and pauses other audio in the same panel", () => {
    render(<VoiceGenerationPanel {...props({ candidates: [longTextCandidate()] })} />);
    const groupAudio = screen.getByLabelText("候选 1 第 2 组试听") as HTMLAudioElement;
    const wholeAudio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(groupAudio.getAttribute("src")).toBe("/api/assets/clip/group_1");
    expect(groupAudio.preload).toBe("none");
    expect(groupAudio.autoplay).toBe(false);
    const pauses = [...screen.getByRole("region", { name: "人声生成设置" }).querySelectorAll("audio")].map((audio) => mockMediaCall(audio, "pause"));
    fireEvent.play(wholeAudio);
    fireEvent.play(groupAudio);
    expect(wholeAudio.pause).toHaveBeenCalledOnce();
    expect(groupAudio.pause).not.toHaveBeenCalled();
    for (const pause of pauses) pause.mockRestore();
  });

  it("offers separate current and candidate audio without autoplay and keeps provenance collapsed", () => {
    const take = candidate();
    const input = props({
      selectedClip: { ...selectedClip, asset: { asset_id: "original", uri: "asset://clip/original", duration: 5 } },
      candidates: [take],
    });
    render(<VoiceGenerationPanel {...input} />);
    const audio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    expect(audio.getAttribute("src")).toBe("/api/assets/clip/voice_fixture_1");
    expect(audio.preload).toBe("none");
    expect(audio.autoplay).toBe(false);
    expect(screen.getByLabelText("当前人声试听").getAttribute("src")).toBe("/api/assets/clip/original");
    expect(screen.getByText("8.5 秒")).toBeTruthy();
    expect(screen.getByText("生成详情").closest("details")?.open).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "采用候选 1" }));
    expect(input.onAdopt).toHaveBeenCalledWith(take);
    fireEvent.click(screen.getByRole("button", { name: "放弃候选 1" }));
    expect(input.onDiscard).toHaveBeenCalledWith(take);
  });

  it("marks the selected clip asset as adopted and prevents adopting or discarding it again", () => {
    const take = candidate();
    render(<VoiceGenerationPanel {...props({
      candidates: [take], selectedClip: { ...selectedClip, asset: { asset_id: take.asset.assetId, uri: take.asset.uri, duration: take.asset.duration } },
    })} />);
    expect(screen.getByText("已采用")).toBeTruthy();
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByRole("button", { name: "放弃候选 1" })).toBeNull();
  });

  it("keeps old takes playable but blocks adoption after their source text changes", () => {
    if (selectedClip.type !== "voice") throw new Error("Expected voice");
    const input = props({ candidates: [candidate()], selectedClip: { ...selectedClip, text: "新的台词。" } });
    render(<VoiceGenerationPanel {...input} />);
    expect(screen.getByLabelText("候选 1 试听")).toBeTruthy();
    expect(screen.getByText("文案或后续上下文已修改，请重新生成。" )).toBeTruthy();
    const adopt = screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement;
    expect(adopt.disabled).toBe(true);
    fireEvent.click(adopt);
    expect(input.onAdopt).not.toHaveBeenCalled();
  });

  it("keeps real warnings visible and blocks settings and candidate changes while busy", () => {
    const take = { ...candidate(), qualityWarnings: ["可能读到步数上限，请试听结尾。"] };
    render(<VoiceGenerationPanel {...props({ candidates: [take], busy: true, error: "本地生成失败。" })} />);
    expect(screen.getByText(take.qualityWarnings[0])).toBeTruthy();
    expect(screen.getByText("本地生成失败。")).toBeTruthy();
    for (const name of ["人声引擎", "参考声音", "参考模式"]) expect(control(name).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "采用候选 1" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "放弃候选 1" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("restores adopted audio only when the parent says the saved undo is valid", () => {
    const input = props({ hasUndo: true, canUndo: true });
    const view = render(<VoiceGenerationPanel {...input} />);
    fireEvent.click(screen.getByRole("button", { name: "撤回上次采用" }));
    expect(input.onUndo).toHaveBeenCalledOnce();
    view.rerender(<VoiceGenerationPanel {...input} canUndo={false} />);
    expect(screen.getByText("片段已编辑，可从历史版本恢复。" )).toBeTruthy();
    expect((screen.getByRole("button", { name: "撤回上次采用" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows catalog errors, hides discarded or other clip takes, and never renders non-voice controls", () => {
    const view = render(<VoiceGenerationPanel {...props({ catalog: null, catalogError: "声音配置暂不可用。", candidates: [
      { ...candidate(), status: "discarded" }, { ...candidate(), clipId: "other" },
    ] })} />);
    expect(screen.getByText("声音配置暂不可用。" )).toBeTruthy();
    expect(control("人声引擎").disabled).toBe(true);
    expect(screen.queryByLabelText("候选 1 试听")).toBeNull();
    const nonVoice = flattenClips(demoProject).find((clip) => clip.type !== "voice") as TimelineClip;
    view.rerender(<VoiceGenerationPanel {...props({ selectedClip: nonVoice })} />);
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  it("prioritizes generation and candidates while leaving technical settings collapsed", () => {
    render(<VoiceGenerationPanel {...props({
      generationControl: <button>生成新候选</button>,
      selectedClip: { ...selectedClip, asset: { asset_id: "original", uri: "asset://clip/original", duration: 5 } },
      candidates: [candidate()],
    })} />);
    const action = screen.getByRole("button", { name: "生成新候选" });
    expect(control("参考声音").compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(action.compareDocumentPosition(screen.getByLabelText("当前人声试听")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(action.compareDocumentPosition(screen.getByLabelText("候选 1 试听")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const settings = screen.getByText("更多生成设置").closest("details")!;
    expect(settings.open).toBe(false);
    expect(screen.getByLabelText("候选 1 试听").compareDocumentPosition(settings) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(settings.contains(control("人声引擎"))).toBe(true);
    expect(settings.contains(control("参考模式"))).toBe(true);
  });

  it("pauses the previous active preview without touching idle current or candidate audio", () => {
    const first = candidate();
    render(<VoiceGenerationPanel {...props({
      selectedClip: { ...selectedClip, asset: { asset_id: "original", uri: "asset://clip/original", duration: 5 } },
      candidates: [first, { ...first, candidateId: "candidate_second", asset: { ...first.asset, assetId: "second", uri: "asset://clip/second" } }],
    })} />);
    const original = screen.getByLabelText("当前人声试听") as HTMLAudioElement;
    const firstAudio = screen.getByLabelText("候选 1 试听") as HTMLAudioElement;
    const secondAudio = screen.getByLabelText("候选 2 试听") as HTMLAudioElement;
    const pauseOriginal = mockMediaCall(original, "pause");
    const pauseFirst = mockMediaCall(firstAudio, "pause");
    const pauseSecond = mockMediaCall(secondAudio, "pause");

    fireEvent.play(original);
    expect(pauseFirst).not.toHaveBeenCalled();
    expect(pauseSecond).not.toHaveBeenCalled();
    fireEvent.play(firstAudio);
    expect(pauseOriginal).toHaveBeenCalledOnce();
    expect(pauseSecond).not.toHaveBeenCalled();
    expect(pauseFirst).not.toHaveBeenCalled();
    fireEvent.play(secondAudio);
    expect(pauseFirst).toHaveBeenCalledOnce();
    fireEvent.play(original);
    expect(pauseFirst).toHaveBeenCalledOnce();
    expect(pauseSecond).toHaveBeenCalledOnce();
  });
});
