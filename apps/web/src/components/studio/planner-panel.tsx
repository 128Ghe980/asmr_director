"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, Download, FileText, LoaderCircle, MapPin, Plus, Sparkles, Undo2 } from "lucide-react";

import {
  PlannerBriefSchema,
  PlannerDraftSchema,
  PlannerSectionSchema,
  getPlannerPauseSeconds,
  getPlannerDurationRange,
  getPlannerDurationSummary,
  getPlannerSectionTiming,
  type PlannerBrief,
  type PlannerDraft,
  type PlannerSection,
  type PlannerSource,
} from "@/lib/asmr/planner";
import {
  createEmptyPlannerWorkingState,
  loadPlannerDraft,
  savePlannerDraft,
  type PlannerWorkingState,
} from "@/lib/asmr/planner-persistence";
import {
  insertPlannerSection, insertPlannerSilentSection, mergePlannerSection, PlannerReplacementSchema,
  replacePlannerRange, splitPlannerSection, type PlannerTextRange,
} from "@/lib/asmr/planner-editing";
import { normalizePlannerSemanticDraft } from "@/lib/asmr/planner-semantic";
import { createStoryboardSourceFingerprint, type PlannerStoryboard } from "@/lib/asmr/storyboard";
import { PlannerSceneEditor } from "./planner-scene";
import { CreativeTemplatePanel } from "./creative-template-panel";
import { CREATIVE_TEMPLATES, createTemplateDemo } from "@/lib/asmr/creative-templates";
import { CreativeTemplateSchema, type CreativeTemplate } from "@/lib/asmr/reference-template";
import { effectiveStoryboardStyle, STORYBOARD_STYLE_LABELS, type StoryboardStyle } from "@/lib/asmr/storyboard-style";

type Provider = { id: "ollama" | "api"; label: string; model: string; configured: boolean };
type PlannerPanelProps = {
  projectId?: string;
  source?: PlannerSource;
  onAdopt: (brief: PlannerBrief, draft: PlannerDraft, storyboard?: PlannerStoryboard, sceneDescription?: string) => void;
};

const fieldClass = "w-full min-w-0 rounded-lg border border-studio-line bg-black/20 px-3 py-2 text-sm leading-6 text-studio-text outline-none placeholder:text-studio-muted/60 focus:border-sky-300/50 focus:ring-2 focus:ring-sky-300/15 disabled:opacity-50";
const buttonClass = "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md border border-studio-line px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-sky-300 disabled:cursor-not-allowed disabled:opacity-40";
const primaryClass = `${buttonClass} border-sky-300/30 bg-sky-300/12 text-sky-100 hover:bg-sky-300/20`;
const purposeLabels = { dialogue: "交流", asmr: "ASMR 操作", transition: "动作过渡", interaction: "互动停留" } as const;

function validationMessage(issues: { path: PropertyKey[] }[]) {
  const issue = issues[0];
  const labels: Record<string, string> = {
    theme: "今日主题", durationSeconds: "目标时长", role: "角色", style: "说话风格",
    notes: "补充要求", title: "标题", scene: "场景", text: "台词", emotion: "情绪",
    pace: "语速", direction: "导演提示", soundSuggestions: "音效建议", character: "角色设定",
    creativePrompt: "模板创作 Prompt", sceneDescription: "场景描述", storyboardRules: "模板分镜约束",
  };
  const sectionIndex = issue?.path.find((part) => typeof part === "number");
  const leaf = String(issue?.path.at(-1) ?? "草稿");
  return `${typeof sectionIndex === "number" ? `第 ${sectionIndex + 1} 段的` : ""}${labels[leaf] ?? "草稿内容"}需要检查，请补齐内容或缩短过长的文字。`;
}

function downloadText(body: string, filename: string, type = "text/plain;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function downloadDraft(brief: PlannerBrief, draft: PlannerDraft, sceneDescription?: string | null) {
  const template = brief.referenceTemplate;
  const body = [
    draft.title, `主题：${brief.theme}`, `场景：${draft.scene}`, `角色：${draft.character.role}`,
    `目标时长：${brief.durationSeconds / 60} 分钟（规划参考）`,
    `分镜风格：${STORYBOARD_STYLE_LABELS[effectiveStoryboardStyle(brief)]}`, "",
    ...draft.sections.flatMap((section, index) => [
      `${index + 1}. ${section.title}${section.kind === "silent" ? ` · 无台词 · ${section.durationSeconds} 秒` : " · 台词"}`, section.text, "",
      `导演提示：${section.direction || "无"}`,
      `音效建议：${section.soundSuggestions || "无"}`,
      `情绪：${section.emotion}；风格：${section.style}；语速：${section.pace}`,
      ...(section.kind === "silent" ? [`用途：${purposeLabels[section.purpose ?? "asmr"]}`]
        : draft.performanceVersion === 1 ? [] : [`句后等待：${getPlannerPauseSeconds(section)} 秒`]), "",
    ]),
    ...(sceneDescription?.trim() ? ["剧情背景", sceneDescription, ""] : []),
    ...(template ? [
      `参考模板：${template.title}（v${template.version}）`, `参考文件：${template.source.filename}`,
      "", "创作 Prompt", template.creativePrompt,
      "", "模板场景描述", template.sceneDescription, "", "分镜与连续性约束", template.storyboardRules, "",
      ...template.beats.flatMap((beat, index) => [
        `${index + 1}. ${beat.title}（参考 ${beat.referenceRange}）`, `剧情：${beat.story}`,
        `画面：${beat.visual}`, `动作：${beat.action}`, `镜头：${beat.camera}`,
        `声音：${beat.sound}`, `连续性：${beat.continuity}`, "",
      ]),
    ] : []),
  ].join("\n");
  downloadText(body, `${draft.title.replace(/[\\/:*?"<>|]/g, "_").slice(0, 80) || "ASMR策划稿"}.txt`);
}

export function PlannerPanel(props: PlannerPanelProps) {
  const [sessions, setSessions] = useState<Record<string, PlannerWorkingState>>({});
  const saveSession = useCallback((scope: string, state: PlannerWorkingState) => {
    setSessions((current) => ({ ...current, [scope]: state }));
  }, []);
  const scope = props.projectId ?? "global-planner";
  // This boundary owns a project's draft, selection, undo history and requests.
  // The workspace flushes pending edits before unmounting; saved drafts are scoped.
  return <PlannerWorkspace key={scope} {...props} cachedState={sessions[scope]} saveSession={saveSession} />;
}

function PlannerWorkspace({ projectId, source, onAdopt, cachedState, saveSession }: PlannerPanelProps & {
  cachedState?: PlannerWorkingState;
  saveSession: (scope: string, state: PlannerWorkingState) => void;
}) {
  const [working, setWorking] = useState(createEmptyPlannerWorkingState);
  const [loaded, setLoaded] = useState(false);
  const [canPersist, setCanPersist] = useState(false);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [configError, setConfigError] = useState("");
  const [configVersion, setConfigVersion] = useState(0);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState<"generate" | "rewrite" | "scene" | null>(null);
  const [activeTab, setActiveTab] = useState<"script" | "scene" | "templates">("script");
  const [rewriteId, setRewriteId] = useState<string | null>(null);
  const [instruction, setInstruction] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [briefExpanded, setBriefExpanded] = useState(false);
  const [selection, setSelection] = useState<(PlannerTextRange & { sectionId: string }) | null>(null);
  const [history, setHistory] = useState<PlannerWorkingState[]>([]);
  const [legacyAvailable, setLegacyAvailable] = useState(false);
  const requestRef = useRef<AbortController | null>(null);
  const loadRef = useRef(false);
  const restoredRef = useRef(false);
  const providerSelectedRef = useRef(false);
  const initialSource = useRef(source);
  const initialCache = useRef(cachedState);
  const persistable = useRef<{ state: PlannerWorkingState; enabled: boolean }>({ state: working, enabled: false });

  useEffect(() => { persistable.current = { state: working, enabled: loaded && canPersist }; }, [working, loaded, canPersist]);

  useEffect(() => {
    let canceled = false;
    queueMicrotask(() => {
      if (canceled || loadRef.current) return;
      loadRef.current = true;
      try {
        const result = loadPlannerDraft(window.localStorage, projectId, initialSource.current);
        const original = initialSource.current;
        const fromSource = initialCache.current ?? (!result.restored && !result.error && original ? {
          ...result.state, brief: structuredClone(original.brief), draftBrief: structuredClone(original.brief),
          draft: structuredClone(original.draft), storyboard: original.storyboard ? structuredClone(original.storyboard) : null,
          sceneDescription: original.sceneDescription ?? null,
        } : result.state);
        setWorking(fromSource);
        persistable.current = { state: fromSource, enabled: !result.error };
        setLegacyAvailable(result.legacyAvailable === true);
        restoredRef.current = result.restored || Boolean(initialCache.current);
        setCanPersist(!result.error);
        if (result.error) setSaveError(result.error);
      } catch {
        setSaveError("本地草稿保存不可用，请及时下载文案。");
      }
      setLoaded(true);
    });
    return () => { canceled = true; };
  }, [projectId]);

  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/planner", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("config");
        return await response.json() as { providers: Provider[]; defaultProvider: "ollama" | "api" };
      })
      .then((catalog) => {
        if (controller.signal.aborted) return;
        setProviders(catalog.providers);
        setConfigError("");
        if (!restoredRef.current && !providerSelectedRef.current) {
          setWorking((current) => {
            const next = { ...current, provider: catalog.defaultProvider };
            persistable.current = { ...persistable.current, state: next };
            return next;
          });
        }
      })
      .catch(() => { if (!controller.signal.aborted) setConfigError("暂时无法读取模型配置，请重试。"); });
    return () => controller.abort();
  }, [configVersion]);

  useEffect(() => {
    if (!loaded || !canPersist) return;
    const timer = window.setTimeout(() => {
      try {
        const result = savePlannerDraft(window.localStorage, working, projectId);
        setSaveError(result.success ? "" : result.error);
      } catch { setSaveError("本地草稿保存不可用，请及时下载文案。"); }
      setSaving(false);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [working, loaded, canPersist, projectId]);

  useEffect(() => () => {
    requestRef.current?.abort();
    requestRef.current = null;
    const snapshot = persistable.current;
    if (snapshot.enabled) {
      saveSession(projectId ?? "global-planner", snapshot.state);
      try { savePlannerDraft(window.localStorage, snapshot.state, projectId); }
      catch { /* The existing save warning and legacy bytes remain available. */ }
    }
  }, [projectId, saveSession]);

  const { brief, draft } = working;
  const storyboard = working.storyboard ?? null;
  const sceneDescription = working.sceneDescription ?? null;
  const downloadableScene = sceneDescription ?? draft?.scene ?? "";
  const draftBrief = working.draftBrief ?? brief;
  const provider = providers.find((item) => item.id === working.provider);
  const busy = pending !== null;
  const draftValidation = draft ? PlannerDraftSchema.safeParse(draft) : null;
  const readableCharacters = draft?.sections.reduce((sum, section) => sum + (section.kind === "silent" ? 0 : section.text.replace(/\s/g, "").length), 0) ?? 0;
  const nonSpeechCount = draft?.sections.filter(section => section.kind === "silent").length ?? 0;
  const durationSummary = draft ? getPlannerDurationSummary(draft) : undefined;
  const durationRange = getPlannerDurationRange(draftBrief.durationSeconds);
  const durationNote = durationSummary && (durationSummary.totalSeconds < durationRange.minimum ? "偏短"
    : durationSummary.totalSeconds > durationRange.maximum ? "偏长" : "");

  function changeWorking(next: PlannerWorkingState) {
    const interrupted = !!requestRef.current;
    requestRef.current?.abort();
    requestRef.current = null;
    setPending(null);
    setSelection(null);
    persistable.current = { state: next, enabled: true };
    setWorking(next);
    setCanPersist(true);
    setSaving(true);
    setError("");
    setNotice(interrupted ? "已停止 AI 生成。" : "");
  }

  function remember() {
    setHistory((current) => [...current.slice(-29), structuredClone(working)]);
  }

  function updateBrief(patch: Partial<PlannerBrief>) {
    changeWorking({ ...working, brief: { ...brief, ...patch } });
  }

  function applyTemplate(template: CreativeTemplate) {
    const validation = CreativeTemplateSchema.safeParse(template);
    if (!validation.success) { setError(validationMessage(validation.error.issues)); return; }
    const defaults = createTemplateDemo(template).brief;
    remember();
    changeWorking({ ...working, brief: {
      ...brief, referenceTemplate: structuredClone(template),
      theme: brief.theme.trim() ? brief.theme : defaults.theme,
      role: brief.role.trim() ? brief.role : defaults.role,
      style: brief.style.trim() ? brief.style : defaults.style,
    } });
  }

  function loadTemplateDemo(template: CreativeTemplate) {
    const validation = CreativeTemplateSchema.safeParse(template);
    if (!validation.success) { setError(validationMessage(validation.error.issues)); return; }
    const demo = createTemplateDemo(template);
    remember();
    changeWorking({ ...working, brief: demo.brief, draftBrief: structuredClone(demo.brief), draft: demo.draft, sceneDescription: demo.sceneDescription, storyboard: null });
    setActiveSectionId(null);
    setRewriteId(null);
    setActiveTab("script");
    setNotice("已载入中文示例稿。");
  }

  function removeTemplate() {
    const nextBrief = { ...brief };
    delete nextBrief.referenceTemplate;
    remember();
    changeWorking({ ...working, brief: nextBrief });
  }

  function updateDraft(patch: Partial<PlannerDraft>) {
    if (draft) { remember(); changeWorking({ ...working, draft: { ...draft, ...patch } }); }
  }

  function updateSection(id: string, patch: Partial<PlannerSection>) {
    if (!draft) return;
    setActiveSectionId(id);
    if ("text" in patch) setSelection(null);
    updateDraft({ sections: draft.sections.map((section) => section.id === id
      ? { ...section, ...(draft.performanceVersion === 1 && patch.text !== undefined && patch.text !== section.text
        ? { direction: "", soundSuggestions: "" } : {}), ...patch } : section) });
  }

  function editStructure(edit: (current: PlannerDraft) => PlannerDraft) {
    if (!draft) return;
    try {
      const next = edit(draft);
      remember();
      changeWorking({ ...working, draft: next });
      setSelection(null);
      setRewriteId(null);
      const added = next.sections.find((section) => !draft.sections.some((old) => old.id === section.id));
      setActiveSectionId(added?.id ?? (next.sections.some((section) => section.id === activeSectionId) ? activeSectionId : next.sections[0]?.id ?? null));
    } catch (caught) { setError(caught instanceof Error ? caught.message : "暂时无法修改分段。"); }
  }

  function moveSection(id: string, offset: -1 | 1) {
    editStructure(current => {
      const index = current.sections.findIndex(section => section.id === id);
      if (index < 0 || index + offset < 0 || index + offset >= current.sections.length) return current;
      const sections = [...current.sections];
      [sections[index], sections[index + offset]] = [sections[index + offset], sections[index]];
      return { ...current, sections };
    });
  }

  function captureSelection(sectionId: string, textarea: HTMLTextAreaElement) {
    setActiveSectionId(sectionId);
    setSelection({ sectionId, start: textarea.selectionStart, end: textarea.selectionEnd });
  }

  function cancelRequest() {
    requestRef.current?.abort();
    requestRef.current = null;
    setPending(null);
    setNotice("已取消。");
  }

  async function runPlanner(action: "generate" | "rewrite") {
    if (requestRef.current) return;
    const input = PlannerBriefSchema.safeParse(action === "generate" ? brief : draftBrief);
    if (!input.success) { setError(validationMessage(input.error.issues)); return; }
    if (action === "rewrite" && (!draft || !rewriteId || !instruction.trim())) {
      setError("请先填写这一段的改写要求。"); return;
    }
    if (action === "rewrite" && draftValidation && !draftValidation.success) {
      setError(validationMessage(draftValidation.error.issues)); return;
    }
    const controller = new AbortController();
    requestRef.current = controller;
    setPending(action);
    setError("");
    setNotice("");
    const snapshot = structuredClone(working);
    const range = action === "rewrite" && selection?.sectionId === rewriteId && selection.start < selection.end
      ? { start: selection.start, end: selection.end } : undefined;
    try {
      const response = await fetch("/api/planner", {
        method: "POST", headers: { "content-type": "application/json" }, signal: controller.signal,
        body: JSON.stringify(action === "generate"
          ? { action, provider: working.provider, brief: input.data }
          : { action, provider: working.provider, brief: input.data, draft, sectionId: rewriteId, instruction: instruction.trim(), ...(range ? { range } : {}) }),
      });
      const body = await response.json();
      if (requestRef.current !== controller || controller.signal.aborted) return;
      if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : "策划暂时失败，请重试。");
      let nextDraft: PlannerDraft;
      if (action === "generate") {
        nextDraft = PlannerDraftSchema.parse(body.draft);
      } else {
        const section = PlannerSectionSchema.parse(body.section);
        if (section.id !== rewriteId || !draft) throw new Error("改写结果与选中的段落不一致，请重试。");
        const original = draft.sections.find((item) => item.id === rewriteId)!;
        const replacement = range
          ? replacePlannerRange(original, range, PlannerReplacementSchema.parse({ text: body.replacement }).text)
          : section;
        nextDraft = { ...draft, sections: draft.sections.map((item) => item.id === rewriteId ? replacement : item) };
        PlannerDraftSchema.parse(nextDraft);
      }
      setHistory((current) => [...current.slice(-29), snapshot]);
      const nextWorking = {
        ...snapshot, draft: nextDraft, draftBrief: input.data,
        ...(action === "generate" ? { sceneDescription: input.data.referenceTemplate ? nextDraft.scene : null, storyboard: null } : {}),
      };
      persistable.current = { state: nextWorking, enabled: true };
      setWorking(nextWorking);
      setCanPersist(true);
      setSaving(true);
      setNotice(action === "generate" ? "表演脚本已生成。" : range ? "已改写选中文字。" : "已改写所选段落。");
      setActiveTab("script");
      setSelection(null);
      setInstruction("");
    } catch (caught) {
      if (requestRef.current !== controller || controller.signal.aborted) return;
      setError(caught instanceof Error && caught.name !== "ZodError" ? caught.message : "模型返回的草稿不完整，请重新生成。");
    } finally {
      if (requestRef.current === controller) { requestRef.current = null; setPending(null); }
    }
  }

  function editScene(value: string) {
    remember();
    changeWorking({ ...working, sceneDescription: value, ...(draft ? { draft: { ...draft, scene: value } } : {}) });
  }

  async function generateScene(instruction: string) {
    if (requestRef.current || !draft) return;
    if (!draftValidation?.success) { setError(validationMessage(draftValidation?.error.issues ?? [])); return; }
    const snapshot = structuredClone(working);
    const controller = new AbortController();
    requestRef.current = controller;
    setPending("scene");
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/scene-description", {
        method: "POST", headers: { "content-type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ provider: working.provider, draft: draftValidation.data, ...(draftBrief.referenceTemplate ? { referenceTemplate: draftBrief.referenceTemplate } : {}), ...(instruction.trim() ? { instruction: instruction.trim() } : {}) }),
      });
      const body = await response.json();
      if (requestRef.current !== controller || controller.signal.aborted) return;
      if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : "背景生成失败，请重试。");
      if (typeof body.sceneDescription !== "string" || !body.sceneDescription.trim() || body.sceneDescription.length > 4000) throw new Error("模型返回的剧情背景不完整，请重试。");
      if (body.sourceFingerprint !== createStoryboardSourceFingerprint(draftValidation.data)) throw new Error("剧情背景与当前文案不一致，请重新生成。");
      setHistory((current) => [...current.slice(-29), snapshot]);
      const nextWorking = { ...snapshot, sceneDescription: body.sceneDescription.trim(), draft: { ...draft, scene: body.sceneDescription.trim() } };
      persistable.current = { state: nextWorking, enabled: true };
      setWorking(nextWorking);
      setCanPersist(true);
      setSaving(true);
      setNotice("剧情背景已生成，可以继续修改。");
    } catch (caught) {
      if (requestRef.current !== controller || controller.signal.aborted) return;
      setError(caught instanceof Error && caught.name !== "ZodError" ? caught.message : "模型返回的剧情背景不完整，请重试。");
    } finally {
      if (requestRef.current === controller) { requestRef.current = null; setPending(null); }
    }
  }

  function switchTab(tab: "script" | "scene" | "templates") {
    setActiveTab(tab);
    setRewriteId(null);
    setSelection(null);
  }

  function adopt() {
    if (!draft || !draftValidation) return;
    if (!draftValidation.success) { setError(validationMessage(draftValidation.error.issues)); return; }
    try {
      if (sceneDescription?.trim()) onAdopt(PlannerBriefSchema.parse(draftBrief), draftValidation.data, storyboard ? structuredClone(storyboard) : undefined, sceneDescription);
      else if (storyboard) onAdopt(PlannerBriefSchema.parse(draftBrief), draftValidation.data, structuredClone(storyboard));
      else onAdopt(PlannerBriefSchema.parse(draftBrief), draftValidation.data);
      setNotice("已创建工程。");
    } catch { setError("暂时无法采用这份草稿，请检查内容后重试。"); }
  }

  return (
    <section aria-label="AI 创意策划" className="relative flex h-full min-h-0 min-w-0 flex-col gap-3 lg:grid lg:grid-cols-[244px_minmax(0,1fr)]">
      <aside className={`${briefExpanded ? "absolute inset-x-0 top-0 z-20 max-h-full shadow-2xl lg:static lg:shadow-none" : "max-h-[45%]"} min-h-0 shrink-0 overflow-y-auto rounded-xl border border-studio-line bg-studio-panel lg:max-h-none`}>
        <div className="flex items-center justify-between px-4 py-3"><h2 className="text-sm font-semibold">创作设定</h2><button type="button" className="text-xs text-studio-muted lg:hidden" aria-expanded={briefExpanded} onClick={() => setBriefExpanded((value) => !value)}>{briefExpanded ? "收起设定" : "展开设定"}</button></div>
        <div className={`${briefExpanded ? "block" : "hidden lg:block"} space-y-4 px-4 pb-4`}>
          <label className="block space-y-2 text-xs text-studio-muted"><span>参考模板</span><select aria-label="参考模板" className={fieldClass} value={brief.referenceTemplate?.id ?? ""} disabled={!loaded} onChange={(event) => { const template = CREATIVE_TEMPLATES.find((item) => item.id === event.target.value); if (template) applyTemplate(template); else if (!event.target.value) removeTemplate(); }}><option value="">不使用模板</option>{CREATIVE_TEMPLATES.map((template) => <option key={template.id} value={template.id}>{template.title}</option>)}{brief.referenceTemplate && !CREATIVE_TEMPLATES.some((template) => template.id === brief.referenceTemplate?.id) ? <option value={brief.referenceTemplate.id}>{brief.referenceTemplate.title}</option> : null}</select></label>
          <label className="block space-y-2 text-xs text-studio-muted"><span>分镜风格{brief.referenceTemplate ? " · 随模板" : ""}</span><select aria-label="分镜风格" className={fieldClass} value={effectiveStoryboardStyle(brief)} disabled={!loaded || Boolean(brief.referenceTemplate)} onChange={(event) => updateBrief({ storyboardStyle: event.target.value as StoryboardStyle })}>{Object.entries(STORYBOARD_STYLE_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label className="block space-y-2 text-xs text-studio-muted"><span>今日主题</span><textarea aria-label="今日主题" value={brief.theme} onChange={(event) => updateBrief({ theme: event.target.value })} disabled={!loaded} maxLength={2000} rows={4} className={fieldClass} placeholder="今晚的故事发生在哪里？你想带来怎样的陪伴？" /></label>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1 text-xs text-studio-muted"><span>目标时长</span><select aria-label="目标时长" className={fieldClass} value={brief.durationSeconds} onChange={(event) => updateBrief({ durationSeconds: Number(event.target.value) })} disabled={!loaded}>{[60, 180, 300, 600].map((seconds) => <option key={seconds} value={seconds}>{seconds / 60} 分钟</option>)}</select></label>
            <label className="space-y-1 text-xs text-studio-muted"><span>文案模型</span><select aria-label="文案模型" className={fieldClass} value={working.provider} disabled={!loaded} onChange={(event) => { providerSelectedRef.current = true; changeWorking({ ...working, provider: event.target.value as "ollama" | "api" }); }}><option value="ollama">本地模型</option><option value="api">外部 API</option></select></label>
          </div>
          {configError ? <p role="alert" className="text-xs leading-5 text-amber-100">{configError} <button className="underline" onClick={() => setConfigVersion((value) => value + 1)}>重试</button></p> : <p className="break-words text-[11px] leading-5 text-studio-muted">{provider?.model || (provider ? "尚未配置模型" : "正在连接…")}{working.provider === "api" && provider?.configured ? " · 按用量计费" : ""}</p>}
          {provider && !provider.configured ? <p role="alert" className="text-xs leading-5 text-amber-100">模型尚未配置完整，请检查服务设置。</p> : null}
          <details className="border-t border-studio-line pt-3"><summary className="cursor-pointer text-xs text-studio-muted">角色与创作要求</summary><div className="mt-3 space-y-3">
            <label className="block space-y-1 text-xs text-studio-muted"><span>角色 / 关系</span><input aria-label="角色 / 关系" className={fieldClass} value={brief.role} maxLength={200} onChange={(event) => updateBrief({ role: event.target.value })} placeholder="例如：熟悉的书店店员" /></label>
            <label className="block space-y-1 text-xs text-studio-muted"><span>说话风格</span><input aria-label="说话风格" className={fieldClass} value={brief.style} maxLength={200} onChange={(event) => updateBrief({ style: event.target.value })} /></label>
            <label className="block space-y-1 text-xs text-studio-muted"><span>补充要求</span><textarea aria-label="补充要求 / 避免的内容" className={fieldClass} value={brief.notes} rows={3} maxLength={2000} onChange={(event) => updateBrief({ notes: event.target.value })} /></label>
          </div></details>
          <button type="button" className={`${primaryClass} min-h-10 w-full`} disabled={busy || !loaded || !provider?.configured || !brief.theme.trim()} onClick={() => void runPlanner("generate")}><Sparkles className="h-3.5 w-3.5" aria-hidden="true" />{draft ? "重新生成表演脚本" : "生成表演脚本"}</button>
          {source ? <details className="text-xs text-studio-muted"><summary className="cursor-pointer">项目原稿</summary><button className={`${buttonClass} mt-2 w-full`} disabled={!loaded} onClick={() => { remember(); changeWorking({ ...working, brief: source.brief, draftBrief: source.brief, draft: structuredClone(source.draft), storyboard: source.storyboard ? structuredClone(source.storyboard) : null, sceneDescription: source.sceneDescription ?? null }); setRewriteId(null); setActiveSectionId(null); setNotice("已载入项目原稿。"); }}>载入当前项目策划稿</button></details> : null}
          {legacyAvailable ? <details className="text-xs text-studio-muted"><summary className="cursor-pointer">恢复旧版草稿</summary><button className={`${buttonClass} mt-2 w-full`} disabled={!loaded} onClick={() => {
            const previous = loadPlannerDraft(window.localStorage);
            if (previous.error || !previous.restored) { setError(previous.error || "没有可恢复的旧版草稿。"); return; }
            remember(); changeWorking(previous.state); setRewriteId(null); setActiveSectionId(null); setNotice("已恢复旧版策划草稿，可撤回恢复。");
          }}>恢复旧版策划草稿</button></details> : null}
        </div>
      </aside>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-studio-line bg-studio-panel/70">
        <div className="shrink-0 border-b border-studio-line px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <div role="tablist" aria-label="策划内容" className="flex items-center gap-1 rounded-lg border border-studio-line bg-black/20 p-1">
                {([['script', '表演脚本', FileText], ['scene', '场景', MapPin], ['templates', '参考模板', BookOpen]] as const).map(([tab, label, Icon]) => <button key={tab} type="button" role="tab" id={`planner-tab-${tab}`} aria-selected={activeTab === tab} aria-controls={`planner-panel-${tab}`} tabIndex={activeTab === tab ? 0 : -1} className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-violet-300 sm:px-3 ${activeTab === tab ? tab === "scene" ? "bg-violet-300/15 text-violet-100" : tab === "templates" ? "bg-amber-200/15 text-amber-100" : "bg-sky-300/15 text-sky-100" : "text-studio-muted hover:bg-white/5 hover:text-studio-text"}`} onClick={() => switchTab(tab)} onKeyDown={(event) => { if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return; event.preventDefault(); const tabs = ["script", "scene", "templates"] as const; const next = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[2] : tabs[(tabs.indexOf(tab) + (event.key === "ArrowRight" ? 1 : 2)) % tabs.length]; switchTab(next); document.getElementById(`planner-tab-${next}`)?.focus(); }}><Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}</button>)}
              </div>
              <span className="flex items-center gap-1 text-[11px] text-studio-muted" role="status">{!saveError && loaded && !saving ? <Check className="h-3 w-3 text-studio-green" aria-hidden="true" /> : null}{!loaded ? "正在载入" : saveError ? "未保存" : saving ? "保存中…" : "已保存"}</span>
            </div>
            {draft || history.length ? <div className="flex flex-wrap gap-2"><button aria-label="撤回修改" className={buttonClass} disabled={!history.length} onClick={() => { const previous = history.at(-1); if (previous) { changeWorking(previous); setHistory((current) => current.slice(0, -1)); setRewriteId(null); setActiveSectionId(null); setNotice("已撤回。"); } }}><Undo2 className="h-3.5 w-3.5" aria-hidden="true" />撤回</button>{draft && activeTab !== "templates" ? <button className={buttonClass} disabled={activeTab === "scene" && !downloadableScene.trim()} onClick={() => { if (activeTab === "scene" && downloadableScene.trim()) downloadText(downloadableScene, `${draft.title.replace(/[\\/:*?"<>|]/g, "_").slice(0, 80) || "ASMR"}-剧情背景.txt`); else downloadDraft(draftBrief, draft, sceneDescription); }}><Download className="h-3.5 w-3.5" aria-hidden="true" />{activeTab === "scene" ? "下载背景" : "下载"}</button> : null}</div> : null}
          </div>
          {draft && activeTab !== "templates" ? <div className="mt-2">
            <input aria-label="文案标题" className="w-full min-w-0 bg-transparent py-1 text-xl font-semibold leading-8 outline-none focus:ring-1 focus:ring-sky-300/25" value={draft.title} maxLength={120} onChange={(event) => updateDraft({ title: event.target.value })} />
            {activeTab === "script" ? <div className="mt-1 flex flex-wrap items-start justify-between gap-2">
              <p className="text-[11px] leading-5 text-studio-muted">
                {draft.sections.length - nonSpeechCount} 条台词 · {readableCharacters} 字{nonSpeechCount > 0 ? ` · ${nonSpeechCount} 个无台词段` : ""}
                {durationSummary && <span className="block">
                  {draft.performanceVersion === 1 && `语言预计 ${durationSummary.speechSeconds} 秒 · 无台词 ${Number(durationSummary.nonSpeechSeconds.toFixed(2))} 秒 · `}
                  全片预计 {Number(durationSummary.totalSeconds.toFixed(2))} 秒 · 目标 {draftBrief.durationSeconds} 秒
                  {durationNote && <span className="ml-1 text-amber-200">（{durationNote}，可直接采用）</span>}
                </span>}
              </p>
              <details className="text-xs text-studio-muted"><summary className="cursor-pointer">文案操作</summary><div className="pt-2"><button className={buttonClass} onClick={() => editStructure((current) => normalizePlannerSemanticDraft(current, { preserveSectionPauses: true }))}>按语义整理短句</button></div></details>
            </div> : null}
          </div> : null}
        </div>
        <div aria-live="polite" aria-atomic="true" className="max-h-[28%] shrink-0 overflow-y-auto px-4 sm:px-6">
          {busy ? <div className="flex items-center justify-between gap-2 py-2 text-xs text-sky-100"><span className="flex items-center gap-2"><LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />{pending === "generate" ? "正在安排表演并写脚本…" : pending === "scene" ? "正在生成背景…" : "正在改写…"}</span><button className={buttonClass} onClick={cancelRequest}>取消</button></div> : null}
          {notice ? <p className="py-2 text-xs text-studio-muted">{notice}</p> : null}
          {[saveError, error].filter(Boolean).map((message, index) => <p key={index} role="alert" className="py-2 text-xs leading-5 text-amber-100">{message}</p>)}
        </div>
        <div data-planner-scroll role="tabpanel" id={`planner-panel-${activeTab}`} aria-labelledby={`planner-tab-${activeTab}`} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-5">
          {activeTab === "templates" ? <CreativeTemplatePanel templates={CREATIVE_TEMPLATES} selected={brief.referenceTemplate} disabled={!loaded} onApply={applyTemplate} onUpdate={(template) => updateBrief({ referenceTemplate: template })} onLoadDemo={loadTemplateDemo} onRemove={removeTemplate} /> : activeTab === "scene" ? <PlannerSceneEditor draft={draft} sceneDescription={sceneDescription} busy={busy} canGenerate={loaded && !!provider?.configured && !!draftValidation?.success} onGenerate={(instruction) => void generateScene(instruction)} onEdit={editScene} onEditCharacter={(role) => { if (draft) updateDraft({ character: { ...draft.character, role } }); }} onBack={() => switchTab("script")} /> : !draft ? <div className="flex h-full min-h-40 flex-col items-center justify-center px-6 text-center"><Sparkles className="mb-4 h-7 w-7 text-sky-200/60" aria-hidden="true" /><h3 className="text-lg font-semibold">从今晚的一个想法开始</h3><p className="mt-2 max-w-xs text-sm leading-7 text-studio-muted">写下创意，生成包含台词、声音操作和自然过渡的表演脚本。</p><button className={`${buttonClass} mt-4 lg:hidden`} onClick={() => setBriefExpanded(true)}>填写创作设定</button></div> : <div className="mx-auto max-w-[860px] space-y-1">
            {draft.sections.map((section, index) => {
              const active = activeSectionId === section.id;
              const silent = section.kind === "silent";
              const timing = getPlannerSectionTiming(section);
              const range = selection?.sectionId === section.id ? selection : null;
              const selectedText = range && range.start < range.end ? section.text.slice(range.start, range.end) : "";
              return <article key={section.id} data-planner-unit={section.id} data-planner-kind={silent ? "silent" : "speech"} className={`min-w-0 rounded-lg border-l-2 px-2 py-2 sm:px-3 ${active ? "border-sky-300/60 bg-sky-300/[0.045]" : "border-transparent hover:bg-white/[0.025]"}`}>
                {(silent || timing.seconds > timing.maximum) && <div className="mb-1 ml-9 flex flex-wrap items-center gap-2 text-[11px] text-violet-200">
                  {silent && <><span className="rounded border border-violet-300/20 bg-violet-300/10 px-1.5 py-0.5">无台词 · {purposeLabels[section.purpose ?? "asmr"]}</span><span>{timing.seconds} 秒</span></>}
                  {timing.seconds > timing.maximum && <span className="text-amber-200">{!silent && `台词预计 ${timing.seconds} 秒 · `}建议 {timing.maximum} 秒以内</span>}
                </div>}
                <div className="flex items-start gap-3"><button aria-label={`选择第 ${index + 1} 段`} aria-pressed={active} className="mt-2 w-6 shrink-0 text-left text-[10px] tabular-nums text-studio-muted/55" onClick={() => setActiveSectionId(section.id)}>{String(index + 1).padStart(2, "0")}</button><textarea aria-label={`第 ${index + 1} 段${silent ? "无台词内容" : "台词"}`} value={section.text} rows={1} maxLength={3000} placeholder={silent ? "写下这一段的动作、声音或等待…" : "写下一句台词…"} className="min-h-8 w-full min-w-0 resize-none overflow-y-auto rounded-sm bg-transparent py-1 text-[15px] leading-8 text-studio-text outline-none [field-sizing:content] focus:ring-0" onFocus={() => setActiveSectionId(section.id)} onSelect={(event) => captureSelection(section.id, event.currentTarget)} onClick={(event) => captureSelection(section.id, event.currentTarget)} onKeyUp={(event) => captureSelection(section.id, event.currentTarget)} onChange={(event) => updateSection(section.id, { text: event.target.value })} /></div>
                {active ? <div className="ml-9 mt-2 space-y-3 border-t border-sky-300/10 pt-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button aria-label={`AI 改写第 ${index + 1} 段`} className={`${primaryClass}`} aria-expanded={rewriteId === section.id} onClick={() => { setRewriteId(rewriteId === section.id ? null : section.id); setInstruction(""); setError(""); }}><Sparkles className="h-3 w-3" aria-hidden="true" />{selectedText ? "改写选区" : "AI 改写"}</button>
                    <button className={buttonClass} aria-label={`拆分第 ${index + 1} 段`} disabled={silent || !range} onClick={() => range && editStructure((current) => splitPlannerSection(current, section.id, range))}>{selectedText ? "选区独立成句" : "光标处分句"}</button>
                    <button className={buttonClass} aria-label={`合并第 ${index + 1} 段与下一段`} disabled={silent || index === draft.sections.length - 1 || draft.sections[index + 1]?.kind === "silent"} title="合并相邻台词，保留表演段落之间的边界。" onClick={() => editStructure((current) => mergePlannerSection(current, section.id))}>合并下句</button>
                    <button className={buttonClass} aria-label={`在第 ${index + 1} 段后新增`} onClick={() => editStructure((current) => insertPlannerSection(current, section.id))}>下方插入</button>
                    <button className={`${buttonClass} text-violet-200`} aria-label={`在第 ${index + 1} 段后新增无台词段`} onClick={() => editStructure(current => insertPlannerSilentSection(current, section.id))}>插入无台词段</button>
                    <button className={buttonClass} aria-label={`上移第 ${index + 1} 段`} disabled={index === 0} onClick={() => moveSection(section.id, -1)}>上移</button>
                    <button className={buttonClass} aria-label={`下移第 ${index + 1} 段`} disabled={index === draft.sections.length - 1} onClick={() => moveSection(section.id, 1)}>下移</button>
                    <button className={`${buttonClass} text-studio-muted`} aria-label={`删除第 ${index + 1} 段`} onClick={() => editStructure((current) => ({ ...current, sections: current.sections.filter((item) => item.id !== section.id) }))}>删除</button>
                  </div>
                  {rewriteId === section.id ? <div className="space-y-2 rounded-lg bg-black/15 p-3">{selectedText ? <div className="text-xs"><p className="text-sky-100">仅改写选中文字 · {selectedText.length} 字</p><blockquote className="mt-1 max-h-24 overflow-auto whitespace-pre-wrap text-studio-muted">{selectedText}</blockquote><button className="mt-1 text-studio-muted underline" onClick={() => setSelection(null)}>改为整段改写</button></div> : <p className="text-xs text-studio-muted">当前改写本段内容，也可在上方选中文字。</p>}<textarea aria-label={`第 ${index + 1} 段改写要求`} value={instruction} onChange={(event) => setInstruction(event.target.value)} className={fieldClass} rows={2} maxLength={2000} placeholder="想怎么改？例如：更像日常聊天，少一点说教。" /><button className={primaryClass} disabled={busy || !instruction.trim() || !provider?.configured} onClick={() => void runPlanner("rewrite")}>{selectedText ? "改写选中文字" : "改写这一段"}</button></div> : null}
                  {silent ? <div className="flex flex-wrap items-end gap-3 text-xs text-violet-200"><label className="space-y-1"><span className="block">段落用途</span><select aria-label={`第 ${index + 1} 段用途`} className={fieldClass} value={section.purpose ?? "asmr"} onChange={event => updateSection(section.id, { purpose: event.target.value as PlannerSection["purpose"] })}>{(["asmr", "transition", "interaction"] as const).map(purpose => <option key={purpose} value={purpose}>{purposeLabels[purpose]}</option>)}</select></label><label className="space-y-1"><span className="block">时长（秒）</span><input aria-label={`第 ${index + 1} 段无台词时长`} type="number" min={0.5} max={600} step={0.5} className={`${fieldClass} max-w-28`} value={section.durationSeconds ?? 5} onChange={event => { const seconds = Number(event.target.value); if (Number.isFinite(seconds) && seconds >= 0.5 && seconds <= 600) updateSection(section.id, { durationSeconds: seconds }); }} /></label></div> : null}
                  <details className="text-xs text-studio-muted"><summary className="cursor-pointer">导演与声音 <span className="ml-2 text-studio-muted/65">{silent || draft.performanceVersion === 1 ? "表演与声音安排" : `句后等待 ${getPlannerPauseSeconds(section)} 秒`}</span></summary><div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2"><label className="space-y-1"><span>段落备注标题</span><input aria-label={`第 ${index + 1} 段标题`} className={fieldClass} value={section.title} maxLength={120} onChange={(event) => updateSection(section.id, { title: event.target.value })} /></label>{!silent && draft.performanceVersion !== 1 ? <label className="space-y-1"><span>句后等待（秒）</span><input aria-label={`第 ${index + 1} 段等待秒数`} type="number" min={0} max={30} step={0.05} className={fieldClass} value={getPlannerPauseSeconds(section)} onChange={(event) => { const seconds = Number(event.target.value); if (Number.isFinite(seconds) && seconds >= 0 && seconds <= 30) updateSection(section.id, { pauseAfterSeconds: seconds }); }} /></label> : null}
                    <label className="space-y-1"><span>导演提示</span><textarea aria-label={`第 ${index + 1} 段导演提示`} rows={2} className={fieldClass} value={section.direction} maxLength={1000} onChange={(event) => updateSection(section.id, { direction: event.target.value })} /></label><label className="space-y-1"><span>音效建议</span><textarea aria-label={`第 ${index + 1} 段音效建议`} rows={2} className={fieldClass} value={section.soundSuggestions} maxLength={1000} onChange={(event) => updateSection(section.id, { soundSuggestions: event.target.value })} /></label>
                    {([['emotion', '情绪'], ['style', '风格'], ['pace', '语速']] as const).map(([key, label]) => <label key={key} className="space-y-1"><span>{label}</span><input aria-label={`第 ${index + 1} 段${label}`} className={fieldClass} value={section[key]} maxLength={100} onChange={(event) => updateSection(section.id, { [key]: event.target.value })} /></label>)}
                    <label className="space-y-1"><span>左右位置</span><select aria-label={`第 ${index + 1} 段位置`} className={fieldClass} value={section.position.pan < -0.2 ? "left" : section.position.pan > 0.2 ? "right" : "center"} onChange={(event) => updateSection(section.id, { position: { ...section.position, pan: event.target.value === "left" ? -0.7 : event.target.value === "right" ? 0.7 : 0 } })}><option value="left">左侧</option><option value="center">居中</option><option value="right">右侧</option></select></label>
                  </div></details>
                </div> : null}
              </article>;
            })}
            <div className="ml-4 mt-4 flex flex-wrap gap-2"><button className={buttonClass} onClick={() => editStructure(current => insertPlannerSection(current))}><Plus className="h-3.5 w-3.5" aria-hidden="true" />新增一句</button><button className={`${buttonClass} text-violet-200`} onClick={() => editStructure(current => insertPlannerSilentSection(current))}><Plus className="h-3.5 w-3.5" aria-hidden="true" />新增无台词段</button></div>
          </div>}
        </div>
        {draft && activeTab !== "templates" ? <div className="flex shrink-0 items-center justify-end border-t border-studio-line px-4 py-3 sm:px-6"><button aria-label="采用并创建工程" className={`${primaryClass} shrink-0`} disabled={busy || !loaded} onClick={adopt}>采用脚本并开始制作<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></button></div> : null}
      </div>
    </section>
  );
}
