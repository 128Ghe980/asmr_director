# AI ASMR Studio Handoff

Last updated: 2026-12-15

Read this first when resuming the project after context compaction or as a new AI agent. This is the high-signal handoff. For history and rationale, read `docs/project-archive.md`.

## Current update — 2026-12-15 / 独立生产主机部署

部署分支从 `d341cac` 建立，新机从空工程开始，不迁旧库或个人录音。首先阅读 [Windows 部署手册](DEPLOYMENT.md) 及[复现记录](records/2026-12-15-production-deployment.md)。新机按实际目录生成本地配置。下文的旧机盘符、构建和声音数量只代表历史现场。新机真实 H3 视频与合片仍需验证。

## Earlier update — 2026-12-14 / 工作台启动、文案时长与中日语音频发布

本版从 `a9bb6ad` 起，合并归档根目录启动脚本、文案时长提示、中日语参考上传与日语切分。当前分支为 `codex/voxcpm2-product-generation`。发布核对时用根目录启动脚本启动了 3001，确认构建 `DTBA9b0qzj6BpqsRqzu7c` 和 7 个正式参考可用。原 28 项实验改动与独立 Irodori 试听记录留在本地。具体范围、验收及远端核对见[发布记录](records/2026-12-14-studio-publication.md)。

## Earlier update — 2026-12-14 / 参考上传与日语切分已部署

参考栏「添加」支持中文/日语录音，保存语言和原文并自动选中；窄屏下参考名完整显示。「更多生成设置 → 台词语言」提供自动/中文/日语，与参考音色语言分开。日语普通 ASR、同语种窗口补句、整段/重检贯通；无安全静音时走日语词边界强切，词间低能量/零交叉选点、原 PCM 保留、新增候选不自动采用。中文 CTC 路径保持。旧长文候选没有语言字段时仍复现其历史补句配方。

3001 已启用 `.local/releases/reference-zh-ja/apps/web`，build `DTBA9b0qzj6BpqsRqzu7c`，根目录启动命令已随正式配置生效。450 Web、192 Python、TypeScript、lint、构建通过；真实上传、日语普通切片及 8.64 秒录音经实际强切入口得到三段候选通过，原音/工程保持。7 个正式参考及 28 个范围外文件保持。本轮没有新 TTS/DP/H3，切分仍需用户试听采用，未提交推送。详见[本轮记录](records/2026-12-14-reference-upload-and-japanese.md)和 QA `I:/AI/asmr_director/qa/reference-import/2026-12-14-zh-ja/`。工具策略拦截了约 5.6 MB 测试临时文件清理，文件保留。

## Earlier update — 2026-11-19 / 文案时长由用户决定

创意页按首份结构完整、满足表演内容要求的回复显示草稿。全片偏离目标上下 20% 或单段超出节奏建议时会提示，用户仍可查看、修改并直接采用。真实视频按采用的 WAV、尾音和段尾留白核对单段 15 秒上限。创作预算及历史原因见[文案规格](specs/2026-10-28-performance-script.zh.md)和[当时的实测](records/2026-10-28-performance-script.md)。

3001 已切换到 `.local/releases/planner-duration-preview/apps/web`，build `6uemKHuvBOanoF3tV8zOm`。根目录「启动工作台.cmd」使用同一正式配置。146 项相关测试、完整生产构建、真实 HTTP 的短长稿返回检查通过。部署与恢复证据见[本轮记录](records/2026-11-19-planner-duration-preview.md)。

## Earlier update — 2026-11-06 / 发布与下一步复测

上次提交 `6ec3cb0` 之后的先声音试验、动作声音接续、候选追加和新建工程修复一并归档。当前用生成机更新包复测 64 秒工程：先听木盘从无台词转入台词时响度是否自然，再看手部落点和口型。更新方法、预期重做的段号和 Git 回执见[发布记录](records/2026-11-06-asmr-dual-audio-publication.md)。

## Earlier update — 2026-11-06 / 连续动作响度、两路音频参考及新建工程

以已后处理人声为响度参照，用户允许 ASMR 触发声稍响或稍轻。V2 对连续动作比较前段末尾与本段开头的发声，普通和增强合片对接续前段采用同一处理，峰值保护优先调节声音素材。动作接续的台词主视频用人声对口型、用独立音效对手部时机，最终混音一次。详见[中文约定](specs/2026-11-06-asmr-level-and-references.zh.md) / [English](specs/2026-11-06-asmr-level-and-references.en.md)。

生成机更新包 `I:/AI/asmr_director/artifacts/h3-asmr/ASMR-video-runner-dual-audio-update-2026-11-06.zip`。需更新解压的工程与 ComfyUI 自定义节点并重启 ComfyUI。QA `I:/AI/asmr_director/qa/asmr-sound/2026-11-06-separate-references/`，重点看 `balanced-pcm.json`、`64s-upgrade-verification.json`、`live-export.json`。真实台词加合成木盘敲击的边界电平差由 17.2 dB 降至 0.01 dB 以内。旧 64 秒完整候选的模拟 HTTP 升级复用 6 段音效和 6 段画面，重做第 3、6、9 段画面和两条合片。实际 H3 动作同步待生成机复测。

3001 当前使用 `.local/releases/project-create-planner/apps/web`，构建 `XIuRyi64PfpEziCmUwDrN`。工程编辑页点击新建会激活空项目并进入 AI 创意策划。实测旧版留下 9 个示例片段，新版在 1350px / 390px 均为 0 个，原项目可切回。Web 161 项、runner 67 项相关测试和 DSP 20 项测试通过。页面 QA/回退启动配置在 `I:/AI/asmr_director/qa/project-library/2026-11-06-new-project/`。

## Earlier update — 2026-11-06 / 批跑续跑与追加版本

独立批跑器的「开始 / 断点继续」在候选总数留空时恢复上次的编号范围，首次生成一版。「再生成一版」只处理下一个候选号，主画面、独立音效、参考与合片使用同一编号。CLI 用 `--append-candidates N` 追加 N 版，`--candidates N` 仍用于显式检查 1 至 N。种子与候选范围在正式运行前写入恢复记录。全新输出目录默认随机，显式 `--seed` 可复现。网页导出从源码目录读取批跑器。以前下载的包需要替换其内的 `runner.py`。

更新包 `I:/AI/asmr_director/artifacts/h3-asmr/ASMR-video-runner-new-candidate-update-2026-11-06.zip`。验证目录 `I:/AI/asmr_director/qa/video-batch/2026-11-06-candidates/`。其中 `http-e2e-results.json` 记录旧 9 镜头包升级、搬走全部旧 MP4 后追加、中断与续跑、随机与固定种子。`legacy-sidecar-only-after.json` 覆盖仅留下旧音效任务的恢复。`suite-verification.json` 记录 225 项测试通过，`tk-gui-check.json` 记录窗口实际按键，`export-verification.json` 和 `package-verification.json` 核对 3001 导出与更新包包含同一份 runner。使用实际工作流和本地模拟 ComfyUI，目标机的 H3 渲染留待试跑。

## Earlier update — 2026-11-05 / 无台词原生声音与动作接续

用户实际试跑反馈声音不贴画面，要求试无台词主片原生ASMR，并让部分台词延续前段操作。新导出silentAudioMode=action-first：所有silent不另跑音效，speech显式asmrSound.continuation=previous-silent映射紧前silent任务referenceShotId。同候选主片原音参考→新音效→一次D/平衡+原WAV混合→同一AUDIO供H3和CreateVideo；增强合片不再次处理混音speech，silent用自己原声D替换。旧native/asmr-first保留，独立镜头不绑定声音引用。缓存/恢复/only/重做/模式回切覆盖，修复后面缺WAV阻挡前面有效源；无节点或引擎改动。

创意/设计/校对/编辑器增加持续操作语义和显式标记。真实DP12业务13上游，前三自由稿78/97/95秒：最后有边做边说，但源段边界暂停/方位矛盾尚在，不能声称自动文案稳定通过。独立交付使用助手明确持续方向+9真实DP设计，3对动作/声源/标记审查通过，6条原D人声及尾零按旧ZIP原字节复用；0新TTS/ASR/H3，不是视听验收。

3001 `.local/releases/action-first/apps/web` build `K0vtVYmHPyU9whwpAeoSD`，20:55HKT上线，父25160/监听26696；回退本QA/start-production.before.ps1指向sound-first-spatial。隔离13生产+13测试、473 Web、192 runner、26lint/完整构建通过；8静态7参考4WAV服务核验。当前16段/11采用/5silent/16设计/11D UI JSON前后完全一致，未加入3接续；桌面和390px可用。28历史范围外保持，HEAD仍6ec3cb0，本轮与前轮新实现均未推。

QA `I:/AI/asmr_director/qa/asmr-sound/2026-11-05-action-first/`，优先final-verification、release-overlay、activation/service、runner-verification、delivery-independent-verification、ui-export-verification、planning-trial02-semantic-review。试跑包 `artifacts/h3-asmr/ASMR-action-first-trial-2026-11-05.zip` 为9主+6音效/3接续、63.695s、4独立镜头，40项9,819,567bytes，sha54a9cefb…；无角色图，画幅未指定沿用横屏默认可在GUI改。完整更新包`ASMR-video-runner-action-first-update-2026-11-05.zip`14项2,858,253bytes，sha667c7f2d…；10节点/engine/SOFA原字节。交付3模式51禁网payload，实际UI16主+11音效另27个，总78过；0网络/H3。包内TRIAL.zh.txt说明，实际音画/口型/听感待生成机。[详细记录](records/2026-11-05-action-first.md)。AudioQualityV1与其他暂停保持。

## Earlier update — 2026-11-05 / 无台词先声音试验与空间规划

用户要求先生成无台词独立声音再参考音频生成画面，同时查空间后处理。新导出可选silentAudioMode=asmr-first，旧缺省native；GUI按项目/原生/先声音。runner先本次ASMR候选，原MP4通过LoadAudio/Trim同时进H3参考和主片原声，角色图/尾帧保持。普通版raw、增强版一次D replace，无新本地工具。候选/SHA依赖、前置阻断/恢复、原生回切、only历史依赖、小数时长已覆盖。

当前16段全static与其脚本基本相符，旧39段38static且有左右文字错配。创意→设计→校对补7种运动语义，符合条件的≥3声音试听至少1段发声中单向移动，末尾/repair共用检查；不强套orbit，不扩单路径DSP。9业务10fetch真实DP：4明确案例、最终91秒自由稿及其8秒移动木盘设计贯通，1网络失败重试、1整稿修复失败保留。0新TTS/ASR/H3，非听感验收。

最终3001 `.local/releases/sound-first-spatial/apps/web`，build `RcDxphISW5cJw4YWgXQnG`，启动父7384；入口不变，回退主QA/spatial-refinement/start-production.before.ps1。最终375 Web/172 runner、16 lint/webpack+TS、8静态7参考4WAV服务验证过。三次UI项目导出字节一致，仍16段/11采用/11D/已保存；28范围外保护。新源码未提交，已推基线6ec3cb0。

QA `I:/AI/asmr_director/qa/asmr-sound/2026-11-05-sound-first/`，优先读final-verification、dp-final-review、delivery-package-verification、runner-update-package-verification和spatial-refinement下激活/服务回执。实际UI试跑包 `artifacts/h3-asmr/ASMR-sound-first-trial-2026-11-05.zip` 保留当前16段及原静止声位，16+16任务、11D+10处0.35尾零、约108.848s、64禁网payload通过，无角色图需用户在runner选择。完整更新包 `ASMR-video-runner-sound-first-update-2026-11-05.zip`含旧节点/引擎/SOFA原字节，不覆盖工程/结果。最终仅创意规则再更新，导出代码与已验证包一致。实际H3画面对声、目标机节点及最终听感待跑；AudioQualityV1、其他暂停保持。[记录/恢复说明](records/2026-11-05-sound-first.md)。

## Earlier update — 2026-11-05 / 质量与连续性版本发布归档

用户要求记录推送。将11-02 ASMR质感/响度与11-04窗口/留白两轮已验证改动一并归档，69既有文件加本次发布记录共70项，分支 `codex/voxcpm2-product-generation`，基线1afcc47。69源码/测试/文档与最终验证哈希一致，28历史范围外保持；不混入空间实验，不重跑模型、重建或重启。精确commit/远端SHA与发布状态以 `I:/AI/asmr_director/qa/voice-continuity/2026-11-02-window-pause/publication-2026-11-05.json` 为准，前两轮记录“未提交”为当时历史状态。运行仍为下述voice-continuity build，AudioQualityV1与其他暂停保持。[发布记录](records/2026-11-05-asmr-quality-continuity-publication.md)。

## Earlier update — 2026-11-04 / 跨无台词窗口与实际段尾留白已部署

11-02 开始、额度中断后本日完成。短句 context v2 跨 silent 取真实后文、不足补固定续句，实际最后台词也 prefix 取目标；v1 旧数据兼容、已采用音频保留，模型/参考/CFG/步数不变。非最终人声默认交付尾静音 0.35 秒；旧非零 pause 保留，显式 tail_pause_seconds=0 可关；无台词不默认加。原音/D 后追加数字零，备份 PCM 不改；整体试听/音频 ZIP“交付音频”/视频 WAV 一致，主镜及 ASMR 同长，含 D 尾音与留白最多 15 秒。两页仅选中段露同一控件，改留白不重生 TTS/D。

隔离 19 生产+23 测试/fixture，637 Web 测试、42 文件 lint、Webpack/完整 TS 通过，另 2 真实 Python 包/D 集成过。实际旧39段20人声输入 probe 从旧18误末段变20 prefix。3001 现为 `.local/releases/voice-continuity/apps/web`，build `sXd34soKlctj7F4E1TWu0`，22:29HKT 启动父21360；原入口不变，备份在QA。服务8静态/7参考/4WAV核验过；真实刷新用户当前《直播间里的助眠小时光》16文本、11采用/5无台词/16设计/11D、保存保持，首段0.35可见，未改工程。

旧39段万圣节重导出 `artifacts/h3-asmr/Halloween-new-2026-10-30/Halloween-new-ASMR-tail-pause-2026-11-04.zip`：42,437,421 bytes，113项，SHA `100acb19c04a845a005244f5504cb84303efc0bf7254ccc18938e5969faf237c`。19条各加16800零帧，末条不加，20 D原PCM及19silent保持；39主+39ASMR禁网payload、672×1216/13独立/最多2接续过，总297.81秒、预计24fps298.1667秒。原JSON/旧ZIP/40WAV、28范围外保护；无新DP/TTS/ASR/H3，无新音色/成片听感结论，未提交推送，已发布基线仍1afcc47。旧包须重导，新窗口只影响后续生成。

QA沿用 `I:/AI/asmr_director/qa/voice-continuity/2026-11-02-window-pause`，优先读 `release-verification.json`、`activation.json`、`service-verification.json`、`ui-verification.json`、`package-verification.json`、`final-verification.json`。独立91测试为子集；早期大Buffer测试超时和旧存储模拟失败保留日志并已修正。受保护README仍有历史说明，以[本轮记录](records/2026-11-04-voice-continuity.md)及[中文合同](specs/2026-11-04-voice-continuity.zh.md)/[English](specs/2026-11-04-voice-continuity.en.md)为准。Audio Quality V1及其他暂停保持。

## Earlier update — 2026-11-02 / 独立ASMR质感与响度平衡已本地部署

先按用户要求发布既有78文件：`1afcc4753d3033b052434b7f276b8e060c44432d` 已推到 `codex/voxcpm2-product-generation` 并核远端。之后本轮新代码未提交：新创意/设计/校对强调ASMR真实材质接触与可听差异，role区分trigger/ambience；新节点在D后有限校平、环境不抬底噪，旧缺role原prompt/D路径保持。网页新增用途/相对微调。注意仅manifest prompt不变时role/gain改动才只重合；网页换role也换包装prompt，会重生该音效。

真实DP15上游（12设计+3策划），最终4trigger1ambience、同90秒brief重试80秒结构通过；仍有双侧外扫错设单向声像/糖纸材质二选一/文案偏软接触局限，0新TTS/ASR/H3，无试听。385 Web相关+153 runner+16 DSP+2真实导出集成通过（专门23 runner已包含在153中），15文件lint/完整Webpack+TS通过。3001现为 `.local/releases/asmr-sound-quality/apps/web`，build `62UR1pURBeVJ2uNUJxtY1`，04:19HKT启动，原无监听；8静态/7参考/4WAV字节通过。真实刷新原39文本/20采用/39设计/20D/保存保持，只查看新控件未改工程。

完整更新包 `I:/AI/asmr_director/artifacts/h3-asmr/ASMR-video-runner-sound-quality-update-2026-11-02.zip`（14项，含engine/SOFA，排除workflow/工程/outputs）须同步本地runner与目标ComfyUI节点并重启；新生成自动role，旧无role不自动升级。生产HTTP五段35秒、5+5禁网payload验证过，QA没有导入用户库。主QA `I:/AI/asmr_director/qa/asmr-sound/2026-11-02-quality` 查 `baseline-publication.json`、`real-dp-review.json`、`release-verification.json`、`activation.json`、`service-verification.json`、`ui-verification.json`、`delivery.json`、`final-verification.json`。28范围外与旧工程/ZIP保护；Audio Quality V1与其他暂停保持，未称H3音质验收。[完整记录](records/2026-11-02-asmr-sound-quality.md) / [中文合同](specs/2026-11-02-asmr-sound-quality.zh.md) / [English](specs/2026-11-02-asmr-sound-quality.en.md)。

## Earlier update — 2026-11-02 / 先发布当前版本，再改ASMR质感与音量

用户认可prompt语义大体可用，关注真实生成同质化、不像专门ASMR、听感奇怪及音量高低差，要求先记录推送再改。发布既有77文件+本轮记录，历史28范围外保持；精确SHA及实际Git结果见`qa/asmr-sound/2026-11-02-quality/baseline-scope-audit.json`和`baseline-publication.json`。旧D先−27LUFS再空间/gain，混音仅削峰，未按最终用途平衡。下一版聚焦ASMR制作质感、声音多样性及trigger/ambience响度处理，不扩大为全面表演重写；发布事实与后续实现分开。[发布及反馈记录](records/2026-11-02-asmr-quality-baseline-publication.md)。Audio Quality V1与其他暂停保持。

## Earlier update — 2026-11-01 / 万圣节独立声音提示词诊断

用户要求检查变装稿白噪音prompt。39条逐段对照：16触发声、20台词+3过渡底声；23条安静段与导出代码统一的材料/接触动作包装冲突，第11段轻敲却禁止实际接触，4/17/19/21/23/25/29左右意图被mono后中央static处理丢掉。第29次数用词有歧义；第33拆糖及6/19/27最终时序基本合理。底声−30/−36、实际触发−12/−18，不凭文字断言响度或人声泄漏。仅诊断，源码/工程/ZIP/浏览器/部署不变，0模型调用、无提交推送。证据 `qa/halloween/2026-10-30-new/prompt-review-2026-11-01.json`；[详细记录](records/2026-11-01-halloween-sound-prompt-audit.md)。Audio Quality V1与其他暂停保持；当前服务仍下述storage release。

## Earlier update — 2026-10-30 / 新万圣节已入库，保存容量修复已部署

用户问“39段是什么、项目列表没看到”：39为20台词+19无台词表演的时间线，最终合成一个视频；批跑另有39同长ASMR任务。上轮未导入，本轮真实UI导入后发现localStorage保存失败，现改为IndexedDB主库、保留旧库迁移来源，修复读出后回写失败误回退示例，并按事务完成/写入顺序显示保存状态，保护保存等待期间的新编辑与取消。生产4文件+测试8文件仅叠加到原干净release；隔离18文件216测试全过、lint零警告、Webpack/TS通过。

23:03HKT已切3001至`.local/releases/project-library-storage/apps/web`，build `OjWEvWXsfoGeJ_UBk30pg`，启动父39496；入口仍`I:/AI/asmr_director/service/2026-10-16/start-production.ps1`，回退脚本位于本QA。服务HTTP200、8静态资产/7参考/4原始及后处理WAV字节核验通过。重新导入完整JSON后真实刷新，页面仍显示新版《万圣节夜游前的小小变装仪式》已保存，18项目（17旧+1新）、20采用/19无台词/39设计/20D全部在，39段文本等于交付源。

QA `I:/AI/asmr_director/qa/project-library/2026-10-30-storage/`优先读final-acceptance，再查activation、service-verification、ui-after-reload及import-saved-after-reload.png；release-verification是部署前构建历史回执。完整交付JSON/ZIP保持，本轮0DP/TTS/ASR/H3、无提交推送；不重跑已完成内容helper。此结果覆盖下方旧“未入库/无UI持久化”的当时状态，H3成片和第18段发音试听仍未验收；No-sleep暂停及Audio Quality V1路线保持。[完整记录](records/2026-10-30-project-library-storage.md)。

## Earlier update — 2026-10-30 / 新万圣节空手互动批跑包已交付

用户要求重新生成万圣节并监督DP迭代。新稿《万圣节夜游前的小小变装仪式》，工程`asmr_planner_20261030_124255`，近距离空手v4/竖屏，20新真实人声+19无台词，工程278.16秒。脚本11、设计83、D规划1，共95个唯一deepseek-v4-pro响应留证；三轮画面设计修正动作超时、重复递糖/挥手、轻点丢失和拟音错配，39段核心独立复核过，未手改生成字段。整理6秒、拆糖7秒、递糖5秒，持续触发≤10；13独立镜头、最多两次尾帧接续、无parts。

20条VoxCPM2 soft_zh/reference_only/clip/CFG2/10真实采用，20D经HTTP完成。guard最低2.106GiB、无中止且正常退出；ASR17精确+2同音字，1句“夜游前”识别“也有钱”仍待听，页面第18段提示，不称全部发音通过。新包`I:/AI/asmr_director/artifacts/h3-asmr/Halloween-new-2026-10-30/Halloween-new-ASMR-batch.zip`，40,511,599bytes，SHA`c0b21c5cf971f0ecb344e8c4e208f2ad5909a11b294009d5cc91074f1d64388e`；113文件/78禁网payload、原音/D/DP字段/14资源通过，39主+39ASMR，含尾音预计291.583秒约4分52。同期完整JSON/39卡20音频试听HTML交付。HTTP仅传输副本压缩重复元数据，完整工程/所有设计保留。

QA `qa/halloween/2026-10-30-new/` 看package-verification、independent-design-review、asr/final-review和sealed finish-checkpoint；勿重跑已完成helper。浏览器导入操作执行前被中断，旧工程未动；无UI持久化或H3成片验收。无产品改动、部署、提交推送，仍3001 performance-pacing build `R7R1RdTxRIJFu2Ught-nO`。旧No-sleep暂停不恢复，Audio Quality V1路线不变。[完整记录](records/2026-10-30-halloween-pantomime-production.md)。

## Earlier update — 2026-10-30 / 完整动作、15秒任务及周期独立镜头已部署

用户指出原17内容段被拆成35任务、拆糖25秒、台词碎及尾帧累积暗糊。新创作完整台词约20–35字/6–12秒，一次动作通常3–8秒/最多10，反应上限5、过渡10、持续触发15；时间不足充实当前主题，不能拖动作凑。近距离v4/禁令v3，旧快照不重写。新≤15秒无台词不再5秒分块，真实WAV含后处理尾音≤15；runner取消5秒截断，合法帧量化15秒→362帧保留。全部模板/展开任务首镜new、最多连续两次再new，旧包runner内存应用并更新缓存身份，不改磁盘工程。独立ASMR仍无参考H3文生视频取音+D处理，非单纯白噪音。

本QA `I:/AI/asmr_director/qa/performance-script/2026-10-30-pacing/`：12业务/18真实DP；最终near 6台词+5无台词105秒（静音4–8），counter 9+5共136秒（4–9），目标120且均一次修复。节奏结构通过，独立审查记录静止手势配拟音、递糖跨台词/等待和物件初态等残留，非全语义通过；原始失败保留。独立设计递糖5秒/拆糖10秒均无parts，后者修复invisible/imaginary目标后纯空手动作。0新TTS/ASR/H3，No-sleep内存阻塞不恢复。

隔离451测试/24文件lint/webpack+TS，完整UTF8 Python122通过。18:23HKT3001已切换`.local/releases/performance-pacing/apps/web`，build `R7R1RdTxRIJFu2Ught-nO`，启动父5408；入口仍service/2026-10-16/start-production.ps1，回退本QA/start-production-before.ps1。8资源/7参考/2日语WAV/11源码/28范围外通过，实际两HTTP ZIP共30禁网payload通过。交付artifacts/h3-asmr下`ASMR-whole-action-trial-2026-10-30.zip`（拆糖10+递糖5秒，2主+2ASMR）及`ASMR-video-runner-pacing-update-2026-10-30.zip`。只升级runner不会改变旧稿25秒或合并已有5秒parts，须修改内容并重新设计导出；旧包原音保持。无浏览器视觉或H3成片验收，未提交推送，Audio Quality V1路线及其他暂停不变。[完整记录](records/2026-10-30-performance-pacing.md)。

## Earlier update — 2026-10-30 / 近距离互动空手对镜纠正已部署

用户针对万圣节视频的无头衣领/孤立脸要求改为无实物表演，并在充值后要求真实DP反复验证。近距离互动模板v3显式 `visualPerformance:pantomime`，固定完整S1/空手/机位，操作以镜头坐标定位；剧情仍可说领子/脸/头发，画面只写手势，独立拟音材料只供取音。旧模板快照未自动升级，原万圣节包/工程/音频保持。创意/改写、短段与长段设计、整批校对、H3预览/批量/ZIP共10生产文件贯通；parts阶段与当前任务聚焦、无台词精确预算修复反馈、纯凝视安静均落地。

2026-10-29真实DP20业务/24上游，均deepseek-v4-pro：最终5案例核心空手语义通过，120秒策划首稿87秒、一次修复113秒（35台词+78无台词），0新TTS/ASR/H3和零PCM。QA `I:/AI/asmr_director/qa/reference-templates/2026-10-29/pantomime/`；`final-independent-review.json`核对全部原始响应及哈希，`trials/final-pass-20261029T114853792/` 是5段组合验证工程，生成字段未手改，只重算来源/前镜指纹。仍有少量拟音时序/声位不够细、review漏检旧重复收尾；不是全面导演质量验收。

2026-10-30恢复时3001已无监听，随后启动新隔离发布 `.local/releases/camera-pantomime/apps/web`，build `d_ve0slMiD3J1OqoU2Mgq`，当时Node36840/父30300；未停止任何进程。273项隔离测试、19文件lint、最终措辞15相关复验及Webpack/TS通过；8静态资源/7参考/2日语WAV/10源码/28范围外核对通过。实际HTTP导出5段54.2秒→13主+13ASMR，42条ZIP、原音字节、DP字段、DSP与声音职责通过，见 `http-export-verification.json`。启动入口仍在service/2026-10-16/start-production.ps1，旧脚本备份在本QA可回退。未做浏览器视觉或H3成片验收，未提交/推送；新选v3模板生效，旧保存工程保留其模板快照。完整恢复见[记录](records/2026-10-29-camera-pantomime.md)。

只按最新指令重开空手演出问题，Audio Quality V1与其他暂停不变。DP余额已恢复，但下述No-sleep RAM阻塞未解除，不自动重试TTS或将旧无余额事实当成当前DP状态。

## Earlier update — 2026-10-29 / 助眠禁止新内容等待内存恢复

用户要求再做助眠禁止版本且禁止万圣节，沿用约5分钟/竖屏。新稿《清醒用品，请小声挑》使用forbidden-counter-trade/character_framing，10台词+18无台词270秒，全部助手创作；外部DeepSeek只读余额检查仍不可用，0付费模型调用。初稿/28段设计草案已准备，QA `no-sleep/2026-10-29/`，工程asmr_no_sleep_20261029102721。首条soft_zh完整6.9s参考、reference_only/clip真实TTS在1.452GiB余量被50ms/1.5GiBguard终止，无成功WAV；native16532和guard15872均退出，未同条件重试或关闭用户应用。备用GPT-SoVITS未运行，不启动替代。根已询问用户保存并关闭暂不用大软件，等待答复与实测资源改善；不可据时间过去重试。恢复按voice-checkpoint、guard/stop-receipt和[本轮记录](records/2026-10-29-no-sleep-production.md)，先新guard+单句成功再继续。尚无正式批跑包/H3/人声后处理完成；不覆盖旧万圣节或浏览器工程，不改路线/产品源码/部署，无提交推送。

## Earlier update — 2026-10-29 / 批跑器横竖画幅已完成

用户要求可自定义横屏/竖屏。`tools/comfy-batch`四文件完成GUI/CLI/包默认 `aspectRatio`，linked ResolutionSelector改比例并保留像素预算，标准模板为672×1216/1216×672；旧缺省指纹保持，主/ASMR两路一致，切回历史及未知任务恢复有回归。Python3.12.8运行器146项通过，生产3001真实HTTP导出已包含最新runner，离线三设置18payload通过。更新包 `artifacts/h3-asmr/ASMR-video-runner-aspect-update-2026-10-29.zip`（46,612bytes；SHA及验证在 `qa/video-batch/2026-10-29-aspect/update-package.json`），仅覆盖运行器/说明，不含工作流/工程/素材。无3001重启、H3或提交推送；Tk截图超时，不能称视觉验收通过。28范围外保持，Audio Quality V1路线不变。[记录](records/2026-10-29-batch-aspect-ratio.md)。同时请求的万圣节加长版已交付：10条旧真实人声+16无台词275秒，工程297.4秒，含D尾音和帧对齐预计304.25秒。26设计中16来自API、10在余额不足后由助手补写，10条旧D方案经本地重新渲染获得新回执；69主+69ASMR任务，163文件/138禁网payload通过。最终portrait ZIP为8,192,619bytes，SHA b1aff4c0fba0b067f7f23f24e4a7ff574fb67b4392e9eaab59f3b5f2c958cc9d，位于artifacts/h3-asmr/Halloween-extended-2026-10-29/。UI载入显示26设计/后处理10/10，但本地保存不可用，完整JSON另存；不称浏览器持久保存或H3成片成功。QA reused-voices/delivery-finalization.json和封存checkpoint为恢复入口，不重跑已封存helper；原14句失败稿、两次TTS资源中止及402/413均留证，guard已停。[加长版完整记录](records/2026-10-29-halloween-extended.md)。

## Earlier update — 2026-10-29 / 可强制切分的候选自动执行

按用户要求将原手动强切改为当前工程/工作区空闲时串行自动执行，涵盖加载历史与新生成/批量完成；只新增候选供试听、不自动采用。页面会话内尝试去重、已有派生结果去重，失败继续其余源并可手动重试；选段不中断，切工程/模式取消，显式取消暂停队列，手动重试/新生成候选恢复。首次相关测试3个旧禁止POST断言失败已更新fixture，最终18文件301通过/1条件跳过、lint退出0（1既有warning）、Webpack/TS构建通过。3001已更新 build `6i9y2gc1uL9nGDjYlbvGT`，活动源码 `.local/releases/automatic-force-split/apps/web`，PID19492/parent37260；入口仍为 `service/2026-10-16/start-production.ps1`。8资源/7参考/两日语WAV/6源码/28范围外哈希通过，3041预览停止；QA `I:/AI/asmr_director/qa/force-split/2026-10-29-auto/`。无真实模型调用、浏览器交互验收或新增提交推送。Audio Quality V1继续，其余暂停保持。[本轮记录](records/2026-10-29-automatic-force-split.md)。

## Earlier update — 2026-10-29 / 万圣节内容已导出批跑包

用户要求不等待逐步修改，一口气完成万圣节ASMR并下载批跑。已用近距离互动模板生成《女巫的出门前检查》：10真实台词+7无台词段，全部采用、17段画面声音设计及10条D后处理完成，已回填用户UI。交付`I:/AI/asmr_director/artifacts/h3-asmr/Halloween-2026-10-29/Halloween-ASMR-batch.zip`，11,593,732bytes，SHA256`bcec7c8e569dc0c55132ef4022e6c96e9e687cfa81d2978bee5c14d96a89b4bd`。35主任务+35ASMR；工程142.4秒，包因10条后处理各0.65秒尾音为148.9秒，24fps预计149.083秒（约2分29秒）。独立95文件/10WAV/连续块/资源/70payload无联网dry-run通过；实际H3与最终合片未执行，运行前需角色图及包内音频节点。ASR7条精确、3处短词差异未主观确认。长文6次资源保护中止后本任务改`clip`成功，另2次技术重试；50ms/1.5GiB保护保持，失败及成功都留证。QA`qa/halloween/2026-10-29/`，恢复看checkpoint、package-verification/receipt、asr/verification与[记录](records/2026-10-29-halloween-production.md)。无产品源码修改、部署或本轮Git发布；此前质量优化暂缓与路线保持。

## Earlier update — 2026-10-29 / 保留现状、记录推送

2026-10-29 用户决定**保留当前版本，暂缓进一步生成质量优化**：主要使用基本固定机位，闲聊/接话/小玩笑暂不强求；不实施刚提出的动作完成条件、额外语义校对、声位细化及时长不足草稿保留方案。已知时长失败和第4→5段状态问题继续记录，不标为修复或质量通过。本次仅记录并单独提交推送既有75功能文件＋7文档，28项范围外保持；源码复用已验快照，不重跑模型/构建或重启服务。实际commit、远端SHA及保护结果见 `I:/AI/asmr_director/qa/performance-script/2026-10-28/publication.json`；分支`codex/voxcpm2-product-generation`，基线87d3e49。Audio Quality V1继续、其他SFX实验暂停，不新增路线。[发布记录](records/2026-10-28-performance-script.md) / [比较及用户决定](records/2026-10-29-aige-template-comparison.md)。

## Earlier update — 2026-10-29 / 近距离互动模板实际比较（仅诊断）

按用户要求用部署版模板v2生成“出门前整理衣领、检查是否睡醒”，与爱哥两参考的画面/字幕比较。120/120/60秒三次策划均在一次修复后仍不足时长，分别估82/87/39秒，应用均拒绝。最后39秒原稿未手改，仅离线做7段设计，使用预估时长的零PCM夹具；合计10业务/13上游，TTS/ASR/H3均0。主QA `I:/AI/asmr_director/qa/reference-templates/2026-10-29/aige-comparison/`，最终证据 `review-raw-candidate/summary.json` 与 `review-project.json`。

固定听者POV较接近参考，第3段确有边整理边说话；4句功能性台词缺少熟悉闲谈与个性。第4段放手/退后意图被前镜整理动作覆盖，5段跳到已完成状态；6段两拍后静等分块正确，但左肩声音仍pan0；1段声音另加未写的移重衣料。未听原片音轨、未生成真实音视频，不称听感或表演质量通过。本轮只记录诊断，没有产品改动/新部署/推送，前轮3001 build `rfG9d0aAGn_UKKsVC-xYL`事实保持。Audio Quality V1继续、其他SFX实验暂停，无新路线。[完整比较与证据](records/2026-10-29-aige-template-comparison.md)。

## Earlier update — 2026-10-28 / 表演脚本与画面声音设计（本地已部署，质量待验）

用户批准保留原操作顺序，在生成脚本内部自动分配说话、ASMR 操作、过渡和互动等待时间，输出可删改的台词/无台词段；采用人声后再“设计画面与声音”。本轮基线为已推送模板版 `87d3e49`，28 项范围外工作继续保留。新草稿携带段类型、用途、稳定源 ID、动作和声音意图；无台词描述不进 TTS，全无台词工程可直接设计及导出。交易/近距离互动模板 v2 有各自节奏和混合示例，旧快照与原 prompt 保持；传统声音为主创意可用，未另加传统模板。

长无台词段保持一个逻辑段，最多 600 秒，先设计每块≤5秒且总时长相等的连续 `parts`，导出展开为稳定任务 ID；第一块原参考，后续连续。界面逻辑段数与 ZIP 任务数分开，台词 WAV 仍按实际时长。主视频原版包含实际非台词声音，增强版新无台词 `replace`、台词 `overlay`，旧缺省仍 overlay；复用已有 ComfyUI/D/SOFA，无新增本机 FFmpeg/服务。只改处理/混音参数只重合片。源编辑失效、逐块编辑和校对可见性、模式保留及空块拒绝已有回归。

功能已于23:46HKT部署本地3001，build `rfG9d0aAGn_UKKsVC-xYL`，PID34800（parent40136，foreground session84893），活动源码 `.local/releases/performance-script/apps/web`，3040预览已停。主QA `I:/AI/asmr_director/qa/performance-script/2026-10-28/` 的final-verification/activation/service-verification记录最终事实。75功能文件隔离全量2266通过/5条件跳过（168文件通过/3跳过），72文件lint 0errors/1既有未用import警告，完整Webpack+TypeScript通过（WASM fallback）；先前全量/构建失败保留，不累计重叠定向结果。600秒/120块前镜指纹超64K已改固定摘要，回归覆盖后继可用及末块编辑失效，旧无parts格式不变。3001核对8资源、7参考、两日语WAV，75文件一致/28范围外未变；同build3040编译HTTP导出真实ZIP3,037,245字节，1逻辑18秒→4任务。启动入口 `I:/AI/asmr_director/service/2026-10-16/start-production.ps1`，回退依据在本QA start-production-before.ps1。该部署随后纳入2026-10-29用户要求的独立Git发布，提交/远端SHA以本QA publication.json为准。

真实文本API前三轮暴露预算、短描述及连续性问题，第三轮live-verified仍因60秒目标估89秒失败。拆出独立新生成prompt后，第四轮live-clean为6业务/7上游、四脚本估52/56/50/60秒，有真实过渡、ASMR和纯无台词；WAV实测6.25秒覆盖假99秒，18秒设计为4×4.5秒英文replace块。四轮累计14业务/20上游，deepseek-v4-pro；仍有概览六次敲击与四块各一次等语义不一致，不称导演质量全通过。没有实际TTS/ASR/H3或最终视听；Computer Use尝试已停止，没有浏览器交互验收。每块不足一帧尾部补齐仍可能累计。更新包 `artifacts/h3-asmr/ASMR-video-runner-performance-script-update-2026-10-28.zip` 已校验14文件，SHA `e5155c3023a2893925ffaaeef82dbdbb1498b9cdccef987a41abd1de64b12950`，见batch/update-package.json；保留旧工程、工作流、素材和outputs。恢复入口：[本轮记录](records/2026-10-28-performance-script.md)、[中文合同](specs/2026-10-28-performance-script.zh.md) / [English](specs/2026-10-28-performance-script.en.md)。Audio Quality V1继续，其他SFX实验暂停，不新增路线。

## Earlier update — 2026-10-28 / 近距离互动小剧场模板

上一版第一人称/逐镜 ASMR 已按用户要求独立记录、提交并推送：`816d90a22fc189ecbbd41d4ad65220954caa21f3`，55 文件（49 功能/6 文档），远端 SHA 已核验；28 范围外工作保持，回执在 `qa/storyboard/2026-10-28-pov-asmr/publication.json`。下述模板是该检查点后的独立工作，不应混淆两轮发布状态。

用户提供「爱哥」两视频，要求借用镜头/表演方法而非具体剧情。已依据全长抽帧、局部细帧和片内字幕提炼「近距离互动小剧场」(`intimate-interaction-theatre`)：固定 `listener_pov`，多数时刻听者机位稳定，角色靠近、歪头、眼神切换和前景手部动作产生变化；短句/玩笑、反应停顿与操作交替。未听辨完整音轨/ASR，不声称复制原声线或声像。新增六个可组合节拍、13段202字原创地图修补示例；独立默认主题/角色，未知模板中性起稿，旧交易模板的报价与商品展示约束已隔离。7 个应用文件改动，沿用模板快照、逐段导演说明、分镜及 ASMR 链路。

QA `I:/AI/asmr_director/qa/reference-templates/2026-10-28/aige/`：5文件122项及7文件lint通过；最后英文/接触约束修正后2文件61项与该文件lint通过（分组重叠，不相加），未重跑整站。真实 API 共8业务/8上游，均 `deepseek-v4-pro`，无结构重试：两主题策划各首轮/复测、语音/空镜分镜各首轮/复测。复测主题迁移、静态声位及无吹气建议成立，但仍有取放藏于起始状态等连续性缺陷，不能称导演质量全通过。最终分镜英文、固定主观视点，脸部反应→左掌压纸角，声音分别匹配轻环境/衣料与一次纸接触；无真实TTS/ASR/H3。3038预览验证选择锁定、13行示例及采用后模板锁定，用户3001工程未改。最终构建通过并已切换3001：build `dbmLqQB5hklhIMQwcnjkw`，源码 `.local/releases/interaction-theatre-template/apps/web`，启动PID24080；8静态资源、7参考目录及两日语WAV核对通过，7功能文件与发布副本一致、28范围外文件和两输入视频哈希保持，3038已停止。用户随后要求单独记录推送本模板，发布范围仅7应用文件及6配套文档；提交/远端SHA与28范围外文件、两输入保护结果见本QA `publication.json`，与此前816d90a分开记录。复用已验构建，本次不重启服务；恢复见[完整记录](records/2026-10-28-aige-performance-template.md)及QA部署回执。Audio Quality V1继续/其他SFX暂停，不新增路线。[中文合同](specs/2026-10-28-interaction-theatre-template.zh.md) / [English](specs/2026-10-28-interaction-theatre-template.en.md)。

## Earlier update — 2026-10-28 / 第一人称分镜与逐镜 ASMR 叠加

按用户新要求完成创意/工程「角色展示（原风格）」与「第一人称 · 跟随剧情」，模板固定风格；缺省旧数据和原 prompt 保持。第一人称相机属于听者，承接实际位置、眼高和朝向，随剧情走动/转头/落座；S1 可按剧情画外说话，不再因始终可见嘴部而锁回人像。每个新有声/无对白分镜同次 API 给独立 ASMR 触发音及起止声位/移动/增益，时长取实际导出 WAV 或空镜自身时长。编辑、保存、校对和撤回已贯通，旧工程未自动改写。

批跑器保留原视频，独立生成每镜同号 ASMR 候选，最终输出原版和 `preview-asmr` 叠加版；音效改动不重跑原视频，空间/增益改动只重合片。目标 ComfyUI 使用随包 `custom_nodes/asmr_director_audio`，复用已发布 D 引擎和 Viking SOFA；需按包内说明安装节点/缺失依赖，运行器本机无 FFmpeg/新服务。更新包 `I:/AI/asmr_director/artifacts/h3-asmr/ASMR-video-runner-storyboard-sound-update-2026-10-28.zip`，不是旧三文件更新方式，保留项目/工作流/素材/outputs。

主 QA `I:/AI/asmr_director/qa/storyboard/2026-10-28-pov-asmr/`：隔离全量 Vitest 2220 通过、1 旧 route fixture 缺新字段失败、4 条件跳过；仅补 fixture 后最终定向 16 通过，不称最终整站重跑。运行器最终 155 项 OK/1 跳过，40 文件 lint 与隔离完整构建通过，build `uzuId3uS9hiHNo1x0nteD`；另有真实 CPU D/解压 ZIP/干跑证据。真实 API 2业务/2上游验证门口→桌边→俯视书页及两镜 ASMR，未跑 H3/TTS/ASR，不能称最终视听或物理声位通过。已于 05:43 HKT 切换本地 3001，活动源码 `.local/releases/pov-asmr-overlay/apps/web`，上述 build，启动 PID25364；首页/8个JS/CSS、7参考目录及两条日语WAV通过，编译HTTP导出ZIP通过，49功能文件与发布副本一致、28范围外路径未变。恢复看[本轮记录](records/2026-10-28-pov-asmr-overlay.md)及主QA `activation.json`/`service-verification.json`。用户已要求单独记录并推送本轮；Git commit、推送及远端校验以主 QA `publication.json` 为准。Audio Quality V1 继续，其他 SFX 模型实验仍暂停，不新增路线。[中文合同](specs/2026-10-28-pov-asmr-overlay.zh.md) / [English](specs/2026-10-28-pov-asmr-overlay.en.md)。

## Earlier update — 2026-10-28 / 日语参考正式入库与发布交接

用户最终认为中文CFG2／20仍不像，暂停本轮相似度实验；明确要求两参考加入系统、标日语、加日语原文并保存较优参数，再记录推送交接。两条已入库并上线：雪之下`user-fe1e360f-9ef2-4451-9272-d666c31f4936`，完整25.10秒已测减6dB参考、seed43；由比滨`user-fdd0148d-b85c-432c-b36e-fd926ffe3cae`，02完整20.2188秒gain1、seed42。均language ja／with_reference_text／CFG2.5／10；正式音频与日语原文在`I:/AI/asmr_director/runtime/voice-references/<id>/`，字节／标点保持。旧5参考和default soft_zh不变。活动profile沿用既有D盘runtime配置路径，本次不迁移；新音频均在I盘项目根。

产品新增可选参考语言／参数预设，选中默认combined、更多设置显示固定Seed；日语原文保留标点。实际native双音频＋原文参数与CFG／步数／seed应用正确，其他参考保持原CFG2／10随机行为；明确long_text分组重抽换Seed，普通预设调用固定可复现。121后端＋69组件测试、10文件lint、13实验工具测试、隔离构建含TypeScript及实际服务HTTP核验通过。未新增TTS／ASR／浏览器工程操作。日语长文自动识别切分仍未扩展／实测，不能当完整多语言分析支持；中文仅音频虽发音正常但相似度未通过，带日文原文中文会跑偏，今后按用户目标语言区分使用。

服务3001 build `2p3tAp4OKdM1Lj_p3Z7_A`，隔离源码`.local/releases/japanese-reference-presets/apps/web`，canonical start脚本已指向它；启动时旧服务本就未运行。7参考目录／两新WAV／首页＋7JS1CSS实际核对通过。QA `I:/AI/asmr_director/qa/handoff/2026-10-28/japanese-references/`，看registration、backend/UI验证、build、activation、service-verification及最终publication.json。分支`codex/voxcpm2-product-generation`，实际commit／push状态以Git和publication回执为准。28范围外spatial等修改保留不混入；backend-test-temp清理被自动审批拒绝仅返回blocked by policy，保留不绕过。AudioQualityV1继续／SFX暂停／H3待办保持。[完整发布交接](records/2026-10-28-japanese-reference-presets-handoff.md)。

## Earlier update — 2026-10-28 / 仅参考音频中文CFG2／20对照

用户已听CFG2.5／10仅音频版，反馈中文正常、两角色音色仍不太像，要求参考音量／seed／同两句不变、仍不加原文，改CFG2／20。已完成4新GPU，严格只改cfg和timesteps；完整16k参考保持，雪25.10秒减6dB分支seed43、由比滨02完整20.22秒gain1 seed42。新时长雪rest3.52／Yui rest3.36／雪comfort5.76／Yui comfort4.80秒；4条zh ASR去标点均对应，音色改善待听。实际reference_only无prompt、20步8962图及源／模型身份独立验证通过；reference ID保留旧字样不代表真实CFG。

雪rest首次低于1.5GiB实时保护中止无WAV，按本会话既有授权只临时退出5个精确NVIDIA Overlay进程后，同配置take002成功；其余take001，无质量重抽，失败和resource-recovery证据保留。成功GPU最低提交余量1.709～2.127GiB，ASR2.204GiB；保护保持50ms／1.5GiB，模型退出、锁释放。初审仅历史graph对象／数组读取差异，核定旧20步同为8962后修正审计，初报告保留，不是运行参数错误。

新8卡对照页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/chinese-reference-only-cfg2-step20/index.html`，4组按角色／句子并排旧2.5／10和新2／20；旧4条raw／listen精确直接引用，新4约−23LUFS静态增益，原生保留，完整参考折叠。22链接／137旧资产／独立交付通过。QA followup-2026-10-27/chinese-reference-only-cfg2-step20，selection指定雪rest take002，读execution-summary／resource-recovery／generation-verification／generated-asr／package及两delivery验证。未改系统永久设置／生产profile、未开浏览器／部署提交。AudioQualityV1继续／SFX暂停／H3待办保持。[CFG2／20记录](records/2026-10-28-chinese-reference-only-cfg2-step20.md)。

## Earlier update — 2026-10-28 / 中文纠正为仅参考音频

**用户明确中文生成不加原文；上一批combined是agent误解，不是用户选择。后续中文默认reference_only，不能把日语实验的combined设置继续带入。** 已按同两句／完整16k参考／gain／seed／CFG2.5和10步重做4条，实际删除promptText且argv无prompt-wav／prompt-text、日志无prompt分支。雪25.10秒减6dB分支seed43，由比滨02完整20.22秒gain1 seed42保持。

4条均take001成功：雪rest3.68秒、Yui rest3.36秒、雪comfort5.76秒、Yui comfort5.28秒；全部zh ASR去标点后精确匹配目标，content_review_needed=false，不等于音色通过。GPU最低提交余量2.218～2.474GiB、ASR2.275GiB，无保护中止／重试／CPU TTS，锁已释放。真实no-prompt命令、参数、输入及模型身份独立审核通过；仅音频日志的参考patch157／127来自PCM及native公式核定，不是combined分支打印值。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/chinese-reference-only-cfg2p5-step10/index.html`，4卡按句对比、参考折叠、约−23LUFS静态试听／raw；14链接、128旧资产、固定增益及独立交付校验通过。QA followup-2026-10-27/chinese-reference-only-cfg2p5-step10，入口selection／execution-summary／generation-verification／generated-asr／package及两delivery验证；旧combined页保留错误方法历史。未退出应用／Overlay、打开浏览器、修改系统生产／部署提交。AudioQualityV1继续／SFX暂停／H3待办保持。[仅参考音频记录](records/2026-10-28-chinese-reference-only-cfg2p5-step10.md)。

## Earlier update — 2026-10-28 / 误用combined的中文批

下面combined批是agent误解；已按上方仅参考音频批纠正，不能作为用户认可中文方式。

用户暂不继续低声区诊断，要求雪之下和由比滨用新参数生成两句中文；已完成每角色同2句，共4条。沿用combined／日语原文／完整预转16k参考；雪25.10秒减6dB分支seed43，由比滨02完整20.22秒gain1 seed42，CFG2.5／10，其余保持。雪rest4.32秒、Yui rest3.68秒、雪comfort6.08秒、Yui comfort4.96秒；雪comfort take001低于1.5GiB实时保护被终止无WAV，同配置take002成功，初次失败证据保留，无质量重抽。其余take001；成功最低提交余量1.900～2.452GiB，zh ASR2.241GiB，锁释放，无残留Vox。

中文ASR仅雪rest与目标一致，其余3条明显偏离，content_review_needed=true；强制zh不能判定具体混语或音色，不记为跨语言问题已解决。真实参数／10步／雪157和Yui127双路patch／源及模型身份独立技术核验通过。交付 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/chinese-cfg2p5-step10/index.html`：4卡按句对比，完整参考折叠，约−23LUFS静态试听及raw下载；14链接／119旧资产及独立固定增益校验通过。QA followup-2026-10-27/chinese-cfg2p5-step10，恢复看selection.json（雪第二句take002）、execution-summary、generation-verification、generated-asr、package／delivery／independent-delivery-verification。未关应用／开浏览器、未改系统生产／部署提交。AudioQualityV1继续／SFX暂停／H3待办保持。[中文试听记录](records/2026-10-28-chinese-cfg2p5-step10.md)。

## Earlier update — 2026-10-28 / 由比滨低声区反馈

用户听完五句认为“还行吧，算是像了”，明确剩余问题是“声音往下落、低声说话时不够像”。基本声线认可，低声区还原未通过。只读频段／F0分析完成：44.1k→16k参考80–1000Hz功率差约0.00003dB；试听仅静态增益，无低切。生成无统一低频或低F0缺失，关心／安慰可靠帧音高中位数360／342Hz，参考417Hz；不同文案、可靠覆盖25–47%及气声弃权限制，不能否定低声区音色问题或定位根因。建议下一步同一句原对白对照，仍保持完整02参考／预转16k／gain1／seed42／CFG2.5／10；尚未生成该对照，未做EQ或整体降调。本轮无模型调用、音频修改／浏览器／系统／部署／提交变化。QA followup-2026-10-27/yui-low-register含low-band-analysis、low-band-source-transfer、pitch-analysis及7帧CSV，源哈希保持。[诊断记录](records/2026-10-28-yui-low-register.md)。AudioQualityV1继续／SFX暂停／H3待办保持。

## Earlier update — 2026-10-28 / 由比滨02参考五组新句

用户认为02“稍微更像了一点”，要求再生成几个句子；不记为相似度全面通过。已用同一完整02参考（20.22秒、预转16k、增益0dB）及原文，固定seed42／CFG2.5／10／combined，只换5个日文目标：打招呼／邀约／关心／害羞回应／安慰，未加情绪标签。5新GPU均成功、无削波，时长5.12／6.72／8.00／6.24／8.16秒，实际参数／两路127patch／动态texttokens／模型身份与全部资产核验通过。

初轮ASR中greeting漏识别「あ」「待ってたよ」；对同WAV仅关闭VAD复核后全文恢复，除标点与target完全同，独立补充核验通过，原音频／初轮ASR及初审content_review_needed标记都保留。其他4条仅标点或よければ／良ければ、ふう／風正字差异。恢复时须同时看greeting-content-check/verification.json，不能仅凭旧初审标记重新生成。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/yui-reference-02-sentences/index.html`：5条附日文／中文含义，旧8.64秒段落与参考折叠，约−23LUFS静态试听和原生下载；16链接／108旧资产保持。QA复用followup-2026-10-27/yui-reference-02-sentences，入口design／5guarded／preparation-verification／generation-verification／generated-asr／greeting-content-check复核／package及delivery验证；master只任务索引不可执行。5TTS最低提交余量2.191～2.448GiB，批ASR2.150、复核2.146，无保护中止，锁释放。未改生产或系统、未重开浏览器、无CPU TTS回退／重抽／提交推送。AudioQualityV1继续／SFX暂停／H3待办保持。[记录](records/2026-10-28-yui-reference-02-sentences.md)。

## Earlier update — 2026-10-28 / 由比滨新参考02，恢复提前16kHz

用户确认Yui直接44.1kHz也更差，两角色后续都恢复提前16kHz转换。新输入 `H:/comfyui/output/sd2素材/干音/由比滨25s-02.MP3` 实际完整20.2187755秒／891648帧44100stereo，模型输入完整323501帧16kmonoPCM16；未按25s裁补、两分支gain1.0，不叠旧+3／+6。新后半对白与旧版不同，已做fresh source ASR并仅加标点构建prompt（保留かもしんない），词句比对和独立prepare核验通过。

固定seed42／CFG2.5／10／combined／同一日文目标，1新GPU输出8.64秒／exit0／零削波，真实两路127patch及参数／CLI模型profile身份核对通过；generated ASR仅标点缺省与温かい／暖かい写法差异。新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/yui-reference-02/index.html` 与旧原参考9.28秒精确复用对照，约−23LUFS试听，保留新原品质预听／实际输入／新原文，另链接旧增益页；10链接、103旧资产保持。新旧参考内容、时长及本身电平有变化，不能称单音量变量实验；听感待用户。

QA复用followup-2026-10-27/yui-reference-02，入口preparation、source-asr、design、guarded清单、preparation-verification、prompt-verification、generation-verification及package／delivery验证。sourceASR／TTS／generatedASR最低提交余量2.128／2.357／2.116GiB，无保护中止，锁释放；无CPU TTS回退、系统生产设置／浏览器变化或提交推送。AudioQualityV1继续／SFX暂停／H3待办保持。[记录](records/2026-10-28-yui-reference-02.md)。

## Earlier update — 2026-10-28 / 由比滨三档44.1kHz直接输入对照

雪之下直接44.1kHz输入已收到用户“明显更差”反馈，不再记为未听／改善。用户要求由比滨做同样对照，并明确回复原音量／+3／+6三档都比较。已完成3新GPU，固定seed42／CFG2.5／10／combined／完整23.823673秒，参考各档增益与对应旧版一致；真实44.1k mono PCM16输入、内部16k编码。新原／+3／+6为8.64／9.44／9.44秒，复用旧9.28／9.44／9.44秒。原源与旧16k三档逐字节复现、固定参数和模型身份、两路149patch及实际10步均独立核验通过。3新ASR仅标点与温かい／暖かい同音字差异；零削波，主观听感待用户。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/yui-direct-44100/index.html`，三组6卡等响约−23LUFS，原生与实际参考保留；20链接／93旧资产SHA保持。QA复用followup-2026-10-27下yui-direct-44100（实际日期2026-10-28），入口preparation／design／preparation-verification／generation-verification／generated-asr／package与delivery验证。3TTS最低提交余量2.228／2.205／2.205GiB，ASR2.134GiB，无保护中止、锁释放。没有CPU TTS回退、系统／生产／浏览器变化或提交推送。AudioQualityV1继续／SFX暂停／H3待办保持。[记录](records/2026-10-28-yui-direct-44100.md)。

## Earlier update — 2026-10-28 / 雪之下44.1kHz直接输入对照

用户明确要求直接44.1kHz参考生成，与提前16kHz版对照，CFG2.5／10、参考增益、seed和其他参数不变。已完成1新GPU：同源完整25.10秒mono PCM16、seed43／combined，保留模型分支初始−1.070002dB再−6dB（未误用预听−1.6063dB分支）。新10.24秒／exit0／零削波，复用参数轮yukino-cfg2p5-step10旧10.56秒。真实日志验证两路44.1k输入、内部16k编码、157／157patch与10步4462节点；ASR仅温かい／暖かい同音写法差异。准备逐样本重建与生成独立核验均通过；这是内外重采样方法及量化顺序对照，不声称模型接受44.1k全带宽编码。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/yukino-direct-44100/index.html`，两条约−23LUFS静态增益试听，原生／实际输入保留，8链接、89旧资产SHA保持；听感待用户。QA复用followup-2026-10-27下yukino-direct-44100，实际执行日期2026-10-28；入口preparation／design／preparation-verification／generation-verification／generated-asr／package及delivery验证。生成／ASR最低提交余量2.573／2.135GiB，无保护中止，锁释放。未改生产或系统、未重开浏览器、无CPU TTS回退或提交推送。AudioQualityV1继续／SFX暂停／H3待办保持。[记录](records/2026-10-28-yukino-direct-44100.md)。

## Earlier update — 2026-10-27 / 由比滨参考增益与输入清晰度

2026-10-28反馈：由比滨提高参考音量仅小幅改善、语调更自然，仍不像；用户可能重做参考，未指定+3或+6获选。保留两档，不自动设最终增益或继续生成。16k澄清：官方加载时会自动转编码采样率和mono，当前native也有内部重采样；我们提前用FFmpeg转换后，native同采样率直通，并非官方只推荐16k而本可全带宽编码。本次仅核对代码与更新反馈，详见本轮记录追加。

用户已选反馈：雪CFG2.5／10及2／20明显更好，Yui2.5／10稍好仍不像；不要再把参数轮记为未听。按要求固定Yui完整23.82367秒、combined／seed42／CFG2.5／10，加3／6dB各新生成9.44秒，复用原电平9.28秒基准。两新GPU成功、ASR只温かい／暖かい同音差异；参考和结果零削波，原MP3与旧资产保持。+6dB参考RMS−19.451dBFS，接近雪减6参考−19.74；相似度仍待本轮听感，未改产品默认。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/input-clarity/index.html`：三档生成等响，折叠雪44.1 stereo／44.1 mono／16k mono全长等响诊断。15链接、77旧资产SHA与静态增益核验通过。诊断可逐样本复现实际输入，无重复衰减／多余EQ降噪／错误引用；mono损失仅0.009dB，0–7kHz基本不变，原参考活跃帧8k以上能量约4.90%被16k转换舍弃，7.5–8k为抗混叠过渡带。官方与native编码固定16k、输出48k：不能通过改文件采样率恢复高频，当前未解决这部分糊感，也未证明它是相似度不足全部原因。用户允许不能解决则说明，由用户手动处理后再试；没有伪称修复并新跑雪。

QA仍followup-2026-10-27下input-clarity，入口yui-gain-preparation／design、diagnosis、generation-verification、generated-asr、package／delivery-verification。两生成最低提交余量2.256／2.431GiB、ASR2.209GiB，沿用已授权低启动线与50ms／1.5GiB运行保护，无中止；共享锁释放。没有CPU TTS回退、系统改动、浏览器重开、应用部署或提交推送。AudioQualityV1继续／SFX暂停／H3待办保持。[本轮记录](records/2026-10-27-reference-gain-input-clarity.md)。

## Earlier update — 2026-10-27 / CFG 与10／20步对照

用户反馈：由比滨23秒质量上升但不像，雪重抽重音较好，参考减6dB噪感明显改善。按要求完成每人物CFG2／10基准、1.5／10、2.5／10、2／20四档：雪固定减6dB完整25.10秒参考+seed43（组合基准全新），Yui固定完整23.82367秒+seed42（9.60秒旧基准直接复用）。7新GPU全成功、无削波／保护中止；7新ASR内容对应，仅同音字和标点差异，重音／音质／相似度待用户选。雪低CFG输出12.96秒，其他大多9–11秒，ASR未见漏字重复。

新页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/parameter-sweep/index.html`，8档均约−23LUFS且保留原生；23链接、62旧资产SHA保持。QA仍followup-2026-10-27下parameter-sweep，入口design／manifest／generation-verification／ASR／package和delivery验证。运行器已接可选timesteps整数4–30默认10，并进入请求hash和真实CLI，--steps600保持；10runner+3guard测试、只读审阅通过。实际20步图已核实，无产品参数默认值变更、系统改动、部署或提交推送。[本轮记录](records/2026-10-27-cfg-timesteps-listening.md)。AudioQualityV1继续／SFX暂停／H3待办保持。

## Earlier update — 2026-10-27 / 新由比滨与雪之下参考调整

用户确认雪之下25秒更像，但重音异常，三档讲话尤其si/tsh有噪声感。按要求完整使用新 `H:/comfyui/output/sd2素材/干音/由比滨25s.MP3`（实际23.82367秒，未裁切），并做雪之下25.10秒只换seed43、参考−6dB、参考4kHz高架−3dB三版，后两seed42；均combined／同日文／CFG2／10步。4新GPU均成功，输出9.60／9.92／10.72／10.08秒，ASR内容对应，零削波／无保护中止。参考处理独立、不补偿／不叠加，生成试听只固定增益匹配，不能把ASR通过说成重音／音质改善。

新六条对照页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/reference-refinement/index.html`，保留旧雪25.1seed42与旧Yui12.64combined。QA在followup-2026-10-27/reference-refinement：preparation、variants、manifest、generation-verification、ASR、package/delivery验证。雪参考比旧Yui响约11dB且讲话高频占比更高，但等响后静段高频残余几乎相同，不能判定为持续底噪；具体根因未定位，听感待用户。seed43对照不能单独证明重音来源。新Yui与原输入保持、无CPU／系统设置／应用部署／提交推送。[本轮记录](records/2026-10-27-reference-refinement-listening.md)。AudioQualityV1继续／SFX暂停／H3待办保持。

## Earlier update — 2026-10-27 / 雪之下17.30／25.10秒长参考

用户已听日语四条：仅音频不像，加原文稍好但仍不算像；不要继续记为待初次反馈或验收通过。按要求把雪之下原开头6.85秒连续扩至17.30／25.10秒，原浮点前缀一致／静音结束、无拼接降噪，由比滨不动。源ASR恢复标点并统一共同前缀，保留ASR未人工核准边界。固定combined／seed42／CFG2／10步／同日文，新增两次GPU均成功，输出均10.08秒零削波；生成ASR对应内容、仅同音字和标点差异，相似度待用户听。

新对照页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/yukino-length/index.html`，旧6.85combined直接复用；QA在followup-2026-10-27/yukino-length。官方推荐5–30秒，产品导入上限30秒；native无30秒截断，但prefill≤1024、low-vram总序列4096且内存有约束，不能声称模型任意长。本机当前实测25.10秒可跑，极限未知。后续可选更代表声线的干净片段／准原文、固定参考后小参数对照、官方实现基线，再考虑LoRA或GPT-SoVITS对照，均未擅自启动。[最新记录与来源](records/2026-10-27-japanese-output-control.md)。沿用已授权低启动线及1.5GiB运行保护；无系统改动、应用部署或提交推送，AudioQualityV1／SFX／H3状态不变。

## Earlier update — 2026-10-27 / 日语四条对照与官方跨语言说明

用户否定第二轮中文：combined 发音不像中文也不像日语，reference-only 音色仍不像。按要求改生成同一段日文，两角色各两模式，共 4 条 GPU 成功，均 take001／seed42／CFG2、零削波；由比滨仍是完整 12.64325 秒干音。日语 ASR 四条均对应文案，仅标点和同音「温かい／暖かい」差异，相似度待用户听。新独立页 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/japanese/index.html`，原中文页与27项资产保持；静态增益试听约−23LUFS，原生 WAV 保留，未重开浏览器。

官方模型卡支持日语／中文、无语言标签；官方仓库 issue321 贡献者解释 Ultimate 会迁移原口音，跨语言若重视目标语言发音建议普通克隆。这不是本地严重乱码的完整根因结论；native 日志文本无乱码，tokenizer 与官方有实现差异，尚无逐token／官方PyTorch基线。用户授权临时退出 NVIDIA Overlay（随后已自动重启）及不等启动线：新增 `--allow-low-start` 仅本次启动检查改1.5GiB，默认5.75GiB及50ms／1.5GiB运行保护保持；四生成和ASR未触发保护，无CPU／系统设置修改。QA仍在 followup-2026-10-27，入口 `japanese-generation-verification.json`、`japanese-generated-asr.json`、`japanese-delivery-verification.json`。[完整结果与官方来源](records/2026-10-27-japanese-output-control.md)。AudioQualityV1继续、SFX暂停，H3待办保持，无提交推送。

## Earlier update — 2026-10-27 / 完整 MP3 的 GPU 对照已交付

系统恢复后已成功完成 4 条新中文：雪之下／由比滨各 reference-only 与真正 combined，同短句、seed42、CFG2。由比滨全部使用用户处理好的完整 12.64325 秒 MP3，绝不再裁短；雪之下仍用原 6.85 秒内容，修正满幅安全和原品质预览。4 条全部 48 kHz mono PCM16、零削波，无步数封顶；两条仅音频 ASR 逐字匹配，两条 combined 识别偏差较大，页面提示重点听中文发音，不能据此宣称相似度更好。原试听页已更新四条中文和 44.1 kHz stereo 参考，旧轮折叠保留「都不像」反馈。

先前无保护运行最低提交余量 5 MiB，用户报告卡死；恢复后必须用 `tools/voxcpm2-runtime/guard_reference_listening.py`，单条串行、50 ms 观测、低于 1.5 GiB 通过持有 handle 停本次进程。启动门槛按首次成功数据由 6 校准至 5.75 GiB，运行阈值不变；四成功最低余量约 2.22–2.28 GiB，guard 均未触发。ASR 同样保护，无 CPU TTS、系统分页设置修改或服务重启。7 运行器／3 保护测试通过；native 锁已释放，不保证所有瞬时资源突增都可拦住。

QA：`I:/AI/asmr_director/qa/reference-tests/japanese-crosslingual-2026-10-26/followup-2026-10-27/`；恢复入口 `round2-generation-verification.json`、`round2-package-receipt.json`、`round2-delivery-verification.json` 与 `generated-asr.json`。交付仍 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/index.html`，未重开用户浏览器；尚待用户主观试听。CLI/模型/profile、用户源、12旧音频资产保持。旧模式结论已纠正：7月混语 B 是 continuation-only，不是真正 combined。详细失败与成功过程见[本轮记录](records/2026-10-26-japanese-reference-chinese-listening.md)。Audio Quality V1继续、SFX暂停，H3待办保持；未提交推送。

## Earlier update — 2026-10-27 / 日语参考反馈与完整 MP3

用户已听首轮，明确雪之下与由比滨「都不像」；不再记为待初次反馈。旧雪之下参考播放器用 16 kHz mono 模型输入并减 11.88 dB，已准备原采样率 44.1 kHz stereo 预览与等响度对照；旧 PCM 与对应解码逐采样相同，无错位或相位抵消证据，不能把音色不似全部归因预览。由比滨替换为用户已处理的完整 `H:/comfyui/output/sd2素材/干音/由比滨.MP3`（12.64325 秒）；用户明确禁止再裁短，3.2–9.4 秒方案撤回，当前 comparison-manifest 使用完整参考和对应全段日语原文。

用户已保存关闭剪映、之后关闭浏览器，要求继续 GPU；CPU 实验取消，实际 CPU 调用 0。当前新增中文仍无成功，完整 MP3 与旧长度雪之下均在原生 cuBLAS 初始化失败，需看 `followup-2026-10-27/comparison-generation/` 的不可变 take/receipt，不能把准备好的参考当作生成成功。无模型独立 CUDA11.6 cuBLAS probe 成功；加载后压力仍待具体观测，C 盘约 1.1 GiB 空闲是线索。生产 profile/CLI/权重保持，不改系统分页文件、不关闭其他应用、不重启服务。

后续 take-002 已取得 112 个 50 ms 样本：全局提交余量最低 **5 MiB**、同点物理可用约 3.6 GiB、native private 峰值 5.715 GiB，7.042 秒 cuBLAS 失败且无 WAV；这是系统提交压力的强证据，未测 GPU 瞬时峰值。用户报告系统卡死，恢复后要求继续；恢复观测为 C 盘 8.6 GiB、可新增提交约 6.6 GiB。后续 GPU 必须使用主动内存保护，不得再次无保护重试。证据 `full-yui-gpu-take002-resources/summary.json` 与 `guarded-retry-after-freeze.json`；原生和两种锁已释放。

本轮模式证据纠正：7 月 27 日混语 B 实为 continuation-only（reference_path 为空），不是同时传 `-r` 与 prompt 的 combined。拟做 reference-only/真正 combined 对照；运行器已支持并正确停止 fatal CUDA，7 测试通过。QA 根仍首轮路径，下设 `followup-2026-10-27/`；完整状态见[记录追加](records/2026-10-26-japanese-reference-chinese-listening.md)。试听包 `round2/` 已准备高品质参考，首页发布与生成结果要查最新打包回执，禁止臆称新音频通过。Audio Quality V1 继续、SFX 暂停，原 H3 待办保留。

## Previous update — 2026-10-26 / 日语干音生成中文试听

按用户指定「160 雪之下、192 由比滨」完成首轮跨语言试听生成：原 MP4 就地只读，各取开头 6.85 秒／6.5 秒日语片段，以 reference-only、同一 seed 42 各生成一条短句和一条长段。4 次真实 VoxCPM2 全部 exit0，输出 48 kHz 单声道 PCM16，无削波或步数封顶；另做两段源音频开头 60 秒日语 ASR 和四条生成结果中文 ASR，日语文本没有传给 TTS。3 条去标点逐字匹配，由比滨长段的「调暗」识别为同音「条按」（字符相似度 97.65%），不据此认定实际误读。音色相似度、自然度及口音仍待用户试听。

参考永久保留于 `I:/AI/asmr_director/runtime/voice-references/japanese-characters/`；QA 根 `I:/AI/asmr_director/qa/reference-tests/japanese-crosslingual-2026-10-26/`，从 `verification.json` 和四份 `receipt.json` 恢复。两角色原音量约差 17 dB，试听包已保留 raw 并提供约 -23 LUFS 的静态增益 listen 版，交付目录 `I:/AI/asmr_director/artifacts/voice-listening/japanese-160-192/`；打包状态与具体验证见[本轮记录](records/2026-10-26-japanese-reference-chinese-listening.md)。可复用运行器 `tools/voxcpm2-runtime/run_reference_listening.py`，占用生产共享锁、串行执行、保留每条参数与 SHA 收据，锁已释放。原 MP4 与生产 profile 哈希保持，未注册新参考到 profile，未改应用／服务、未部署或提交推送。Audio Quality V1 进行中、其他 SFX 暂停，原目标机 H3 实跑待办保留。

## Previous update — 2026-10-26 / 参考模板版本发布交接

本次将参考模板、逐段分镜信息传递、重复开场和界面修复作为一版发布到 `codex/voxcpm2-product-generation`。当前状态以本节和[发布交接记录](records/2026-10-26-reference-template-handoff.md)为准；下面各阶段的「未提交推送」、旧 build 和旧进程号均为历史快照。提交及远端回执：`I:/AI/asmr_director/qa/reference-templates/2026-10-26/publication/publication.json`。

当前只有整理好的内置模板「禁令下的秘密交易」，尚未实现任意视频上传自动分析。原视频 `I:/temp/asmr参考样例/助眠禁止.mp4` 就地只读，抽帧等资料留在项目 QA。选择模板只改创作设定；「载入中文示例稿」载入本地预写十四段、不调用模型；「生成/重新生成策划稿」才调用选定模型。前端不恢复分析依据、防御性文案或开发提醒，模板内容全部默认折叠。

运行版本仍为 `S5qsm3ifzUnsbyExv-lh_`，源码 `.local/releases/reference-templates-ui/apps/web`，canonical 启动入口 `I:/AI/asmr_director/service/2026-10-16/start-production.ps1`。交接时发现 3001 无监听，使用该脚本恢复同一已验构建，页面、配置接口和 8 个静态资源重新核对；没有重建或新增模型调用。32 个功能文件与已验源码一致，28 个范围外文件保持并排除提交。下一会话先读本记录、固定路线和 Git 状态，不从脏主树覆盖服务。Audio Quality V1 仍进行中，其他 SFX 工作暂停，目标 ComfyUI 机器实际 H3 批跑与试听仍待完成。

## Previous update — 2026-10-26 / 模板界面与重复开场修复

用户禁止前端分析依据、防御性说明及开发提醒，规则已写入 `AGENT.md`。创作设定使用模板选择器，右侧模板卡、Prompt、场景分镜、节拍默认全收起；旧已选快照的描述显示当前目录说明，编辑的Prompt仍保留。右上「文案设置」fixed浮层遮住自身summary，已移除，必要角色/背景编辑归场景页，文案操作内联开关。背景显示fallback draft.scene，手改和背景生成同步两字段，统一4000字符及本地暂时清空。

重复首句「回来啦。我还没睡，就猜你快到了。」是 `PLANNER_SEMANTIC_GUIDANCE` 无条件注入的具体示例，不是用户没重新生成。删除它及模板固定台词示例，仅保留结构和动作状态指导。实际读取用户寒潮项目brief原样调用现配置DeepSeek一次，新首句「外面风声越来越大了。」；未自动替换保存稿件。声音工具栏可缩放单排，参考试听compactControls显示播放/进度/更多，静音收进更多，其他播放器不变。浏览器实测364px工具栏进度70px、566.33px工具栏进度123.64px，均无横溢出；模板11个details初始0open，分析依据无渲染、文案操作能开关。

3001已更新 build `S5qsm3ifzUnsbyExv-lh_`，源码 `.local/releases/reference-templates-ui/apps/web`，`.next`→`I:/AI/asmr_director/cache/build-cache/reference-templates-ui`，canonical入口仍为 `I:/AI/asmr_director/service/2026-10-16/start-production.ps1`。32功能文件和28范围外SHA核对，8服务静态资产字节匹配；相关测试/lint/类型/build通过。证据 `I:/AI/asmr_director/qa/reference-templates/2026-10-26/ui-fixes`，[记录及测试分组](records/2026-10-26-template-ui-and-opening-fixes.md)。1真实策划、0TTS/H3，未提交推送。Audio Quality V1 与H3目标机实跑待办不变。

## Previous update — 2026-10-26 / 参考视频创作模板

创作页新增「参考模板」，首个「禁令下的秘密交易」从用户 `助眠禁止.mp4` 的抽帧和字幕整理，含可编辑 Prompt、场景、8节拍连续性说明与14段原创中文示例。原片是香水禁令秘密推销；ASR加载失败，无完整听辨结论。快照和逐段导演说明进入工程、JSON、双语音工作区、分镜及整批校对；当前主题和场景优先于模板中的旧道具与场景，导演说明按可靠台词匹配。逐unit起始/动作/结束与开镜状态修正经过真实模型核对。

最终348相关测试、类型、23文件lint、独立build及实际浏览器通过；3001 build `cAt7jG6FLdE1t-hB9jhGF`，发布源码 `D:/CodexWorkplace/asmr_director/.local/releases/reference-templates/apps/web`，`.next` 指向 `I:/AI/asmr_director/cache/build-cache/reference-templates`。canonical仍为 `I:/AI/asmr_director/service/2026-10-16/start-production.ps1`。28范围外文件SHA保持，不从脏主树直接替换服务。证据在 `I:/AI/asmr_director/qa/reference-templates/2026-10-26`，[完整记录](records/2026-10-26-reference-creative-templates.md)。真实策划2业务请求/分镜8请求（分镜用合成时长夹具），0TTS/0H3；用户旧稿没有被模板覆盖。未提交推送、未跑整站或真实视频。Audio Quality V1继续，原H3目标机实跑待办仍在。

## Previous update — 2026-10-26 / H3 与目录整理发布交接

2026-10-26 发布交接：H3 原生 ASMR 12 类触发音、自定义时长和目录整理作为本次版本提交到 `codex/voxcpm2-product-generation`；具体 commit/远端状态查 Git 与 `I:/AI/asmr_director/qa/handoff/2026-10-26/publication.json`。下一步是目标 ComfyUI 机器实际批跑并试听，真实 H3 调用仍为 0。唯一外置根 `I:/AI/asmr_director`；当前包、服务入口、验证边界及 27 个有意保留的旧工作区路径见[本次交接](records/2026-10-26-h3-storage-handoff.md)。不要全量暂存遗留 spatial-studio/Qwen 工作，也不要从脏主工作区替换常驻服务。

## Previous update — 2026-10-26 / 项目目录整理

2026-10-26 按用户要求完成项目存储收敛：85 个 I:/AI 平级项目目录及本轮 I:/temp 的 6 项 H3 产物归入唯一数据根 `I:/AI/asmr_director`，旧散根为 0；清理 25 个纯 webpack 缓存和 1 个已验证重复展开包，释放约 3.30 GiB。模型、用户输入和音频保留。目录规则同步全局 AGENTS 与项目 STORAGE/AGENT/管理文档；测试输出默认值、运行配置、26 个 junction 和 H3 包路径同步。136 项 Python、19 项 Vitest 和 17 项服务 HTTP/内容哈希核验通过。当前 H3 包为 `I:/AI/asmr_director/artifacts/h3-asmr/H3-ASMR-12-custom-duration.zip`。这是 Audio Quality V1 内的工程维护，路线不变。[完整记录](records/2026-10-26-project-storage-cleanup.md)；[目录规则](STORAGE.md)。历史段落中的旧绝对路径通过数据根 `storage-map.json` 查新位置，不可再作为输出路径。

## Current update — 2026-10-25 / 原生 ASMR 自定义时长

用户补充时长可自定义，现交付 `I:/temp/H3-ASMR-12-custom-duration.zip` 与展开目录（原包保留）。窗口「每条时长」/CLI `--duration-seconds` 支持小数，留空逐镜读项目、默认5秒，覆盖仅内存；12提示词改为可持续慢动作与相对收尾，用户自改prompt不被改写。builder全局参数>单类duration>包默认，生成API及manual时长同步，source字节与原元数据保留。按原round后17n+5对齐，5/8/10.5秒=124/192/260帧，日志显示实际时长；旧参考包不接受覆盖。114运行器/22转换测试、真实hidden Tk、1网页ZIP接入、72payload及48mock提交/切回原时长复用通过。证据 `I:/temp/H3-ASMR-12-duration-qa/`；真实H3调用0、没有音质结论，未部署/提交推送。[追加记录](records/2026-10-25-native-h3-asmr-batch.md#同日追加--自定义每条时长)。

## Previous update — 2026-10-25 / H3 原生 ASMR 触发音试跑

用户要先测 H3 原生 ASMR，并选择 12 类；明确原工作流 prompt 不作参考。交付 `I:/temp/H3-ASMR-12.zip` 和展开目录，双击 run.bat、角色图留空、每类候选 N 可调。原 `I:/temp/文生视频.json` 模型/参数保持，提示词全新按官方 T2VA 三字段写；124 帧/24fps≈5.167秒原生画面音轨直接保存。runner.py 新 text-to-video 显式模式复用候选/恢复/停止、无素材上传和CLF依赖，旧参考包指纹与逻辑保持。prepare_asmr_batch.py 离线打包/保留原JSON备份，修复派生manual的4处旧slot。108运行器+13转换测试、1网页真实ZIP接入及24payload/24mock恢复通过；真实H3调用0、待用户试听，不将mock当视频。证据 `I:/temp/H3-ASMR-12-qa/`，未部署/提交推送；Audio Quality V1内实验，其他SFX工作继续暂停。[记录](records/2026-10-25-native-h3-asmr-batch.md)。

## Previous update — 2026-10-25 / 发布交接

2026-10-25发布交接：本会话累计音频显式后处理、分镜全稿上下文/整批校对/重新生成与诊断、语义台词保留、操作结果窗口及空镜/检查器界面修复整理为同一开发分支版本。最终完整回归2160通过/0失败/3条件跳过（163文件）、实际后处理Python19通过、类型/完整src lint退出0（1已有未使用导入警告）；首次完整测试1处首次POST等待失败、隔离17通过及完整复测证据保留，不称根因已修。应用树f8e4329a与运行构建X5v7do9VMxFCgxLxrIEdt一致，复用已验构建、3001不重启，7JS/1CSS及425生产metadata核对通过。27另会话路径排除并保持，无用户工程存储或新增模型调用。AudioQualityV1继续进行/SFX暂停；发布状态以Git HEAD/远端和QA publication.json为准。[发布交接](records/2026-10-25-storyboard-audio-finishing-release.md)。

- 分支：`codex/voxcpm2-product-generation`；发布清单/证据在 `D:/CodexWorkplace/asmr_director_qa/release-2026-10-25`。当前提交和推送状态查Git及publication.json，不沿用下面各次历史“未提交”结论。
- 当前3001源码：`D:/CodexWorkplace/asmr_director_release_verify/2026-10-25-inspector-selection/apps/web`，dist `.next-inspector-selection`；规范启动 `I:/AI/asmr-director-service/2026-10-16/start-production.ps1`。本轮实时监听PID40512，未来须重新查询。主工作区保留另会话修改，不直接全量构建替换常驻服务。
- 当前流程：原音试听/采用→分镜→显式生成后处理→导出；仅完整有效整批成品供后续使用，半批不混用。短句是语义/语气单元，可含句号。
- 用户规则：不恢复句号强拆/长段提醒、文字认证拦切分、维护型重新切分、运行器本地FFmpeg依赖、工程估时编排视频或强制固定参考图/音库。
- 音频边界：段后等待不进单段WAV或视频包；空镜本机试听静音占位、视频H3生成环境音；合片有等长静音底，缺音轨自动静音fallback未实现。
- 待用户验证：真实素材后处理听感、雪夜全24镜动作质量、另一主机H3与完整合片。旧短句/旧水杯描述不迁移，寒潮前的归家旧第4镜未读取或自动改写。本轮未做这些真实模型/用户工程验收。

## Previous update — 2026-10-25 / 选段检查器与末段菜单修复

2026-10-25 21:04HKT更新3001 buildX5v7do9VMxFCgxLxrIEdt/PID40512：普通选台词打开声音、选空镜打开分镜，显式分镜入口保持；整段正文回声音保留内部短句。末段更多菜单加自动左距保持靠右。38相关测试、类型/四文件lint/串行build通过；350/560左栏四张实际组件+生产CSS截图测得菜单右边差0px，编译HTTP及生产7JS SHA通过，425生产文件metadata/27范围外工作/HEAD/空索引保持。并只读说明段后等待不进单段WAV或视频包、空镜视频使用H3环境音；没有改变这些音频规则。0真实模型/浏览器工程存储/提交推送，未重跑整站。AudioQualityV1继续进行/SFX暂停。[记录](records/2026-10-25-inspector-selection-and-audio-semantics.md)。 Source D:/CodexWorkplace/asmr_director_release_verify/2026-10-25-inspector-selection/apps/web, dist .next-inspector-selection; evidence D:/CodexWorkplace/asmr_director_qa/inspector-selection-2026-10-25; appTreef8e4329afe373f978471198fcf23c198ba6d3968. Isolated visual checks cover static menu layout; mock integration covers inspector behavior. Previous identities below are historical.

## Previous update — 2026-10-23 / 无对白卡片视觉区分已部署

2026-10-23 16:17HKT更新3001 buildfpr53mPMdamym3uwQBPhs/PID22456：无对白镜头在短句/整段工作区统一淡紫渐变、左侧强调线、Film图标、常驻类型与时长，选中边框加强、详情写画面与环境声；仅两组件展示，无API/工程/批跑器变化。32原有相关测试、类型/两文件lint/串行build、隔离560/350左栏八张实际组件+生产CSS截图及编译HTTP通过；生产7JS SHA、356文件metadata/27范围外工作/HEAD/空索引保持。0真实模型/浏览器工程存储/提交推送，未重跑整站。AudioQualityV1继续进行/SFX暂停。[记录](records/2026-10-23-silent-shot-card-style.md)。 Source D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-silent-card-style/apps/web, dist .next-silent-card-style; evidence D:/CodexWorkplace/asmr_director_qa/silent-card-style-2026-10-23; appTree795b19a9560124a84a646b028df96db09633d0ad. Visual QA used isolated synthetic fixtures, not the user project. Previous identities below are historical.

## Previous update — 2026-10-23 / 无对白默认动作已修正

15:25HKT更新3001 buildCzaj77uIbBZiiD2gleTT2/PID28524：修正新增无对白镜头硬编码水杯/桌边动作；改中性待设计说明，分镜API再按完整剧情与上下文落实画面/底噪，用户具体意图保留，不新增插入API。只影响之后新增，旧描述/用户当前第4镜未自动修改或浏览器核对。153相关测试、类型/5文件lint/串行build、编译JS/CSS及生产7JS SHA通过，356生产文件/27范围外工作/HEAD/空索引保持。0真实模型/浏览器写入/提交推送，未重跑整站或真实视频质量认证。AudioQualityV1继续进行/SFX暂停。[记录](records/2026-10-23-silent-insertion-default.md)。 Source D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-silent-insertion/apps/web, dist .next-silent-insertion; evidence D:\CodexWorkplace\asmr_director_qa\silent-insertion-2026-10-23; appTreeb112fbf7d1b273835d2aec527ea2719f01b24eb3. Previous identities below are historical.

## Previous update — 2026-10-23 / 短句语义单元已纠正

14:22HKT更新3001 buildCAoGgXLFVz5Z6allgGTBY/PID36452：纠正短句为语义/语气台词单元，可含多个句号。API原提示正确但采用/失焦/整段编辑曾按句号重切，现撤下提醒和自动重切，compact/flat模型合法unit也不被保底规则覆盖。单unit编辑保留、跨unit仅合并影响范围，paragraph按完整units打包容量、两bank资产及撤回保护保留；旧项目不自动迁移。210相关测试、类型/13文件lint/串行build、两次编译HTTP模拟回放和生产7JS SHA通过；356素材/27范围外工作/HEAD/空索引保持。0真实模型/浏览器工程写入/提交推送，未重跑整站或真实视觉。AudioQualityV1继续进行/SFX暂停。[记录](records/2026-10-23-semantic-speech-units.md)。 Source D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-semantic-units/apps/web, dist .next-semantic-units; evidence D:\CodexWorkplace\asmr_director_qa\semantic-units-2026-10-23; appTreeeff4499f6b95345b91f67c8bd9f50bc01cef2e46. [中文](specs/2026-10-23-semantic-speech-units.zh.md) / [English](specs/2026-10-23-semantic-speech-units.en.md). Older identities below are historical.

## Previous update — 2026-10-23 / 左侧操作结果窗口已部署

07:01HKT更新3001 buildf-R8bSLnL1Vxldyh1_V7-/PID41536：左侧批量/校对/后处理结果收成单行摘要，查看结果打开原生模态，完整错误/应用撤回/试听下载保留；进度取消原位，关闭只清试听资源、切工程/工作区关闭。多句提示改准确，无字数阈值且不阻止生成，拆文案需重生成涉及音频，算法不改。115相关测试、类型/10文件lint/串行build、编译JS/CSS及生产7JS SHA通过，356素材、27范围外工作、HEAD/空索引保持。0真实模型/浏览器工程写入/提交推送；CUA仍os3，无真实视觉验收，未重跑整站。AudioQualityV1继续进行/SFX暂停。[记录](records/2026-10-23-compact-operation-results.md)。 Source D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-operation-results/apps/web, dist .next-operation-results; evidence D:\CodexWorkplace\asmr_director_qa\operation-results-2026-10-23; appTreef3a41f00d40db92f443cf32ed2b7516458fb61ed fixed across final docs refresh. [中文](specs/2026-10-23-operation-results-and-sentence-hint.zh.md) / [English](specs/2026-10-23-operation-results-and-sentence-hint.en.md). Older runtime identities below are historical.

## Previous update — 2026-10-23 / 分镜长度上限对齐已部署

At06:37HKT deployed3001 build **Ju3OhO7xM_P4a6GlQrMGQ**, listener37868(replaces19776), source `D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-storyboard-bounds/apps/web`, dist`.next-storyboard-bounds`; canonical startup synced, original backed up in QA. Generation/review reuse persisted visual800/action600/camera400;320/180/120 are only prompt writing targets. No truncation/rewrite/repair/retry; strict metadata/nonempty/provenance/cancellation/oneAPI preserved. New logs confirm two direct rejects visual337 and action198; voice022 is script21. Old package modes imply another8 blocked(2+8=10), not observed eight browser errors.149related tests including earlier84, fulltype/four-filelint/serial2048MiBbuild passed; exact two replies replayed through generation+review and compiledHTTP200, actual801/800 and forgedmetadata502.0realAPI/TTS/ASR/H3/user batch/browser writes/commit/push.7productionJS SHA and332file metadata unchanged;27unrelated paths excluded/preserved; appTreef060cb627cb9cefdc58b0a9ff7aa63e2b8fac113 fixed after docs refresh. Evidence `D:/CodexWorkplace/asmr_director_qa/storyboard-bounds-2026-10-23`. AudioQualityV1 in progress/SFX paused. [Record](records/2026-10-23-storyboard-direction-length-bounds.md). Previous service identities below are historical.

## Previous update — 2026-10-23 / 分镜失败诊断已部署

At06:21HKT deployed3001 build **NnCZxeHZv8PB7LiaPVmuz**, listener19776(replaces40900), source `D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-storyboard-structure/apps/web`, dist`.next-storyboard-structure`. Schema failures now explain missing/empty/type/length/extra fields and log bounded redacted model JSON with clip/model IDs; batch notice lists every storyboard failure with script number, short dialogue and its own cause. Generation rules, limits, one API call, targets/current and audio error behavior stay as before. User only asked why their22/2failed; historical raw/issues/second failure were not saved and cannot be recovered, do not assert length was the cause. A continuous prerequisite failure may follow a schema failure; review skipped before API because not all shots were current. Tests39backend+35UI+32adjacent, fulltype/scopedlint/build/compiledHTTP mock181/180 diagnosis and7productionJS passed,332production metadata intact.0real API/TTS/ASR/H3/user batch replay/browser writes/commit/push. Initial QA path preflight corrected before counting validation; two cache-delete attempts were blocked, so only this build's145317304-byte webpack cache was reversibly moved to source-root/build-cache-webpack onD (six sizes verified), leavingI≈142MiB. Evidence `I:/AI/asmr-director-storyboard-structure/2026-10-23`; parent AudioQualityV1 in progress/SFX paused. [Record](records/2026-10-23-storyboard-failure-diagnostics.md). Older runtime identities below are historical.

## Current update — 2026-10-23 / 已有分镜重生成确认已部署

At06:02HKT deployed3001 build **9qjXKJbCCq-mG1N_P1U2E**, listener40900(replaces40976). With no missing shots, primary「重新生成分镜」runs the existing all-shot queue after confirmation; missing shots still use fill-only. Primary/more-menu batch and existing single-shot regeneration confirm before requests; decline preserves everything, successes replace individually, failures retain old directions. Initial generation does not prompt. Four test suites97/0/0 plus two adjacent suites46/0/0, fulltype/scoped7-file ESLint/build/compiled preview and production7JS SHA passed; full-src ESLint initially exited natively(-1073740791,no diagnostic), so do not claim full-src lint/full-suite rerun. Production332file metadata preserved; no real model calls/browser project writes/commit/push. Canonical startup now uses `D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-storyboard-regeneration/apps/web`, dist`.next-storyboard-regeneration`. Evidence `I:/AI/asmr-director-storyboard-regeneration/2026-10-23`; parent AudioQualityV1 in progress/SFX paused. [Record](records/2026-10-23-storyboard-regeneration-confirmation.md). Previous service identities below are historical.

## Current update — 2026-10-23 / 全稿分镜上下文与整批校对已部署

Function complete, deployed to3001 at05:41HKT, build **1ETviLRkyWf4Eoh_QTcpY**, listener40976(replaces18348); no commit/push. Per-shot generation now receives ordered full-script context and distinguishes actual actions from invitations, history and future plans; continuity preserves states without freezing all framing/location. Context guards discard in-flight responses after related narrative changes without retroactively invalidating saved shots. After a complete storyboard batch, one API review may automatically revise only successful newly saved shots whose exact JSON remains unedited. Existing projects use More→整批校对, preview minimal differences, then explicitly 应用修订. Atomic persistence, inverse-patch undo preserving later audio/DSP, current downstream reference rebinding, cancellation and stale-response protection are implemented; review failure/skip does not block post-processing/export. Pending proposals/undo stay in page memory, no persisted manual-edit flag. Existing user storyboards are not automatically rewritten.

Real calls8 =3single-shot generations(03/07/18)+5batch reviews, model deepseek-v4-pro,0TTS/ASR/H3;24original WAV hashes unchanged. Review attempts:1)0patch/18notes with wrong numbering;2)schema502/raw not saved;3)8no-ops+1wrong binding;4)8substantive proposals+12missing-after placeholders caused502, plus cup contradiction009/redundant seating011. These were not accepted. Final5th review gives only1reasonable patch006, towel handed to listener then hands empty, correct3.585s; independently inspected text/invariants, not proof all24shots or H3 execution are correct. Attempts1–4 stay real/attempt1..4; final real/*.json. Internal model now uses explicit shotNumber mapping and sparse after merged server-side; no-ops ignored, actual invalid/unauthorized changes atomically rejected. Public UI contract is unchanged.

Selected tree d934d00d passed2083/0/3 across162files, including ZIP→runner dry-run; skips actual spatialDSP,real paragraphASR,symlink. After only service/test internal-contract changes, final tree16e6cbb6 passed251/0/0 across16files, fulltype/fullsrcESLint0 and independent2048MiB-heap serial Next build0. Counts overlap; never add to2334 or claim final-contract whole-suite rerun. UI58 and domain/prompt receipts are earlier overlapping stages. Compiled-build isolated HTTP replay used4mock API responses/0new models;8scenarios passed200/400/502/405/no-store,24shots current after patch/metadata and24originalPCM intact/protected metadata injection rejected/empty targets0API. Production HTTP200/API config/three POST-only405 and7servedJS byte/SHA match passed;332production files size+mtime,638blobs,27unrelated working SHA,HEAD03cd396 and empty index preserved. No browser project storage operations. CUA not retried this round(previous kernel-assets failure); no real browser visual,remoteH3 or exhaustive24shot-quality certification. Canonical start I:/AI/asmr-director-service/2026-10-16/start-production.ps1 now uses D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-storyboard-review/apps/web +.next-storyboard-review. appTree37f9b99024a3e8d0b568e6c1317d7360517f0d87 remains fixed when final docs snapshot refreshes. Evidence I:/AI/asmr-director-storyboard-review/2026-10-23. AudioQualityV1 in progress/SFX paused, no new route. [Record and limits](records/2026-10-23-storyboard-context-and-review.md), [中文](specs/2026-10-23-storyboard-context-and-review.zh.md) / [English](specs/2026-10-23-storyboard-context-and-review.en.md). Previous deployment below is historical.

## Current update — 2026-10-23 / 分镜后的显式音频后处理已部署

Implemented and deployed to3001 at04:25HKT, build **Z0pV5XluzH0XapvZhehW9**, listener18348. Refresh, listen/adopt originals and complete storyboards, then use「生成分镜」右侧「生成后处理」for one configured DeepSeek batch plan and serial explicit CPU D rendering in the active workspace. Candidate/full/adopted-original playback reads raw files. Inherit endpoints; silent-shot completed movement can reset the next speech position without fabricated audio. Preserve original assets and independent receipts in both banks; retries/manual edits/cancellation retain completed work. Playback/export invokes no implicit DSP; complete processed sets feed video/mix, otherwise originals remain. Mix delivery identity invalidates old implicit/raw mixes when appropriate; explicitly remix when「需重混」appears. Batch lookup reduced100×300-character mixFP median145.75→2.378ms(no-plan137.34→.147ms), a function benchmark only.

Verification has two levels: pre-performance full selected tree2018passed/0failed/3conditional skips across156files; final optimized tree207targeted passed/0failed/0skipped across20files,19Python, fulltype/lint and separate2048MiB-heap build passed. Counts overlap; the final optimized whole-suite run did not complete because parallel full tests/build hit host memory limits. Logs retained. Verified1real DeepSeek call/7total CPU renders on synthetic sources, plus final-build23HTTP/7.3s exact PCM/ZIP checks using cache/disabled external API,0real TTS/ASR.7served JS byte/SHA matches,332production-file size/mtime and27unrelated working SHA/HEAD03cd396/empty index unchanged; no production generation/browser storage/commit/push. CUA initialization failed(os3); real browser visuals, user-material listening and remote H3/full concat remain unverified. Canonical start uses `D:/CodexWorkplace/asmr_director_release_verify/2026-10-23-explicit-postprocessing/apps/web`, dist`.next-explicit-postprocessing` linked to main evidence root/build; old startup backup `start-production.before.ps1`. Evidence I:/AI/asmr-director-explicit-postprocessing/2026-10-23 (final summary verification.json written after docs freeze), appTree5c0b85a7b068cd3e68e612aa4d9067e9033e4ce9. AudioQualityV1 in progress/SFX paused, no new route. [Record and limits](records/2026-10-23-explicit-audio-post-processing.md), [中文](specs/2026-10-23-post-storyboard-audio-processing.zh.md) / [English](specs/2026-10-23-post-storyboard-audio-processing.en.md).

## Current release — 2026-10-22 / 音频工作台与原生视频批跑

Released this session's audio player/readiness/segmentation/forced-cut/enumeration/native-runner work: **385267c2d7e6101b4feb8b216fc32790d369a617** pushed to `codex/voxcpm2-product-generation`. Default `codex/director-action-presets` separately received README-only **42359fd04377aa58364752f7b13bd751ee2aa91b**, same README blob linking the latest development branch; no code merge/default-branch change. Public status and updated About verified. Selected84files/600blobs passed Vitest1941/0/3 across147files, Python309/0/0, fulltype/lint/build and real ZIP integration. Skips:actual spatial adapter,Windows symlink protection,real paragraph ASR; not verified. Excluded26spatial/render/Qwen changes preserved. No3001 restart(PID27408) or new models;1missing original/remote H3/full native concat remain unverified. This record+3entries follow as a docs-only commit; final HEAD:Git and `I:/AI/asmr-director-release/2026-10-22/release-verification.json`. AudioQualityV1 in progress/SFX paused. [Release record](records/2026-10-22-audio-workbench-and-native-video-release.md).

## Current update — 2026-10-21 / 无本地FFmpeg视频批跑完成分发

Runner saves remote SaveVideo bytes directly; local Python stdlib/Tk only. Runtime graph adds existing CLF tail/PNG and frame limits; new ambient clips explicitly trim audio+images≤5s, speech keeps source24 audio. Template/raw fingerprint/RUNNER1/STATE2 compatible; old outputs preserved, missing tails independently reconciled without H3, offline video recovery needs no optional PNG download. Optional native concat pads audio to measured frame_count/24; missing optional nodes affects preview only. GUI copying/N/wait/resume retained. Final Python97/0/0 includes hidden Tk18(stub clipboard), web31/5files/type/lint/diff pass; actual CPU media124→120/5s/correct tail/sample-aligned padding verified. Final export subset1 is not added; actual ZIP four files match source, N1/N2 dry-run9payload. UpdateZIP `I:/AI/asmr-director-native-video/2026-10-21/ASMR视频批跑器-无FFmpeg更新.zip`(32127bytes) contains only runner.py/run.bat/README; preserve project/workflow/materials/outputs. Runner54cfb07…17cd/README47e2…d58ee/workflow2224488…f2f6; exports dynamically read runnerRoot, no3001 rebuild/restart(PID27408).342unrelated web sources/HEAD/index unchanged; no production candidate/browser writes or commit/push. User remote H3/full concat/visual interaction untested; AudioQualityV1 in progress/SFX paused. [Record](records/2026-10-21-native-comfy-video-runner.md), [usage](../tools/comfy-batch/README.zh.md).

Latest [停止 button update](records/2026-10-21-native-comfy-video-runner.md#追加停止按钮) is verified:21targeted tests plus2real hidden Tk stop/continue cycles with stub runner, persistent row3 controls and stopping-state precedence; latest3file ZIP is32280bytes under I:/AI/asmr-director-runner-stop/2026-10-21. No new full97/31 run, remote task or service restart; earlier native-video ZIP remains historical, new exports read latest files.

## Current fix — 2026-10-21 16:01 HKT / 顿号列举语义边界

Snow Night sentence14“吃的也囤了不少，米面、腌菜、冻肉，还有你爱吃的果酱。”was split after 腌菜、because planner-semantic counted5clauses and grouped3+2. Only remove、from that planner boundary regex and add its real-case regression; speech-sentences/TTS already keep one sentence/group. Saved units/audio/IDs are not merged; users can choose 本段更多操作→合并下一段 on the first old unit, then regenerate. TTS/audio splitting/CTC unchanged, exploratory voice-longtext-plan edits exactly restored. Red2expected failures →169targeted passed/0failed/0skipped across10files, fulltype/relevant lint/build0; no whole-site rerun.3001 deployed16:01HKT, build **EfV1V3LY3zzKsvsgiOS4N**, dist`.next-enumeration-production`, listener27408/launcher28780(snapshot),3HTTP200/8JS byte-match/new planner served/forced UI retained. Canonical start updated, previous root/start-before-enumeration.ps1; refresh3001 for new rules.345frozen source SHA and deployment snapshot150candidates/manifest9893ADB5…46DACC/profile37E9404A…17DC preserved; user generation changed the earlier inventory, so do not reuse morning138. Evidence I:/AI/asmr-director-enumeration-split/2026-10-21/final-verification.json. AudioQualityV1 in progress/SFX paused,0models/browser storage operations/old merges/commit/push; runtime identities below are historical. [Record](records/2026-10-21-enumeration-sentence-boundary.md).

## Current runtime — 2026-10-21 04:38 HKT / 用户试听后的强制切分

The user explicitly authorizes automatic segmentation failure → listen to the full original → force split if satisfactory. This independent CTC location path is implemented, verified on all29 runnable historical records and deployed;1 additional historical record lacks its original WAV and remains untested. [中文](specs/2026-10-21-forced-audio-segmentation.zh.md) / [English](specs/2026-10-21-forced-audio-segmentation.en.md), [record](records/2026-10-21-forced-audio-segmentation.md). AudioQualityV1 remains in progress/SFX paused; no new top-level route.

New force-align-voice.py uses the fixed local Chinese Wav2Vec2 checkpoint, CUDA fp16 emissions and CPU NumPy CTC. Paragraph full-text alignment; Short all-T prefix alignment requires target plus first following character. Every frame must follow ordered known-text/wildcard/blank states, ending at any sufficiently completed text prefix without forcing unread tail text. The initial free acoustic sink has been removed after real target compression. OOV retains original characters as max-nonblank wildcard timing states, with wildcard:true evidence; identical unknown repeats still need blank. No160ms quiet/80ms guard/text-similarity/score gate; no TTS/new Whisper ASR or vocabulary/text substitution. Native48k monoPCM16 ≤120s is preserved;16k is analysis only. Midpoint of adjacent character spans rounds to native frames; paragraph partitions exactly and retains final tail. Unusable source/path/time remains an executable error, not content rejection.

Refresh http://127.0.0.1:3001/; only unforced automatically failed candidates get 强制切分. Listen to the full original, click it if satisfactory, then listen to the new candidate and use ordinary adoption. Cancellation affects this request; no automatic adoption or listening certification. Keep original candidate/audio and prior failure/real CTC scores under forcedSegmentation/contentVerified:false. Source/workspace/text identities and hashes bind outputs. Automatic segmentation, voice references and portable video runner stay unchanged.

Evidence root I:/AI/asmr-director-force-split/2026-10-21: initial28 synthetic tests missed the free-sink bug. Initial29 executable records produced26 outputs/3OOV failures, plus1 missing-source preparation failure; f0eb cut~1.0008s. Keep initial-attempt/ and per-case outputs. Revised no-sink/wildcard core passes32 synthetic tests and4 real regressions: f0eb3.332708s, original OOV short3.853s,149/190-Han6/8 exact-PCM segments. Final repaired real-results.json complete:24Short+5Paragraph=29split/0execution failures, allPCM true, production manifest/profile unchanged; missing semantic_verify remains1preparation_failed. Independent review of29 candidate results/final-validator replays/48midpoints passes:24native prefixes+29paragraph pieces. Asset53checks=51unique paths, trace62checks=42unique paths; shared sources are not different original recordings. Historical word times are not phoneme gold. Full Vitest1975/0/5 across154files, fulltype/lint0;81frozen web files. Prior UI104/85/backend24 overlap, not added. Build tailcp5e6fQWpxKVDWMqe passed, Next config bytes restored. Real HTTP2cases/9WAV assets passed actual CTC+POST+GET: Snow05 is a short semantic group internally named long_text;190-Han Paragraph has8 sentences. First isolated QA startup lacked NODE_PATH and failed readiness before cases; archived http-startup-attempt, corrected to the formal startup configuration and rerun successfully. No blind listening/content correctness or commit/push.

3001 deployed04:38:39HKT: **tailcp5e6fQWpxKVDWMqe**, dist`.next-force-split-production`→`I:/AI/asmr-director-force-split/2026-10-21/build/next-production`, listener7072/launcher30728(snapshot; recheck). Page/catalog/buildManifest HTTP200;8 actual JS files byte-match build.138 candidates/manifestSHA1D0267C0…752F8/profileSHA37E9404A…17DC,81frozen+59unrelated sources, HEAD90d4eb4 and empty index unchanged. Existing SWC win32 warning falls back to WASM normally. Canonical `I:/AI/asmr-director-service/2026-10-16/start-production.ps1` points at this build; prior exact script is this evidence root/start-before-force-split.ps1. It supplies NODE_PATH plus `ASMR_VOICE_ALIGNMENT_MODEL=I:/AI/asmr-director-forced-alignment/2026-10-16/model` and `ASMR_VOICE_ALIGNMENT_PYTHON=D:/CodexWorkplace/asmr_director_runtime/engines/gpt-sovits/env-comfyui-clone/python.exe`; preserve these on service recovery. Receipts: http-verification.json, deployment-verification.json, final-verification.json; build log is build/build.log. No TTS/new Whisper, browser project storage write or automatic adoption. The1 missing original must be restored before testing that record; no substitute audio. Earlier runtime identities below are history.

## Previous change — 2026-10-21 03:45 HKT / 撤下重新切分入口

User rejects the frontend retry entry justified as reprocessing old candidates after algorithm updates. Removed visible 重新切分, cancellation and related invitations; do not restore this maintenance-oriented user flow or rename an identical retry to 强制切分. Generation already auto-splits. Original-audio listening/download and ordinary adoption remain available. Backend recheck API and optional callbacks stay compatible but have no frontend entry. Only voice-generation-panel.tsx and3 tests changed; StudioApp/backend/Python/thresholds unchanged. Forced segmentation is not implemented; this change neither defines nor implements it. [Record, including current failure conditions](records/2026-10-21-remove-recheck-entry.md), [中文](specs/2026-10-20-audio-segmentation-purpose.zh.md)/[English](specs/2026-10-20-audio-segmentation-purpose.en.md). AudioQualityV1 remains in progress/SFXpaused.

Current auto-split may fail on an unlocatable/ambiguous whole-word boundary, invalid relevant word timing, or insufficient locally measured quiet under the160ms/80ms constraints. ASR differences alone are not content rejection, but poor recognition can make positions unavailable. Final no-following whole_recording retains the complete valid input. Paragraph currently publishes no partial group if any sentence fails; retain full original. Input/runtime errors are separate from boundary uncertainty. Do not claim quiet thresholds prove speech cannot physically be cut or that content is wrong.

84 focused tests passed (panel65/App no-entry3/ordinary adoption16), full typecheck/relevant ESLint/diff/production build passed; no new full-suite or real model run. New build **nJSfHj4aRJNZtETBwP_zJ**, dist`.next-remove-recheck-production`→`I:/AI/asmr-director-remove-recheck/2026-10-21/build/next-production`.3001 originally had no listener; started03:45HKT, listener24032/launcher22568(snapshot; recheck).3 routesHTTP200;8 actual scripts byte-match build, removed entry labels absent, original audio/completed-cut UI retained.138 candidate manifestSHA1D0267C0…752F8/profileSHA37E9404A…17DC unchanged;65 unrelated dirty sources/4 validated files/Next config bytes/HEAD90d4eb4/empty index protected. Canonical start updated, prior exact script in this evidence root/start-before-removal.ps1. Initial10-second HTTP verification timeout stopped only the script's newly launched service; catalog allowance45s then verification passed. First-attempt evidence retained; no approval rejection. Evidence root final-verification.json/deployment-verification.json/source-after-and-tests.json/build/build-result.json. No model generation, browser project storage access, adoption, commit or push. Local Git exclude only ignores the new I-backed build junction. Earlier runtime identities below are historical.

## Previous fix — 2026-10-20 16:35 HKT / 识别只为切分服务

User corrected the actual product requirement: ASR locates audio boundaries; content correctness belongs to the user listening and choosing adoption/regeneration. Literal/homophone/particle differences must not independently block slicing or add text certification. This explicitly supersedes the earlier cutting deferral. [Record](records/2026-10-20-audio-segmentation-purpose.md), [中文](specs/2026-10-20-audio-segmentation-purpose.zh.md) / [English](specs/2026-10-20-audio-segmentation-purpose.en.md). Audio Quality V1 remains in progress/SFX paused; this correction is implemented and deployed. Engineering experience saved to `D:/CodexWorkplace/工程经验/2026-10-20-辅助能力不得篡夺核心功能和用户判断权.txt`, with rule11/source index in the initialization summary.

Short, Paragraph and existing-original re-slicing now use internal `cuttingOnly:true` / `analysisMode:cutting_only`. One source ASR per input location; Paragraph still sequentially analyzes each remaining source. General ordered word mapping plus measured PCM quiet locates boundaries; no source/left/right/final text acceptance or lexical similarity gate on new runs. `boundaryOnly.contentVerified:false`; target transcript is the located source word prefix, not independent cropped ASR. Whole-recording final input retains complete valid original PCM even with empty/different ASR. Internal pause positions may be unmeasured without blocking the clip. Keep actual format/source/boundary integrity checks, including whole-word protection and genuine quiet; uncertain cuts preserve originals. Removed TS duplicate quiet-candidate ranking that rejected a valid Python cut on a 10ms floating-point extent difference.

All safely sliced new/legacy candidates now use ordinary adoption, including old needs_confirmation; active extra checkboxes/text certification removed, historical receipts remain readable. UI says 切分完成，待试听 / 目标片段定位文本 / 重新切分. No automatic adoption or rewriting old production candidates; historical confirmation API remains compatible but normal adoption does not depend on it. Users can refresh3001 and re-slice existing originals without new TTS. Existing AudioPlayer/scroll/readiness changes preserved.

Verification:180 Python passed. Full working-tree Vitest sweep1908 passed/15 obsolete checkbox-test failures/5 conditional skips; migrated only that retired integration file, focused16/16 passed. Final aggregate1924 passed/0 failed/5 skips across149 files (not a second full sweep); full typecheck/relevant lint/production build passed. Actual05 c700 source with 边/别 cuts2.68s; f0eb has only130ms nearby quiet and stays original, not text mismatch rejection. Fresh five-sentence ASR→TS slicing passed, endpoints1.725/5.215/9.065/12.365/15.36s; exact original PCM partition/reassembly, 啦/了、雪/血、坐/做 preserved.10 real ASR calls including failed exploratory runs,0 TTS; no listening/content correctness claim, CTC integration or model installation. Failed initial real runs remain evidence rather than being rewritten as success.

3001 deployed16:35HKT: **TLEqEjfqRjd_EpUyCtxxs**, dist`.next-cutting-purpose-production`→`I:/AI/asmr-director-cutting-purpose/2026-10-20/build/next-production`, listenerPID5072/launcher23972(snapshot; recheck). Page/catalog/buildManifest HTTP200;8 actual page scripts byte-match build and include new UI labels.138 candidate manifestSHA`1D0267C0AFBE09564A9F1CEEEA25D79BA99B223190A3F167D08348C9314752F8`/profileSHA`37E9404AB3690207ECB83C38E7892347082B7B952C8680052CAFB1E1C05317DC` unchanged. Canonical `I:/AI/asmr-director-service/2026-10-16/start-production.ps1` synced; exact previous start in this evidence root/start-before-cutting.ps1. Deploy oldPID5112 guard is now stale, do not blindly rerun. A local overly broad all-Python preflight initially caught another project's HTML preview; narrowed to project workers, kept that unrelated preview running. This was not an approval rejection.68 frozen web files/39 unrelated baseline files/config bytes/HEAD90d4eb4/empty index protected. Evidence root `I:/AI/asmr-director-cutting-purpose/2026-10-20/`: final-verification.json, deployment-verification.json, tests/final-test-verification.json, python-qa/asymmetric-verification.json, real-samples/verification.json. No browser project storage access, production adoption, commit or push this turn.

## Previous fix — 2026-10-20 15:10 HKT / 刷新后的首次音频生成

User reported “雪夜归家” first 生成未生成 after refresh incorrectly says engine not ready. Candidates/storage can finish before catalog and saved voice options; old batch UI enabled early and treated null catalog as unavailable. [Record](records/2026-10-20-voice-settings-readiness.md). Explicit loading/ready/error now gates all three audio bulk buttons and single voice generation, plus handler guards before snapshots; ready only after catalog JSON and short/paragraph settings restoration. Shows 正在读取声音设置… / read error; storyboard remains independent. Existing selected provider/reference/long_text restoration unchanged; truly unavailable selected engine still rejected without fallback. No browser project mutation or real generation.

89 related tests passed/0 skipped (30 readiness/batch/workspaces + 48 other App + 11 action), typecheck/relevant lint/production build passed; new App tests red2/5 before fix. Independent read-only review has no blocking findings. 3001 updated15:10HKT to **GGbun_rDvvQE04KRojhnb**, dist.next-voice-readiness-production→I:/AI/asmr-director-voice-readiness/2026-10-20/build/next-production. Safe oldPID20572 check/no models or lock, newPID5112/launcher24184(snapshot). Page/catalog/new manifest HTTP200; original134 candidate manifestSHA0EDD0530…C92/profileSHA37E940…17DC unchanged. Canonical start updated; previous bytes in root/start-production.canonical-before-readiness.ps1. Deploy script has now-stale oldPID guard; do not rerun blindly. Next config restored exact bytes; final-verification.json checks frozen/other source and served bytes. No browser screenshot/private user-project E2E/model call/commit/push. Earlier UI work remains local, cutting deferred, AudioQualityV1inprogress/SFXpaused.

## Previous service start — 2026-10-20 14:37 HKT / 为导出重新启动

User requested restart to export audio/storyboards.3001 was already absent/no lock or model processes; no PID stopped. Ran existing canonical I:/AI/asmr-director-service/2026-10-16/start-production.ps1 directly via exec session88769; Ready3.3s, listenerPID20572(recheck), samebuild3X49m7UFCwJwpnjPAPAyZ. Page/catalog/staticmanifest HTTP200;134candidate manifestSHA0EDD0530…C92/profileSHA37E940…17DC match previous verified data. Export compiledroutes and runner4/dependencies present, no real user export/model/build/config/browserstorage action. Initial combined start+checks command blocked before execution/no detailed reason; restricted existing-script-only call accepted with normal exec, then read-only checks. No permission changes/alternate execution tool. Receipt I:/AI/asmr-director-ui-polish/2026-10-20/restart-3001-1437.json; [record end](records/2026-10-20-audio-player-and-panel-scroll.md). Previous06:16PIDs historical. Source/UIchanges remain local after90d4eb4, cuttingdeferred/AudioQualityV1inprogress/SFXpaused.

## Latest UI work — 2026-10-20 audio players and right-panel scroll / 先推送再改界面

First release actually committed/pushed90d4eb415a0fe3a57ee98b5e19bf70b9d72aa565, remote matches, indexempty; receipt release/release-verification.json under I:/AI/asmr-director-ui-polish/2026-10-20. Then started user-requested audio/scroll polish: [record](records/2026-10-20-audio-player-and-panel-scroll.md), [中文spec](specs/2026-10-20-audio-player-and-panel-scroll.zh.md)/[English](specs/2026-10-20-audio-player-and-panel-scroll.en.md). SharedAudioPlayer replaces4nativecontrols, preserves realref/labels/nativeevents, pagecoordinator includes2headless paths; oldpanel pause-all removed.6nested scroll restrictions removed, H3readonlypreview autoheight/width with copy preserved, outerstablegutter. Existing spatialA/Bengine/voice/model/export protocols unchanged.

Final134audio+118studio/storyboard=252passed/0skipped plusfulltype/relevantlint/finalproductionbuild. More playback options keep download/volume/0.75–2x rate in a collapsed inline section; removed earlier absolute-upward placement before deployment to avoid clipped menus. Firstbuild96OfiaY8GhFbmhglpPHqs not deployed; finalbuild **3X49m7UFCwJwpnjPAPAyZ** deployed3001 at06:16HKT, dist.next-audio-ui-production→Iroot/build/next-production, PID23964/launcher27684(recheck).5HTTP200/profileSHA37E940…17DC/134manifestSHA0EDD0530…C92 unchanged. Canonical service start pointsnewdist and retains fixedCLI/Iassets/runner; previous start savedroot/start-previous-build.ps1. deploy script oldPID21316guard nowstale, do not rerun blindly.40non-docsource hashes/config restoration checked, final-verification.json checks servedJS/CSS/source/unrelated25/links/releaseidentity. Both browser/nativeUI tooling fail initialization with kernel-assets os error3, no screenshot/real250px/touch/listening claim, no browserstorage interaction or safety bypass. UI/docs remain local after firstrelease; no secondcommit/push/modelcall. Cutting deferred, AudioQualityV1inprogress/SFXpaused. Older runtime sections below are history.

## Latest release — 2026-10-20 voice reliability and Short storyboard defaults / 发布后再优化界面

User explicitly requested checking/pushing the current version, then improving all frontend audio playback and nested right-panel scrolling. [Release record](records/2026-10-20-voice-reliability-release.md), evidence I:/AI/asmr-director-ui-polish/2026-10-20/release. Select voice batch/reliability/observer/short defaults plus independent alignment/native patch tools and necessary records; keep unrelated spatial/Qwen work local and select shared files by content. Validate the exported index tree. Real commit/remote/check results must come from Git/release-verification.json, not this preparatory statement. No service deployment/model call in the release; UI work follows separately. Paragraph cutting remains deferred, AudioQualityV1 inprogress/SFXpaused.

Selected43 files independently passed1870Vitest/3conditional skipped (137passed files/2skipped; actualZIP→Python integration ran),48Python observer15/native5/CTC28, fulltypecheck/srcESLint/productionbuild.568exportedblobs checked;25unrelated paths excluded. Fixed5 old batch test timing assumptions with targeted virtual timers, full14pass and explicit4999/5000ms assertions. Nativepatch bytes unchanged; scoped.gitattributes prevents unified-diff blank context prefixes being treated as trailing-whitespace errors. Only docs may change after this validated apps/tools tree; do not mix subsequent UI polish into this release.

## Latest validation — 2026-10-20 portable video batch compatibility / 另一主机批跑兼容性

User asked whether recent voice/runtime/batch/default-mode changes affect the portable runner. [Compatibility record](records/2026-10-20-portable-video-batch-compatibility.md): no recent compatibility regression found, no product-code fix or runner update needed for these changes. runner.py/run.bat/workflow_api.json/README match publisheda115b3f; packagev1/state2/fingerprintRUNNER_VERSION1 and oldv1 migration unchanged. New Short default changes only existing new/continuous values; saved/manual/legacy modes and Paragraph preserved. Existing extracted packages remain snapshots. WAVs are exported as adopted, relative paths; runner does not need localVox/Whisper/DeepSeek. Original speech mux, ambient≤5s, N candidates, waits/resume and no timeline gaps remain.

62Python+64TS tests passed/0skipped, real ZIP→Python N1/N2 dry-run and actualFFmpeg4clips/2previews/offline raw recovery passed. Current3001 synthetic4ambient HTTP export/download/CRC/extract→8candidate payloads passed; packaged4runner files byte-match source. No actual remoteH3/GPU/Tk verification; no model calls or service restart. Evidence I:/AI/asmr-director-batch-compatibility/2026-10-20, logs/receipts and protection before/after:52dirtynon-docsource hashes,134manifest/profile,HEAD/emptyindex and3001PID21316/buildAkzV2cH7nm4ZoVuIHjttq unchanged. Docs only in repo this turn, no commit/push. Cutting issue remains deferred by user; AudioQualityV1 inprogress/SFXpaused.

## Current runtime — 2026-10-20 05:07 HKT short storyboard defaults / 首镜独立，后续连续

User explicitly deferred the paragraph cutting issue and requested short-workspace storyboard initialization: firstnew, latercontinuous. [Record](records/2026-10-20-short-storyboard-default-continuity.md). Only video-plan.ts unified getter product code changed. Explicit referenceModes > savedshot.referenceMode > existing legacy shot's old previousClipId inference preserved; first still forcednew. Only uninitialized short/no-workspace subsequent clips with a valid adjacent predecessor defaultcontinuous. Paragraph defaults unchanged; silent voice entries use existing order. No user JSON migration/overwriting saved choices. List/editor/batch/video export already share the getter, so all use the same new initialization. Continuous still requires a usable adjacent shot, existing guards unchanged.

139core/workspace/panel+41editor+7batch storyboard=187passed; TypeScript/relevantESLint/production build passed.7 unrelated audio batch cases filtered; initial5 old waitFor1s tests time out against existing5s item delay, not fixed or countedpassed. Original logs kept. Scope probe confirms short/legacy vsparagraph/manualnew and read-only behavior. Existing tests adjusted locally without global fixture mode injection; no TTS/ASR/API call, no semantic tolerance/audio changes. Shared spatial/Qwen/voice edits kept, no stage/commit/push.

3001 now BUILD_ID AkzV2cH7nm4ZoVuIHjttq, dist .next-storyboard-continuity-default-production→I:/AI/asmr-director-storyboard-defaults/2026-10-20/build/next-production, PID21316/launcher27004(recheck). Page/catalog/Short+Paragraph candidates/new build static manifest allHTTP200. Production134 candidate manifest SHA0EDD0530…C92/profile SHA37E940…17DC unchanged. Canonical I:/AI/asmr-director-service/2026-10-16/start-production.ps1 matches new prepared entry, retaining fixedCLI and I assets/work/runner. Previous build start backed up in this root; deploy script oldPID guard nowstale, don't directly rerun. Next-generated config changes restored exact pre-buildbytes. Evidence deployment-verification.json and checks/logs in this root; no browser screenshot/storage interaction.

The previous paragraph E2E findings below remain valid, but the user asked to put that cutting work aside on10-20; do not automatically implement a new homophone tolerance design. AudioQualityV1 in progress/SFX paused.

## Previous validation — 2026-10-19 paragraph E2E / 测试完成，切分问题按用户暂缓

User explicitly requested full paragraph generation→recognition→sentence splitting for multiple texts; previous12-item short/long_text run was not that path. [This record](records/2026-10-19-paragraph-e2e-generation-and-splitting.md). Real run I:/AI/asmr-director-paragraph-e2e/2026-10-19/paragraph-20261019T134028085Z_23803b0e completed21:40–22:08 HKT (~28min), runnerexit0/session63755 closed. Five single-paragraph texts35/71/109/149/190 Han plus one149-Han document through real default80 grouping yield7 paragraph tasks/32 planned clauses; genuine generateLocalClip paragraph + local ASR/safe PCM splitting, isolated assets/manifests, normal_zh with original prompt, actual random seeds/limits.7 TTS all exit0, no CUDA/cuBLAS failures;23 formal ASR+7readiness+7observer also exit0,44 recorded children gone. Task gaps5.113–5.131s, no TTS/ASR overlaps, locks/tmp cleared. Current3001 stays the fixed runtime below, page/static HTTP200; no new deployment/browser changes.

Actual outcome5passed/0needs_confirmation/2review, not full pipeline success. First3 groups12clauses passed;149 and190 source continuation anchors发梢/发烧 and膝/西 causedunrecognized_continuation at3/6 and2/8,0published slices for each review, original sources33.92/45.12s retained. They stop before that sentence's independent left/right/final/quiet checks; no claim about actual pronunciation.9 later clauses untested. Default80 same149-Han document yielded2groups/6safe slices, both passed; different seeds/audio/context prevent a causal claim that grouping always fixes ASR.23 requests=21analysis success+2business failures; only18slices published plus2whole-source candidates=20isolated candidates.3published slices retain final literal differences啦/了、发梢/发烧、困意/坤姨. Do not infer cut success from queue.succeeded=candidate_saved.

Independent verifier ran once, evidenceChecksPassed=true/errors=[], allSentencesCompletedCheck=false.76 WAV format/fresh SHA,32 existing hash receipts,7original copies and18published native-PCM continuous slices verified;14 protected production files/SHA+mtime and49shared dirty non-doc source SHA unchanged. Production candidates134/profile37E940…17DC remain unchanged. Reports in run root:independent-paragraph-verification.json, independent-paragraph-statistics.json, recognition-findings.json; root final-runtime-verification.json/source-protection-after.json. No product source/threshold/voice/model changes, quality retries, confirmation/adoption, code tests/build reruns or commit/push. Testing request completed; remaining issue is strict six-character source-following anchors rejecting homophonic ASR variants, beyond the existing3–9-Han source-correct/right-window-only phonetic exception. User has not requested a new tolerance design in this testing turn. AudioQualityV1 remains in progress/SFX paused.

## Previous runtime — 2026-10-19 16:57 HKT generation reliability / 修复版已部署

User requires the multi-copy audio batch to work reliably. [Full record](records/2026-10-19-audio-generation-reliability.md). Historical22 failures comprise17 cuBLAS initialization,3 explicit CUDA allocation OOM,2 other0xC0000409 exits; don't equate them all with VRAM/host RAM or text length. Today C already had7.69GiB free (not cleaned by us), old CLI first6/6 succeeded; never credit all subsequent success to the patch.

New stable CLI I:/AI/asmr-director-runtimes/voxcpm2/reliability-20261019/voxcpm2-cli.exe SHA256 feba01044885d494bb428ec61d9db9626f728a482dc8fc51a84b6dbf5fec4c80. Low-VRAM Residual KV now follows4096 Base context (64MiB vs512MiB), with bounds errors propagated in the one-shot product path. Uses Aug30 cached/COPY-fallback components; not byte-compatible with the old Aug25 product generally. Two strict same-component/input/seed controls have identical whole-WAV SHA. Reproducible minimal build/patch/protected inputs and bilingual docs:tools/voxcpm2-runtime. Source/old engine/model/selected references untouched.

14 native calls plus12 real product batch items all produced valid audio. Product batch10 long_text+2 clip,12 TTS/10 ASR exit0, serialized with5.110–5.138s inter-item gaps. Long checks9 passed/1 review; passed can retain recognition differences, warm-tea_1 has 边/别 cut_text_mismatch and original kept. No blind-listening claim, automatic adoption or threshold relaxation. Isolated candidates only; production manifest134/SHA0EDD0530…C92 and14 protected files unchanged across batch. Evidence I:/AI/asmr-director-generation-reliability/2026-10-19/product-20261019T080735054Z_fa2fe2ac/independent-product-verification.json.

Optional stdlib resource observer records physical/global commit/native private/RSS/whole-GPU; diagnostics never alter native result, overall setup-to-finish await capped2.5s. Real batch exposed5 post-summary observer exits (all12 summaries valid). Reproduced under actual Anaconda3.12: buffered stdin daemon finalization lock, then removed both daemon readers for PeekNamedPipe polling.60 real small-process exits across3.12/3.11,15 Python tests, EOF/force-kill/parent/native/Node checks passed. Those60 are not new TTS runs. Original12 batch used pre-teardown-fix observer; preserve this boundary.

173 relevant regression tests passed; last prefix-only capacity-error matching correction additionally passed70 provider/session tests, typecheck/ESLint. Build qikKsnc9iyniAim3_PRCC (.next-generation-reliability-production → I evidence build/next-production) passed after final TS change; generated tsconfig/next-env edits restored byte-for-byte. Python helper remains external. All shared spatial/Qwen work kept, no staging/commit/push.

**Deployment completed at16:57 HKT:** after the user requested another fix, rechecked the old listener/profile/build and ran the already-reviewed deployment script using the normal execution tool; this call was accepted and exited0. No permission/system-policy changes, alternate execution tool or generation-source changes. Previous combined preparation/execution calls were blocked before launch; their specific rejection cause remains unknown. The earlier deployment-pending-verification.json is a16:50 historical snapshot, superseded by deployment-verification.json and deployment-postcheck.json under the Oct19 evidence root.

Current3001 BUILD_ID qikKsnc9iyniAim3_PRCC, dist .next-generation-reliability-production, listener26936 / launcher25880 (recheck live identities). Profile SHA37E9404AB3690207ECB83C38E7892347082B7B952C8680052CAFB1E1C05317DC; semantic comparison with profile-before-deploy.json confirms only cliPath changed. Both normal/long-text profile and paragraph CLI override use the stable fixed EXE above. All reference selections/transcripts/settings remain; production manifest134/SHA0EDD0530…C92 unchanged. Page/catalog/Short and Paragraph candidates/new BUILD_ID static manifest all HTTP200; independent read-only check agrees. No remaining model/observer processes or generation lock. This deployment added0TTS/ASR and no new user candidates; the26 generation calls were prior verification.

Canonical recovery entry I:/AI/asmr-director-service/2026-10-16/start-production.ps1 now matches Oct19/start-production.ps1 exactly. Previous build/profile backups remain for reviewed rollback. deploy-production.ps1 has already executed and its expected oldPID2136/profile SHA guard is now stale: retain it as history, do not rerun or blindly weaken guards. No system/pagefile changes, C cleanup, staging/commit/push. AudioQualityV1 in progress/SFX paused.

## Previous runtime — 2026-10-16 19:02 HKT / 生成未生成按钮

20:10追加诊断：用户报告两项仍失败且GPU空闲。最新6重试=2次LocDiT cudaMalloc404.48MiB OOM＋4次参考cuBLAS初始化失败，均未正文prefill。一次独立默认CLI同输入监测，1.844秒因预设提交余量512MiB保护主动停止（不是原生OOM复现）：全GPU最低空闲2193MiB、物理最低约3.337GiB，但ullAvailPageFile当前进程可新增提交只剩0.447GiB，native PrivateUsage约5.024GiB。C分页文件已分配11843MiB、C仅约604MiB可用，是优先排查线索；不宣称所有历史CUDA错误都由提交不足导致。见[记录](records/2026-10-16-native-allocation-and-commit-pressure.md)，I证据根gpu-allocation-investigation/report.json。真实模型调用1次、0音频／候选／ASR，临时锁已清，未改分页文件／清C／裁参考／换后端／更新服务。下方19:02的“0模型调用”仅指按钮部署本轮；3001身份保持，下一步验证C空间和提交余量。

用户要求在原全部音频按钮旁增加“生成未生成”；现位于原“生成音频”右侧。[本轮记录](records/2026-10-16-audio-generate-ungenerated.md)。新action audio_ungenerated复用音频总览pending／needs_update，跳过已采用和当前可用待采用候选，隔离工程／短句整段／文案上下文；整段先逐成员筛再组首去重。候选未知时禁用新按钮并显示—，加载状态补mode键；每项开始前重新读取服务候选、结合最新工程复核，读取失败不派发模型。保留原所有操作及5秒／取消／人工采用规则。

73定向测试、完整类型／相关ESLint／Webpack构建通过；只读复核无必要修正。3001当前`.next-audio-ungenerated-production`、BUILD_ID `u5Mvhqpkigpa29LHhohqY`、PID19308／启动器16796（恢复时重查）；页面／目录／两页候选／新bundle HTTP200，134候选manifest SHA保持、HEADa115b3f保持。start-production.ps1已更新新dist，证据在I:/AI/asmr-director-service/2026-10-16/audio-ungenerated/verification.json等；构建自动tsconfig／next-env改动已恢复原字节，既有空间等工作保持。本轮0真实模型调用／浏览器存储操作／提交推送；刷新原3001后实际试用待用户，未宣称新视觉验收。父阶段仍进行中／SFX暂停，下方运行身份和候选数为对应时间快照。

## Previous runtime — 2026-10-16 15:05 HKT / 批量音频间隔 5 秒

用户要求每项完成后等5秒试试；[本轮记录](records/2026-10-16-audio-batch-five-second-interval.md)。网页音频批量队列在成功／普通失败终态后等5000ms再派发下一项，界面显示间隔状态、取消立即生效；skip／末项／存储停止不等待，分镜仍0间隔。30队列＋7界面测试、完整类型／相关ESLint／正式Webpack构建通过；尚无新真实生成验证，不宣称已修复资源失败。

当前3001为`.next-batch-delay-production`、BUILD_ID `7M_AccyV6kPlieCgDJjWW`、PID27128／启动器4220（恢复时重查）。页面／目录／候选／新浏览器bundle HTTP200，110候选manifest SHA保持，HEADa115b3f不变；0新增模型调用／自动确认采用／提交推送。`I:/AI/asmr-director-service/2026-10-16/start-production.ps1`已更新为新dist，其余I素材／工作目录／decoder／exFAT／当前runner路径沿用。证据及服务日志在同根batch-delay/verification.json等；tsconfig和next-env自动改动已核验后恢复原字节，既有空间等共享工作保持。用户刷新原3001来源后进行实际试用。下方14:26服务和104候选为此前快照。

用户随后完成15:51–16:30一轮26项，并要求核对失败与字数；只读结果在同证据根length-comparison.json／compare-input-lengths.py。24项产出（20检查passed、4review）、2模型失败。失败目标“我还没睡，就猜你快到了。”10汉字、实际含后文84字；“进来坐，炉子边暖和。”8字、实际93字。成功实际输入5–143字、中位101.5；112／119／122／126／131／138／143等较长输入均产出，不能认定失败项特别长或长度导致失败。第一失败在8.6秒参考编码／cuBLAS初始化阶段，第二参考已恢复、实际text_tokens144／combined总255后LocEnc阶段异常退出，未记录上下文超限；第二诊断Text头部被32768字符tail上限截断，长度据同次plan还原。4个review输入89／94／97／100字为识别／切点复核，不能混成模型失败。仅核对既有用户结果，未新增生成／重试／策略改动；不能把前后失败率差当5秒间隔已证实有效。

## Previous runtime — 2026-10-16 14:26 HKT / 用户完整测试

用户要求启动3001。现已启动主仓现成完整构建`.next-video-batch-build`，BUILD_ID `VBSBCGexY9eqEgRfcxnGX`，含视频包和本地空间工作台；当前监听PID16732、启动器23496（操作前重新检查）。入口仍为http://127.0.0.1:3001/，保留原浏览器来源。a115b3f只更新运行器等非网页运行源码，故未重新构建；导出运行器显式读取主仓当前tools/comfy-batch，包含多候选／长等待／恢复升级。中文CTC实验仍未接入产品。

新的恢复脚本`I:/AI/asmr-director-service/2026-10-16/start-production.ps1`沿用原I盘音频／voice-work、旧paragraph decoder及exFAT helper；不要再用下方10-14脚本启动旧确认版。verification.json及服务日志同目录：页面、静态bundle、声音目录、带projectId的候选查询均HTTP200，视频包POST路由存在；104条候选manifest SHA保持。仅启动／只读核验，0模型调用，无浏览器存储操作、提交或推送。完整用户测试待反馈；下方服务未启动／旧build为当时快照。

用户随后询问全部生成的并发与资源失败；只读核对本次14:29–14:42的19次长文任务：6次完成（全部performance.pipeline=serial，其中2次有ASR定位review）、12次原生生成失败、1次取消。外层逐项等待终态、普通失败后继续；Vox锁覆盖整个候选。12份native诊断中1次明确`CUDA error: out of memory`发生于`cuMemCreate`设备内存分配，现provider误报通用“运行内存不足”；10次`CUBLAS_STATUS_NOT_INITIALIZED`、1次通用异常退出。初始化失败本身不足以判定主机RAM或VRAM不足；缺失败瞬间资源峰值，不把当下空闲显存或泛Memory allocation failure当完整归因。需后续修准GPU OOM分类并补资源遥测／退避；本轮仅诊断，无重试／产品改动。证据`I:/AI/asmr-director-service/2026-10-16/batch-generation-diagnosis.json`。

## Latest experiment — 2026-10-16 Chinese forced alignment / 中文强制对齐

用户授权开始此前评估过的实验；[真实对照记录](records/2026-10-16-audio-quality-v1-chinese-forced-alignment-experiment.md)，[中文协议](specs/2026-10-16-chinese-forced-alignment-experiment.zh.md)／[English](specs/2026-10-16-chinese-forced-alignment-experiment.en.md)。独立工具tools/forced-alignment，WhisperX默认中文模型＋现有TorchAudio2.8标准CTC，非完整WhisperX；单份1.189GiB权重全SHA验证，I:/AI/asmr-director-forced-alignment/2026-10-16，环境无安装／升级。

首轮3份原音、4次发射（补1次字表内插词负控），9个可用独立Whisper窗口对照：首句新旧仍回来2/3，末句仍做／坐7/8，长停顿及后句嗯目标均相同完整匹配；未观察字面改善。给文稿删啦或插你好均能产生同切点，不可据CTC路径／分数证明完整。五句新切点1.995／5.24／9.06／12.37s不是人工gold；主报告21片PCM复拼相等，后句嗯全段1边界unsafe，无整组成功。28合成测试通过；未跑完整右窗／产品重检、未盲听，不改原needs_confirmation或采用门槛。

CTC主进程峰值RSS2.509GiB／Torch GPU allocated0.979GiB，成功Whisper对照峰值RSS4.328GiB、最低可用physical约0.460GiB；必须分阶段串行。两次初期资源指标预检与一次ASR评分驱动失败均保留，实际ASR总10次／可用9次，TTS／DeepSeek0。最终预算physical≥3GiB＋commit余量≥4.82GB，产品guard未改。证据根含report、ASR比较、模型收据及verification.json。仅实验源码／协议／记录／入口和第三方增补；既有空间／Qwen内容保持，HEADa115b3f及空索引不变，未提交推送／部署／改正式素材。父阶段仍进行中／SFX暂停。

## Latest release — 2026-10-16 video candidates / 多候选批跑器发布

用户授权“记录一下，推一版”。本次只发布多候选／后台长等待／断点恢复运行器、测试、双语规格及必要记录，含此前本地清理记录以保持引用完整；空间工作台／渲染／Qwen和共享配置改动留本地。选定索引源码独立验证，真实提交推送身份以Git和I:/AI/asmr-director-video-batch/2026-10-16/release/release-verification.json为准；下方“未提交推送”是其开发时快照。[发布记录](records/2026-10-16-audio-quality-v1-video-candidates-release.md)。不部署／重启服务、不新增模型调用；真实Tk视觉和另一主机H3长跑仍待验收。父阶段仍Audio Quality V1进行中／SFX暂停。

选定15文件的独立导出已通过62 Python、18包／接入（未跳过）、完整类型、改动测试ESLint，以及实际FFmpeg4视频／2预览／离线封装；参考图／音频为合成素材。没有重新构建整站；大证据在I盘，源码小快照在asmr_director_release_verify/2026-10-16-video-candidates。最终仅补充发布文档，已验证app／runner子树保持；排除的本地工作逐文件SHA核对。

## Latest development — 2026-10-15 video candidates / 长等待与多候选

用户确认按方案改一版；[实现与验证记录](records/2026-10-15-audio-quality-v1-video-candidates-and-resume.md)。运行器增加每镜N、稳定独立seed／技术重试沿用／明确重做换seed并保留历史，同号尾帧不可用退角色图；增N补缺、减N保留、不质量审核或级联。schema2自动备份迁入旧c1，RUNNER_VERSION=1输入身份保持，旧成功不重跑。完整raw可离线封装；未知提交仍对账，恢复成功不再追加同输入重做。GUI后台线程、本地计时／有界日志及停止后续提交；默认健康任务不限总时长，HTTP30s／断线300s／心跳15s可配。N1预览旧名、N>1按号独立预览。

62 Python、18包／接入、类型／ESLint及实际FFmpeg4视频＋2预览／离线raw恢复通过；虚拟7201秒健康等待通过，未真实打开GUI或在另一主机长跑H3。输入／seed改回原值时SHA复用历史；seed碰撞自动分配，重做超过全部历史代数，不能复用的旧成片另存不覆盖。三文件更新ZIP在I:/AI/asmr-director-video-batch/2026-10-15/asmr-comfy-batch-runner-update.zip；只覆盖runner.py/run.bat/README，保留workflow/project/素材/outputs。证据candidates-qa/verification.json。637保护音频／JSON SHA、范围外源码保持。当前收尾3001无监听，旧build文件仍IuS6dk38Xq9OZB0CRWvbQ；本轮没有服务操作／部署／模型调用。旧HTTP200为历史，不可当当前在线。父阶段仍进行中／SFX暂停，HEAD6c90c3d，本轮未提交推送。

## Latest maintenance — 2026-10-15 I/D cleanup completed / 两盘清理完成

用户明确批准先清I盘、再清D缓存与旧CosyVoice并记录；见[完整完成记录](records/2026-10-15-audio-quality-v1-i-d-cleanup-completed.md)。I盘253目标／18659文件，实测释放8.708GiB、完成时可用21.199GiB；D盘5350缓存目标＋14个CosyVoice模型包文件，实测释放5.868GiB、完成时可用5.868GiB（原0）。卷空闲是批次快照，原I盘8.43GiB是估计。01:21旧49叶／8.49GiB属于更早批次，不重复计入。

CosyVoice只暂清Fun-CosyVoice3-0.5B-2512中14个权重／配置词表文件（5.0543GiB）；外层环境源／二进制、实验脚本、19个来源记录和全部原音／参考保留。旧Cosy评测再次运行前须按保留下载记录恢复模型；当前产品、启动配置和3001 build无Cosy引用。GPT／Whisper、Vox GGUF／CLI、旧whole-script-compare decoder、当前完整构建、空间环境／HRTF及dirty worktree源码全部保留。

I批核验650保护／553工作文件SHA、40正式模型SHA保持；D批15:39核验143141非候选D文件元数据、40链接、652保护／753工作文件SHA保持，38328精确文件删除、5349缓存根保留。104候选／210音频、3001 HTTP200及IuS6dk38Xq9OZB0CRWvbQ保持；0推理／构建／重启。证据根I:/AI/asmr-director-release/2026-10-15/disk-cleanup-review，approved-i-execution与approved-d-execution两个journal均complete，禁止盲目重跑。先前提案中的blocked／尚未删除及I盘临时“D已满待同步”是历史快照。维护已完成，Audio Quality V1仍进行中／SFX暂停；本次文档未提交推送，既有共享工作与HEAD6c90c3d保持。

## Latest handoff — 2026-10-15 video batch release / 本轮发布

用户明确授权“记录一下，推一版”，发布视频项目包／环境空镜／独立批跑器及必要记录，见[发布记录](records/2026-10-15-audio-quality-v1-video-batch-release.md)。分支codex/voxcpm2-product-generation；提交和远端身份以Git及I:/AI/asmr-director-video-batch/2026-10-15/release/release-verification.json为准。选定提交树单独验证，不能把含未发布空间代码的1863项共享工作树结果当作发布证据。共享README/ignore/ESLint/tsconfig按内容暂存，空间工作台／渲染／Qwen改动留本地；此前仅本地保存的清理与09:33交接记录随索引一并发布，下方“未提交”是其当时快照。DeepSeek仅在准备分镜时调用，H3最终prompt本地拼装；导出包和运行器不调DeepSeek、不带密钥。用户报告API可能异常，尚未在线诊断。3001不更新，无模型调用或私人媒体发布。

本次实际发布范围40文件，另23个内容变化路径留本地；536导出源码blob与暂存树核对一致。独立发布树为1827项Vitest／3跳过、22项Python、完整类型／源码ESLint／正式构建通过，并通过实际ZIP→Python干跑及原音／5秒／128帧预览FFmpeg检查。新完整共享工作树1863项仍只作开发证据。应用及runner子树在补充最终发布文档时保持原验证身份；真实生成主机及浏览器视觉验收继续待补。

## Previous handoff — 2026-10-15 video package implementation / 批量视频

初版本地实现与验证完成，见 [中文设计](superpowers/specs/2026-10-15-comfy-video-batch.zh.md) / [开发记录](records/2026-10-15-audio-quality-v1-comfy-video-batch.md)。入口为批量下载第三个“视频包”标签；随ZIP携带tools/comfy-batch的Python程序／04 API模板／run.bat，生成主机Python3.10+和FFmpeg，无密钥／模型。1863项Vitest／4跳过、类型、源码ESLint、正式构建、Python模拟测试、真实ZIP→干跑／HTTP／FFmpeg验证通过。状态路径相对化，未知任务对账不盲重发，输入暂缺不擦成功回执；单镜输入变化不传播。关键约定：一镜一份实际已采用音频，无全局音色限制或双版本；角色图可替换，爱哥图仅测试；无对白≤5秒、DeepSeek看前后文写环境底噪、使用H3生成环境音；无工程等待／质量链／级联重做。连续只取相邻上一实际输出尾帧，失败退回人物图。浏览器工具初始化失败，无新截图或限制绕过；另一主机真实H3仍待验收。临时3006合成素材服务已停，3001保持IuS6dk38Xq9OZB0CRWvbQ/只读HTTP200，本轮未提交推送或替换生产。共享空间工作及上轮交接文档继续保留，别混为本轮发布。下方是既有运行环境与保护边界。

## Previous handoff — 2026-10-15 session transfer / 原运行环境

This section is the current recovery snapshot. Older sections below are dated history: their “not committed/pushed”, old build/PID, “3001 absent” and pre-cleanup disk totals do not override this snapshot. Product route remains **Audio Quality V1 in progress; SFX paused**. Follow AGENT.md → docs/ROADMAP.md → docs/PROJECT_MANAGEMENT.md, then this section and the [完整交接记录](records/2026-10-15-audio-quality-v1-session-handoff.md).

- **已发布**：branch codex/voxcpm2-product-generation，HEAD **1f0d6516d5347b70289d13343c387667172767ce**，语音功能已提交并推送 origin；129 文件的实际发布树已独立验证：Vitest 1785 passed / 3 skipped、Python 152、类型检查、源码 ESLint、WASM/Webpack 构建通过。不要把含未发布空间代码的 1821 测试结果当作发布树结果。
- **必须保持的产品约定**：短句页保留原 clip / long_text（短分句＋后文长生成取前部）；整段生成作为另一个页签共存。AI 创意采用时同建两库，共享真正短句源文/ID、双向同步改文，但生成、候选、采用、撤回、时序、分镜和混音独立。旧工程显式「切短句」，不在导航时偷偷迁移。无对白镜头保留分镜、跳过语音；时间线默认可折叠。不得再用整段方式覆盖旧短句方式。
- **当前服务**：2026-10-15 09:33 HKT 只读检查页面 HTTP200，dist BUILD_ID 为 **IuS6dk38Xq9OZB0CRWvbQ**。启动入口 **I:/AI/asmr-director-dual-workspace/2026-10-14/manual-text-confirmation/qa/start-production.ps1**；它包含 I 盘音频/工作目录、仍在使用的旧 decoder EXE 和必需的 exFAT helper。保持 127.0.0.1:3001 来源以保留浏览器工程库；本轮没有重启。旧 PID 是历史快照，操作前重新检查。
- **识别实际状态**：15.36s 原音五片已安全切开，拼接 PCM 与原音逐字节相同；首句实际 ASR「回来」漏「啦」、第五句「做/坐」仍须试听确认。用户已听见首句「啦」保留，并选择安全切点与有限文本差异分离的方案。已保存新5候选，文件候选status为ready、整组checkStatus仍needs_confirmation；人工确认时另存receipt，09:36核查尚无生产manualTextConfirmation，没有自动确认/采用。总104、音频210，manifest SHA 与清理保护基线一致。不要重复执行发布脚本或把模拟确认当生产采用。
- **清理完成**：只清旧缓存49叶目录、51,968文件，根/junction均保留，I盘实测释放 **8.49GiB**，结束时可用13.91GiB；模型、音频、实际实验记录、当前完整构建/运行依赖未删。planner-repair 剩23实际资料约0.13MiB。one-shot journal 已完成，**不要重跑清理脚本**。进一步删除模型/WAV/ZIP/完整实验根不在本次范围。
- **本地未提交**：清理和本次交接文档，以及另一会话空间工作台/渲染/Qwen及共享配置改动；暂存区为空。不要 git reset/clean、覆盖或顺手提交这些工作。candidate-acceptance.test.ts 虽显示 M，当前无内容 diff，也应保留。准确范围与完整启动配置见交接记录。
- **证据与磁盘约定**：结论集中在 docs/records，由本入口和 project-archive 索引；I 盘分散目录主要保存原音/日志/构建。后续优先保留配方、结论、少量问题/采用样本和试听反馈，避免为写交接再复制大模型或整套证据包。新大文件放 I；D 仅余约75MB。旧目录名不能证明无用，当前 decoder 仍引用旧实验根。中文 CTC 对齐仅完成可行性评估，未安装/下载，精度和资源峰值未实测。

这次请求只做交接：无新 TTS/ASR、无服务替换、无后续清理、无新截图；既有浏览器限制未绕过。当前没有留给下个会话继续执行的后台清理/发布操作。下一会话先复核 Git、运行身份与本地待提交文档，再按用户新要求和固定路线继续；不要把“可评估中文对齐”当成已授权安装。完整记录含证据索引、已发布/本地边界和继续入口。

## Previous handoff — 2026-10-15 authorized old cache cleanup

After the directory-size discussion, the user explicitly authorized cleaning this kind of old build/temporary cache. At01:19–01:21 HKT, removed contents of49 exact reviewed I:/AI task cache leaves (14Next,4webpack subleaves,31Node),51,968files/2,468,804,418logical bytes. Kept every cache root/junction. I free space increased by9,118,023,680bytes/8.49GiB to14,940,110,848bytes/13.91GiB. Project-planner-repair now retains23record/script/screenshot files totaling133,626bytes; its two caches are empty.

Do not restore these obsolete caches or call missing cache files lost experiment results. Pure cache contents were disposable; model/audio/actual records remain. The complete current manual-text-confirmation root, latest release verification, product assets/runtime-storage/voice-work, decoder-fallback and SFX model tree were protected. Mixed build-cache/tmp roots were not deleted. Old dev configuration JSON and all junctions remain. Exact49 manifest had no reparse/overlap/foreign files; nativePowerShell resolved-path and metadata-signature preflight enforced before clearing.

Postcheck:49 roots retained/empty,104candidate manifest SHA unchanged,210asset names/lengths unchanged, original adopted4WAV+15.36s source SHA unchanged;3001 served buildIuS6dk38Xq9OZB0CRWvbQ and page/catalog/paragraph-candidate HTTP200. No model calls, stops/restarts, build regeneration or source edits. HEAD1f0d651/shared dirty tree remained, then only this cleanup documentation was appended; cleanup docs are not committed/pushed.

Evidence I:/AI/asmr-director-release/2026-10-15/cache-cleanup:final-v2 manifest,execution-preflight,operation-journal/cleanup-result complete,after-verification. Do not blindly rerun the one-shot execution script; journal is intentional. Further model/WAV/ZIP/full-build deletion is outside this authorization. [Cleanup record](records/2026-10-15-audio-quality-v1-old-cache-cleanup.md). AudioQualityV1 remains in progress/SFX paused.

## Previous handoff — 2026-10-15 voice release and directory inventory

The user explicitly asked to record and push a version. Release scope is the accumulated dual speech banks/actual sentences/silent shots/timeline/recognition/manual confirmation plus required accepted-preview/order/phonetic/error support. Preserve the other session's spatial-workbench/render/Qwen changes locally. Shared README/ignore/ESLint/tsconfig are staged by selected content rather than editing away another session's work.

Release evidence root I:/AI/asmr-director-release/2026-10-15; actual commit/push and remaining dirty scope are recorded in release-verification.json and Git. Validate the staged source tree rather than relying on the previous whole-workspace1821 result. The exported source under the existing D:/CodexWorkplace/asmr_director_release_verify parent shares node_modules, with test/build outputs on I. No new model inference, browser storage edits or3001 replacement during this recording/push.

Selected release-tree verification:1785 Vitest passed/3 skipped (130files passed/2skipped), Python152 with the existing ASR Python, completeTypeScript/src ESLint and303 localMarkdown links passed. Cached129paths/23excluded SHA/import/secret checks passed. The workspace1821 count includes the excluded spatial workbench and must not be the only release proof. The repo now includes the previously verified scripts/exfat-readlink-compat.cjs helper and README operational notes.

The selected WASM/Webpack production build also passed (staged-build.log), including preview/recheck/confirm routes and excluding the unpublished spatial-workbench routes. Current3001 was read-only checked HTTP200/buildIuS6dk38Xq9OZB0CRWvbQ/PID16004; no service replacement in this release turn.

The current stage remains Audio Quality V1 in progress/SFX paused; Chinese alignment is still assessment-only. The existing docs/ROADMAP.md/AGENT.md/management/handoff/archive system is the adapted equivalent used by the recorder skill; no competing top-level route is introduced. [Release and inventory record](records/2026-10-15-audio-quality-v1-release-and-directory-audit.md).

Read-only directory inventory found4 D-prefix roots25.975GiB excluding links (runtime24.487GiB, main1.474GiB, two tiny release sources); currentGPT/Whisper environment remains referenced. I has58 existingprefix roots plus this releaseQA:16.2949GiB logical, estimated24.8873GiB at128KiB exFAT clusters. Main driver is pausedSFX model/root8.4302GiB with4.1627GiB download.parts; most other roots are per-task QA/audio/cache/backup, not model copies. D runtime assets/tmp currently link to I runtime-storage; don't count twice or assume this turn moved them. This audit performed no deletion/move/compression. Full CSV/JSON in disk-audit under release root; inventory-valid only, initial invalid split snapshot is diagnostic.

## Previous handoff — 2026-10-14 safe cuts with manual text confirmation

The user listened to the first 2.02s original window, confirmed 啦 is retained, and chose option1. Paragraph-only analysis now separates verified boundaries from bounded 3–9-Han text review: missing one final neutral particle, or one full-length same-tone character substitution with numeric/negation protections. Complete following right-window 坐/做 evidence is retained as followingPhoneticBoundary. All quiet/timing/native-PCM gates remain; legacy Short clip/long_text recipes stay intact.

All safe cuts plus bounded differences become needs_confirmation. Explicit confirmation atomically validates every authoritative sibling, exact ordered pending IDs, current source/delivery fingerprints and actual source/slice PCM. It preserves ASR/scores and needs_confirmation with a separate server receipt. Adoption requires that receipt; no unsafe boundary bypass. UI shows where source/left/final differs, explains source-only differences even when final agrees, defaults checkboxes unchecked, and protects late/partial responses and persistence-first adoption.

This actual15.36s recording now has all five verified contiguous native slices: 0→2.02→5.17→8.97→12.26→15.36. First review is missing 啦 (actual回来,2/3); fifth is 坐/做 (7/8). Fourth saves same-tone right evidence. Third retains the existing 雪/血 content warning. Complete assembled PCM equals original SHA5f9c…8381; WAV82ad…724 unchanged. First probe stopped at fourth, then only4/5 were re-analyzed;1–3 reused this turn's real success evidence by exact input SHA. Do not count replay as new ASR or placeholder analysis WAV as old processed bytes. No TTS.

Verified1821 regular tests/4 skipped, Python152, complete TypeScript/source ESLint/diff, independent code/actual-proof review and WASM/Webpack production build. At22:48 HKT, under existing3001 authorization, stopped verified old PID9988 and launched new build IuS6dk38Xq9OZB0CRWvbQ;22:53 current snapshot listener16004 / launcher11708, no native jobs/lock. Dist .next-confirmation-production points to I:/AI/asmr-director-dual-workspace/2026-10-14/manual-text-confirmation/next-production. Recheck live identity before operations.

Saved five new pending candidates by SHA-bound real evidence replay, not repeated inference or confirmation/adoption: source vox_039ef5c01a374b4e95774aa68b4d2a86 → new first vox_b4021561c33e4e32bcbcbccdd9a7bada. Original99 manifest entries unchanged, total104. HTTP/build/catalog/candidate/recording recognition/new5 WAV download SHA and all205 old audio SHA/HEAD200 passed. Original project Short4/Paragraph0 preserved; browser library untouched. User should refresh Paragraph and listen/check first/fifth before Confirm and Adopt.

New runner uses I:/AI/asmr-director-product-assets/clips/app;205 old audio were copied and SHA-verified, D originals retained. Runtime/model/profile/manifest/lock stay original D; new voice-work/QA/build on I. On I exFAT, Next/NFT readlink needs the narrowly validated non-link EISDIR→EINVAL helper; use this turn's qa/start-production.ps1 including qa/exfat-readlink-compat.cjs. Old build/runner retained for rollback, but old runner cannot read the new I-only slices without the I cliproot override. Before a rollback, also account for new manifest schema rather than blindly restoring old code.

Evidence root I:/AI/asmr-director-dual-workspace/2026-10-14/manual-text-confirmation; qa/production-verified.json, final-runtime.json, real-candidate-publication.json, publish-execution-journal.json completed, real-candidate-flow-isolated.json. Journal blocks blind repeat on unknown outcome. Existing four adopted asset hashes come from the earlier baseline/original-project-protection.json.assets, not the old empty originalAdopted array.

Chinese alignment assessment only: Ryzen7 5800H/16GB/RTX3060 Laptop6GB supports a bounded serial trial of Chinese wav2vec2 CTC; default PyTorch weight1.28GB, WhisperX absent, no download/install. Need real soft-voice accuracy/memory/speed testing and stage-wise model release; model/cache on I. No fresh screenshots: prior browser refusal respected, component/API checks only. No commit/push, shared dirty tree retained; Audio Quality V1 in progress/SFX paused. [Development record](records/2026-10-14-safe-cuts-and-manual-text-confirmation.md), bilingual specs linked there.

## Previous handoff — 2026-10-14 paragraph recognition and short final particles

Paragraph analysis now opts into a bounded 3–9-Han final neutral 啦/了 rule with exact remaining prefix and actual literal score (2/3 for three characters), complete ASR word endpoint, strict following text and the existing quiet/two-sided/final recognition proofs. It never accepts deletion. One missing final particle may request one safe quiet-edge ASR retry at the same cut; no safe trim means no retry. Original PCM publication and existing Short `clip / long_text` recipes stay intact.

Paragraph comparison now reads per-sentence evidence, preserves the failed sentence ID/checkpoint, and recovers old trace recognition in original-recording listings. The new paragraph **重新识别** reads the bound saved full source, validates current ordered source and candidate state, publishes new siblings atomically only after all cuts pass, and never calls TTS, overwrites the original or auto-adopts. Late response and manifest-lock source-candidate guards remain enforced.

**The user's 15.36s recording still requires review.** Source ASR says 回来了, but first independent 2.02s ASR says 回来, omitting the particle. The new source rule works; missing-tail recognition remains rejected. No safe quiet-edge trim exists on this recording. A fixed 1s zero-pre-roll QA trial produced 好了 with invalid mapped timestamps and was rejected, never added to production. Two full-WAV probes, two call-level diagnoses and one padding QA used existing audio only; no TTS, candidate publication or adoption. Do not claim five real cuts passed or reuse the historical exact-source four-cut probe as proof of the new rule.

1669 regular tests passed / 4 skipped (134 files passed / 2 skipped), Python134, full TypeScript/source ESLint/diff and WASM/Webpack build passed; independent final review passed. Deployed under existing 3001 authorization at17:31 HKT, verified17:33: listener PID9560 / launcher4656 snapshot, build `RMlwueYbO8rO5KLMbiENq`, dist `.next-particle-production` junction to `C:/Users/Yuki1/.codex/tmp/asmr-particle-production-20261014`. Resumption found no listener/jobs/lock, so no process was stopped. HTTP/build/catalog, original Short4/Paragraph0, existing paragraph trace recognition, all97 unchanged candidate entries and original four+paragraph WAV SHA/HEAD200 passed. Recheck live PIDs before operations.

Evidence/startup root: `I:/AI/asmr-director-dual-workspace/2026-10-14/paragraph-recognition-fix`; runner `qa/start-production.ps1`, final deployment/protection receipts in qa. Prior `.next-sentences-production` and runner remain for scoped rollback. No fresh screenshots: prior browser security refusal respected, no workaround; component/API checks only. No commit/push, retain shared dirty tree. Audio Quality V1 in progress/SFX paused. Recovery: [recognition record](records/2026-10-14-paragraph-recognition-and-particle-alignment.md).

21:05 HKT user-requested app restart: 3001 was absent, with no voice jobs or lock; started the same verified build, no process stopped or code/model change. At21:06 page/catalog/paragraph-candidate endpoints HTTP200 and unchanged manifest passed. Current listener PID9988 / launcher18792 are snapshots; recheck before operations. Receipt: `qa/restart-3001-20261014-210528.json` under the evidence root. User will refresh and retry recognition; do not assume which comparison text they saw or start another inference automatically.

Post-restart user retry at21:09 still fails the first candidate's left ASR (回来), stage boundary_check, not final target_validation. Candidate `vox_039ef5c01a374b4e95774aa68b4d2a86`, trace `9f662760-6b5b-4ed0-a900-e40c50ebb1d1`; manifest/failure/result match. On request, exported listening clips through offline replay of recorded words and native PCM: sole candidate cut2.02s in measured quiet1.57–2.47s, left0–96960frames plus original0–4s context. No ASR/TTS or automatic adoption. Evidence root `qa/cut-listening-20261014-2109/`; source/PCM/download bytes and unchanged manifest passed. Standalone diagnostic asset IDs `diagnostic_20261014_2109_left_51ceb132` / `diagnostic_20261014_2109_context_f48a16ff` are HTTP200 at3001 `/api/assets/clip/<id>`. These are reconstructed candidate windows, not previously saved failed excerpts or verified production cuts. User listening verdict and any separation of short-ASR warnings/manual confirmation or Chinese forced alignment are pending; do not loosen acceptance without implementing and verifying the chosen behavior.

## Previous handoff — 2026-10-14 actual short sentences and collapsible timeline

AI-plan adoption now splits exact text into actual natural short sentences before creating both banks. Paragraphs display and cut against these same sentence IDs. Both pages sync typing immediately; the short page confirms added boundaries when an edited field loses focus, and paragraph editing maps directly. Legacy multi-sentence projects expose **切短句** rather than migrating on load/navigation; protect a full revision first, reset only incompatible split-unit active takes in both banks, and retain original WAV/candidate files and unrelated results. A whole old recording must never masquerade as the first shorter sentence's take. Structural undo restores each bank's span/final wait and protects later adopted results. Timeline starts collapsed to a 36px header and releases actual editor height; speech-tab navigation retains expansion state.

Final verification: 1600 passed / 3 skipped (133 files passed, 2 skipped), full TypeScript/source ESLint/diff checks and WASM/Webpack production build passed. Independent audits passed same-ID 604-character regrouping, inactive-bank undo timing, and silent insertion preserving fresh speech; all six engine/split/analysis source hashes remain unchanged. No new model calls.

Deployed to original `http://127.0.0.1:3001/` at15:50 HKT under the existing explicit authorization. Snapshot listener PID11056 / launcher6696, build `ZI-_3omTFA6K3QZgxrD6F`, dist `.next-sentences-production` junction to `C:/Users/Yuki1/.codex/tmp/asmr-sentences-production-20261014`. This turn's runner is `I:/AI/asmr-director-dual-workspace/2026-10-14/short-sentences/qa/start-production.ps1`; original runtime, no preview data merge. HTTP/build identity, collapsed-timeline HTML, provider catalog, original four WAV SHA/HEAD200 and original candidate manifest passed. Browser project was not automatically split; refresh and use 切短句 for the legacy project. Recheck actual PIDs before service operations. Previous build/start script remain available for scoped rollback.

**No fresh screenshots for this follow-up.** The prior browser URL security refusal was respected; no alternate UI interface was used. Component/layout/served-HTML verification passed, but do not label the previous screenshots as evidence for this new timeline layout. Recovery/evidence: [follow-up record](records/2026-10-14-short-sentences-and-collapsible-timeline.md). Audio Quality V1 remains in progress, SFX paused, no commit/push; preserve the shared dirty tree.

## Previous handoff — 2026-10-14 separate speech workspaces and silent shots

Preserve the existing short-unit `clip / long_text` recipes, including following-text generation and extraction of the target opening. The earlier destructive global paragraph switch was rolled back. The current implementation initializes **Short / Paragraph** result banks together on AI-plan adoption, shares source edits and keeps audio, acceptance/undo, timing, video and mixes independent. Navigation does not split or generate. Source edits retain old audio with explicit staleness; paragraph regeneration covers the whole affected group. Natural sentence edits, legacy undo compatibility, irregular-gap preservation and unrelated background-task isolation have regression coverage. Silent shots retain description/duration/storyboard generation, skip TTS and preserve silence in previews.

Final stable suite: 1573 passed / 3 skipped, full TypeScript and source ESLint passed, final WASM/Webpack build `b7EJ1P7lo170x7hgEd20l` passed. Desktop/390px UI screenshots checked. Original project `asmr_20261008_134758` and all four adopted WAV hashes remain intact; its isolated preview switches 4/4 Short → 0/4 Paragraph → 4/4 Short. No new TTS, ASR inference or storyboard-model calls; the unchanged strict splitter reuses the archived successful 80-Han PCM probe and source SHA audit.

**3001 deployment completed after explicit user authorization on 2026-10-14.** The earlier automatic approval rejection (`blocked by policy`) happened before execution. On resumption both 3001 and 3005 listeners were absent, with no native voice jobs; no process needed stopping. Started the verified build `b7EJ1P7lo170x7hgEd20l` at `http://127.0.0.1:3001/` through `qa/start-production.ps1 -Port 3001`, using the original production runtime (snapshot listener PID17232, launcher15664). HTTP200/build identity, provider catalog and mode-scoped candidates passed: original project Short has four candidates, Paragraph zero; all four original WAV hashes and the original candidate manifest remain unchanged. No preview data was merged. The isolated 3005 preview files and startup script remain available but 3005 is not currently running. Recheck live PIDs before future service operations.

The browser URL security policy blocked reopening 3001 during this deployment; no workaround was attempted, so this turn did not reload/export the browser project or retake screenshots. Earlier desktop/390px UI verification used the identical final build. Deployment and protection receipts: `I:/AI/asmr-director-dual-workspace/2026-10-14/qa/production-3001-deployment.json` and `production-3001-protection.json`. Users can refresh their existing 3001 page.

Full recovery, source baseline, startup paths, verification and screenshots: [development record](records/2026-10-14-audio-quality-v1-speech-workspaces.md). Contract: [中文](specs/2026-10-14-speech-workspaces.zh.md) / [English](specs/2026-10-14-speech-workspaces.en.md). Audio Quality V1 remains in progress and SFX paused. No commit/push; preserve the pre-existing dirty source tree. Older service and deployment entries below are historical snapshots.

## Previous handoff — 2026-10-13 documentation release

The user authorized recording and pushing this handoff. This release contains documentation only: the three recovery/history/roadmap documents, their previously untracked records/spec dependencies, and the new [generation-method handoff](records/2026-10-13-audio-quality-v1-generation-method-handoff.md). Local source changes for accepted preview/reordering, phonetic recognition, connection/OOM messages and the spatial workbench remain uncommitted in the shared checkout. Historical implementation/verification notes describe local work; they do not mean this documentation release publishes those features. Preserve those changes and check `git status` before further implementation. Audio, models and audit JSON on I: remain local files outside Git.

Generation-method clarification: all recent 40/80/100 and earlier 80/160/240/320 length experiments directly generate each chunk A with a fixed reference WAV and its transcript (True Combined), retain the entire generated A, then concatenate complete source PCM with zero added gap. They do not append B/C, use a following-text window, pad, crop through ASR or extract only A's opening. The reference transcript belongs to the reference recording, not the following target text. With this 320-Han script, actual chunk lengths are 40×8 / 80×4 / 100+100+100+20 / 160+160 / 240+80 / 320. All caps have three rounds; ordinary female has all six caps, soft only the four coarse caps. Older product long-text window/extraction behavior remains a separate historical recipe and production defaults were not changed.

Current listening conclusion: ordinary female 80 is the balanced provisional choice for this script/reference/engine. At 40, take 1 has one inconsistent tone passage and the rest is good; at 100, take 3 has one slightly higher-pitched ending and the rest is good. The locations are unspecified. Ordinary 160/240/320 and the fast/quiet soft reference retain their negative feedback; a replacement soft reference awaits the user. This comparison is complete and does not need regeneration for handoff. Audio Quality V1 remains in progress; real SFX remains paused.

Fresh closeout snapshot at 2026-10-13 20:44 HKT: no listeners on 3001/8781/8782; no matching model or sweep processes. Both listening-page HEAD requests were unavailable, although their files remain on I:. The older helper/PID/HTTP-success entries below are historical snapshots, not current service availability. D free 129,388,544 bytes; I free 8,581,414,912 bytes. Disk investigation remains read-only; no cleanup has been authorized or performed. Use the handoff record for exact roots and a scoped page-restart command if requested. Git/remote confirmation is recorded by the actual commit and final release receipt, rather than assuming push success here.

2026-10-13 listening-service update: user requested restart of the comparison page. Port8781 was absent/connection refused; started a new hidden loopback-only Python helper PID7404 at the same experiment root. PageHTTP200/24players and sample WAV HEAD200 verified. New receipt `I:/AI/asmr-director-length-sweep/2026-10-11-coarse/listening-server-2026-10-13-e805c98c.json`, fresh logs share that stem. OldPID24912 was not targeted, no models/audio/reference/product-service changes. Browser reopen with `?reload=20261013` returned queued; current entry is `http://127.0.0.1:8781/compare-normal-soft.html`. Earlier PID24912 references below are historical snapshots.

## Resume here — 2026-10-13 listening feedback: ordinary female 80 preferred

Latest user feedback after the ordinary-female 40/80/100 comparison: 40 splits too finely; take 1 has one segment with inconsistent tone before/after, while the rest is good. At 100, take 3 has one slightly higher-pitched ending; the other results are good. 80 is very balanced and is the provisional preferred length for this script and original normal reference with these engine settings, using local full-stop boundaries. No segment number or timestamp was supplied; do not assign the 100 defect to its 20-Han tail or infer the cause of either defect. Earlier coarse feedback still stands: ordinary female 160/240/320 were too high-pitched/fast; soft was generally too fast/quiet and the user will find a replacement. Technical file/parameter passes are separate from listening judgments. Do not alter frozen JSON/ZIP or treat 80 as a universal/model/product hard limit. This feedback update made no TTS/ASR/API calls and changed no production strategy.

New ordinary40/100same320Han/359-char text/full-stop boundaries/original normal ref+prompt/seeds7911–13/allTTS settings completed:40=8×40Han,100=100+100+100+20,3rounds each,36actualall exit0/6full/42WAV,session01complete1086.750s,no guard/modelfailure/ASR/API/retry. Fullseconds40:79.52/80.32/76.96;100:75.20/75.36/75.84. Independent36commands/CLI/Combined/refEXE/PCM/CSV/noZIP audit passed,oldfiles unchanged. New root `I:/AI/asmr-director-length-sweep/2026-10-13-normal-40-100`,models/engine not copied/downloaded,archive:null saves duplicate ZIP,~90.91MBlogical generated evidence. Listening feedback has now been received as recorded above; the 100 tail is only 20 Han and cannot establish 100-Han stability on its own.

Listen at `http://127.0.0.1:8782/2026-10-13-normal-40-100/normal-40-80-100.html`:9players for40/original80/100,old80direct relative references,9full/48segments/58links,HTTP200/servedold80bytes verified. Readonly8782helper28268serves parent sweep folder onloopback;old8781helper7404retained. Newroot `preview-server.json`,`listening-http-final.json`, `testing/independent-complete-verification.json` prove identity/results. Open-in-Codex returnsqueued,not guaranteed visible. No model restart is needed; this comparison is no longer awaiting listening feedback. A replacement soft reference still awaits the user.

Light final audit passed70keyoldfileSHA and12runtimechecks (`old-evidence-light-final.json`,`runtime-light-final.json`):36success/6full/42WAV/noZIP bound,0models/supervisors/batch/watch/product/newlocks/STOP,HEAD/indexretained,3001absent,8781=7404/8782=28268bothownedreadonlyHTTP. No fullproduction/largeweight rescan. Finaldisk snapshotD128,876,544freebytes/I8,581,545,984freebytes. Completedgeneration needs no new model launch or cleanup.

Disk audit is READ ONLY,no deletion/move/compression: Dfree129MB/localASMR25.92GiB;I ~8GiBfree,ASMR+Qwen/Vox40.67GiBlogical/~56.87GiBfileallocationestimate. IexFAT128KiBclusters inflate145,591files by~16.20GiB(excludesdirectories/FSmetadata);entireI:/AI47.51logical/~75.99allocated. BiggestIpaths SteamLibrary584.85/game75.89/movie60.04GiB;selectedD PycharmWorkplace57.22/CodexWorkplace33.35/tmp11.68/wechat10.31GiB,not fullD ranking. GPTold18.56GiBcontains active default ASR Pythonclone10.328+Whisper2.875;voice-group-analysis.ts110/113 andvoice-reference-transcription.ts49/53depend on them,do NOT removewholeGPT. Qwen18.55GiB/AudioLDM2test8.43/Vox6.00are bigIprojectroots.

Specific cleanup candidates,not authorized/executed: AudioLDM2downloadparts4.163GiB(afterfreshofficialmodelSHA/no downloader); Qwen temp0.743GiB;2Qwen .incomplete0.819GiB(after no installer/downloader). DoldCosyVoice5.17GiBno currentsrcproviderreference,but requires explicit user discard approval. OldItestsmallfiles can be archived+verified before authorized removal,exclude audio/production refs;Next0.686GiBhasjunctions,no blinddelete. Full absolute paths and evidence: [40/100 + disk record](records/2026-10-13-audio-quality-v1-40-100-and-disk-audit.md). Do not delete models/refs/oldrawaudio or rebuild large artifacts on near-fullD without scope. Shared dirty/HEAD e06f8ca/indexempty retained,no commit/push;AudioQualityV1in_progress,SFXpaused.

## Earlier completed normal supplement — 2026-10-12

The ordinary-female supplement is now complete, not waiting for memory:27actual native successes/12full previews, paired with12unchanged soft outputs in `http://127.0.0.1:8781/compare-normal-soft.html`. Normal cap80 seconds76.96/73.92/75.52; cap16064.96/74.24/73.44; cap24070.56/75.84/72.32; cap32075.20/67.68/65.28. All script/full-stop boundaries/paired seeds7911–13/engine/weights/steps800/cfg2/temp1/timesteps10/GPU0/low-vram unchanged; only original normal reference and corresponding original prompt/voice metadata differ. Independent actual CLI/Combined/frame counts/strict serial/complete PCM/ZIP39WAV42entries passed. No ASR/API/quality retry/actual model failure; transcript/listening/causal reference effect remain pending.

Five normal sessions actual calls5/3/0/3/16, four guard-only no-child events preserve the unchanged4,815,306,368-byte gate. For final16calls a separate `run_normal_sweep_cooldown.py` adds only8seconds before each new launch and metadata; original controller/native supervisor/requests unchanged, verified two-line diff. Added wait is orchestration only, no audio gap. Session05complete796.640s atHK19:45:02–19:58:18; total session wall1085.811s excludes intersession resource/user-interaction idle time. Do not restart successful outputs or call elapsed wall span continuous model compute. Earlier8/27partial status below is history, superseded by completed results.

Normal ZIP `sweep-normal-audio.zip`,120,897,758bytes SHA `ab34370f71a6da9a61e82ced060781e0ce5d2779ac1c411f553971e9c90d266b`; final result `sweep-normal-result.json`, audit `testing/independent-normal/independent-generated-normal-sweep-complete-verification.json`, original partial andguard receipts preserved. Paired HTML/CSV now24complete results, HTTP200 and original served bytes confirmed by `normal-comparison-http-final.json`. Old soft outputs/ZIP preserved; localhost8781readonlyhelper24912 retained, product3001not operated. User should compare samecap/take across references then choose next length/ref experiment; do not infer best cap from durations alone. AudioQualityV1 stillin_progress/SFXpaused/no commit/push. Details: [normal supplement](records/2026-10-12-audio-quality-v1-normal-reference-length-comparison.md).

Normal-final three receipts passed: old96/224/782/10/legacy media/tea101/soft235/original17SHA unchanged;31native(27success+4no-childguard)/12full/5sessions bound,15runtimechecks true. No models/native supervisors/original orcooldown batch/watch/3product or2batchlocks/STOP remain; HEAD/indexempty/shareddirty retained,3001absent,8781owned24912/HTTP200/24audio. `normal-final-protection.json`, `normal-final-original-backend-files.json`, `normal-final-runtime.json` preserve oldstart/partial receipts. Final GMS4,772,741,120bytes is below a fresh-generation gate: informational only, current sweep is complete and needs no model restart; future tasks still require fresh guard. GPU600used/5395freeMiB.

## Historical checkpoint — 2026-10-12 normal memory wait, now resolved

User requests ordinary female normal_zh also at80/160/240/320Han,3full rounds each, same320Han/359-char script and all other model parameters as completed soft, to compare reference conditions. Root+independent27-job pair audit passed: only original normal WAV/corresponding natural prompt/voice identity/output metadata changed. Fixed b228 engine, steps800/cfg2/temp1/timesteps10/GPU0/low-vram, seeds7911/12/13, local full stops, complete chunks/no crop/extra gap/ASR/API. Normal original reference SHA ce44…ad18, prompt “晚上好，欢迎回家。室温已根据您的喜好，提前三十分钟调至二十六摄氏度。” Reference package includes original timing/level/prompt differences, so do not claim isolated pure-timbre causality.

Current actual work8/27 native successes, all exit0; 2/12 full previews cap80 take1=76.96s /take2=73.92s. Remaining19sources/10fulls are ungenerated. Sessions01/02/03 actual calls5/3/0;3guard-only receipts have no model child and do not count as TTS/quality retry. Memory oscillates around unchanged4,815,306,368-byte gate; fresh5.423GB enabled checked resume, later actual4.634GB blocked before launch. User has been asked to free~1GB. Do not reduce guard/params, restart successful jobs or call this complete. No actual model failure, ASR/API/automatic quality retry.

Root remains `I:/AI/asmr-director-length-sweep/2026-10-11-coarse` (frozen directory date, task local date2026-10-12). `sweep-normal-manifest.json` +27canonical requests are immutable. After fresh actual guard passes run `python -S 'I:\AI\asmr-director-length-sweep\2026-10-11-coarse\run_sweep.py' 'I:\AI\asmr-director-length-sweep\2026-10-11-coarse\sweep-normal-manifest.json'`; skips8verified successes, new receipt for guard-only retries, preserves all evidence. Check locks/STOP ownership before any cleanup. Final ZIP boundary remains manually recoverable if ZIP exists without result.

New matched listening page `http://127.0.0.1:8781/compare-normal-soft.html` (HTTP200),24players/12pair groups, currently14complete audio sources and10pending; ordinary/soft side by side, one playing at a time, no autoload/autoplay. Build script `build_normal_soft_comparison.py` only updates new compare HTML/CSV; rerun after all normal results. Old soft audio/HTML/ZIP/request/evidence unchanged. Existing read-only server24912 retained; product3001 untouched. `open_in_codex` returned queued. Normal-start production/tea101/original17 protection passed;235oldsoftfiles frozen in `normal-start-baseline.json`. Record: [normal-reference comparison](records/2026-10-12-audio-quality-v1-normal-reference-length-comparison.md). After finishing all27native/12full, run separate `testing/independent-normal/audit_generated_normal_sweep.py --complete`, verify39WAV42entryZIP/24comparisonresults, final old-file/runtime protection, then deliver. HEAD e06f8ca/indexempty/shared dirty retained; no commit/push. AudioQualityV1 in_progress, SFXpaused.

## Earlier completed soft sweep — 2026-10-11; listening pending

The prepared sweep below has now actually completed after user said “开始生成”. Fresh GMS 8,090,648,576 bytes passed the unchanged 4,815,306,368-byte guard; no conflicting processes/locks/STOP. Soft reference only: 27 actual native calls all exit0, 12 full previews, session01 wall750.297s (Hong Kong 20:14:41–20:27:12). Independent final audit passed actual recipes/commands/reference and EXE SHA/strict serialization/all original PCM/ZIP42 entries with39 WAV/CSV/index/result bindings. No TTS retries, ASR, split API, cropping, gain/speed/pitch change or product adoption. Spoken transcript and listening approval remain pending; do not infer universal 320-Han quality upper bound.

Full preview seconds in paired seed order7911/12/13: cap80 60.32/64.80/63.68; cap160 57.28/60.80/54.40; cap240 60.80/62.88/61.92; cap320 57.92/60.32/61.76. Cap240 first segments are45.76/48.96/47.04s; 80-Han tails use the same recipe as cap80 final segment. Cap320 has one continuous native source each; complete preview PCM is retained.

Generation-final protection and14runtime checks passed: old96/224/782/10, adopted/delivery media, tea101 and original17 backend SHA unchanged; no model/native supervisor/batch/watch processes or product/batch locks/STOP. HEAD e06f8ca/index empty/shared dirty retained. Fresh GMS9,432,137,728bytes, GPU611used/5384freeMiB. 3001 remains absent; retain the owned8781 listening helper for review. Three `*-generation-final.json` receipts are in the experiment root. `generation-audit-compatibility-repair.json` separately preserves a Python str.removesuffix auditor error; compatibility slicing repair resumed runtime only, no model retry or old receipt rewrite. No commit/push.

Listen/download at `http://127.0.0.1:8781/试听目录-soft.html`; a new hidden read-only Python helper PID24912 serves only this experiment on127.0.0.1. Page has12 players/27 source links and HTTP200; served page/audio bytes verified, `open_in_codex` returned queued. Product3001 was absent before and was not operated. Offline directory, CSV, original text and `sweep-soft-audio.zip` are in the existing coarse root; ZIP85,496,432bytes SHA `ede662b97ca0ebea6db734679dedc30415e14ce9a67684318ae241b731b0c14f`. Evidence: `sweep-soft-session01.json`, `sweep-soft-result.json`, `testing/independent/independent-generated-sweep-complete-verification.json`, `listening-page-verification.json`, and `listening-server.json`. Do not restart a completed sweep; await user listening feedback, then narrow the usable/bad interval or extend beyond320 if all remain usable. Keep all three outcomes per cap.

## Historical preparation — 2026-10-11 sentence-length coarse sweep; memory wait resolved

User requested one new script, increasing length caps, local full-stop splitting without an API, three full-script rounds per cap, then binary search after listening. Prepared `I:/AI/asmr-director-length-sweep/2026-10-11-coarse/sweep-soft-manifest.json`: same 320 Han / 359-character / 16-sentence script, caps80/160/240/320 Han, complete-sentence lengths80×4 /160×2 /240+80 /320, paired seeds7911/12/13. Default soft reference was disclosed. Preparation snapshot had **0 real TTS/ASR/new audio**; root GMS3,598,942,208bytes and independent4,332,183,552bytes both failed the unchanged guard. This historical memory wait is resolved by the completed generation above. No polling or guard bypass. Independent no-model controls and preparation-final protection passed; snapshots remain separately preserved.

Use the fixed b228 isolated EXE and original references for all caps, True Combined / cfg2 / temp1 / timesteps10 / steps800 / GPU0 / low-vram. No API, future-text padding, prefix extraction, prior-output reference chaining, speed/pitch/gain change or platform adoption. Full previews concatenate every source PCM byte with zero added gap. The 240-cap 80-Han tail matches the 80-cap final chunk recipe in each seed; identical audio hashes are allowed. Judge the actual 240-Han first chunk for that limit. All-usable 320 would not establish a global upper bound.

The historical execution command is `python -S 'I:\AI\asmr-director-length-sweep\2026-10-11-coarse\run_sweep.py' 'I:\AI\asmr-director-length-sweep\2026-10-11-coarse\sweep-soft-manifest.json'`; all jobs are now complete, so no generation is required. Native300s/session1800s bounds, owned locks, STOP cancellation and checked checkpoints remain available. Do not clear stop/locks without reading cause and confirming owned children exited. Actual failed calls need review; only guard/cancel-before-launch can resume with preserved receipts. If interrupted after ZIP creation but before final result, existing ZIP needs manual verification before recovery; automatic checkpoint claims apply to checked native jobs, not every finalization boundary. Original product files/shared dirty work remain unchanged, no commit/push. Details: [coarse sweep record](records/2026-10-11-audio-quality-v1-sentence-length-coarse-sweep.md).

## Earlier direction — 2026-10-11 listening feedback and generation clarification

User has now listened to full tea outputs normal50.24s/soft46.40s: slight higher timbre near end, stronger in soft with gradually emerging faint electrical noise; whole generation usually somewhat fast, but much better than earlier assumptions. Record the user's direction: prefer moderate chunks bounded by approximate character length and natural semantic boundaries, keeping each complete generated chunk; avoid assuming two tiny sentences require splitting. This is a direction for AudioQualityV1, not a proven universal safe length or implemented product change. Do not automatically keep only a tiny prefix in future comparison recipes unless that method is explicitly intended; current production target+context/crop remains unchanged this turn. No new threshold chosen, no TTS/ASR/code/service/audio change/commit/push.

Clarify chronology when answering: Oct8 320-char deep-night copy was four78/87/80/75-char clip outputs kept whole and concatenated at zero added waits. Oct9/10 258-char tea formal audition was ten semantic targets, native146–186 chars target+followingcontext/padding (last32), ellipsis/prompt punctuation preprocessing, ASR-safe target audio extraction then waits/concatenation. Oct11 latest tea258 was single whole-text True Combined/naturalpunctuation/fullWAV, no prefix extraction or stitching. Prior explanation failed to distinguish these rounds; correct it rather than describing formal tea as direct full-chunk output. “No pitch/speed processing” does not mean “no cropping.”

“Isolated engine” means a separate local EXE to fix final long AudioVAE CUDA COPY grid capacity, using same VoxCPM2 BaseLM Q8_0/Acoustic F16 weights and originals. Product EXE/provider/17 original build files were preserved, not replaced or deployed. New EXE also links Aug30 cached components vs originalAug25; old/new same-seed shortWAVs differ, so do not claim identical behavior or pitch/noise fix. Both long tea outputs cross old ~43.68s copy boundary and decode successfully. Read [feedback/clarification record](records/2026-10-11-audio-quality-v1-listening-feedback-and-generation-clarification.md). Previous “listening pending” below is the generation-time snapshot, superseded by this subjective feedback; objective transcript/pitch/noise verification not performed.

## Resume here — 2026-10-11 two tea whole-text comparisons completed

User reports mild pitch/timbre rise in normal night-rain, stronger in soft reference; requests word counts and whole258-character《雨后清晨》once each ordinary female/soft. Evidence `I:/AI/asmr-director-whole-script-compare/2026-10-11-tea`: counts night150Han/166chars, tea228/258; formal final10unit actualinput146/146/148/153/156/164/170/180/186/32 chars, targets26/24/23/24/24/27/26/16/36/32. Include punctuation and padding in nativeinput counts, not exterior file newline. Soft originalRMS−35.30dBFS vs normal−30.05, difference−5.24dB; wholeclipHan/time3.91 vs3.49 includes pauses and is not measured articulationrate/causalproof.

Isolated `decoder-fallback/voxcpm2-cli-copy-fallback.exe` SHA`b2288e8b4e41b6d6ed97336e31aa9b36beddb561879d8207afc03a9d46073347` uses original-shape/stride genericCOPY only when transposed optimized ushortgrid overflows;6 small probes bitexact,4 actualfallback. Original productECB/17source-object-lib-exe files unchanged afterbuild. This relinks existingAug30cachedcomponents vs productAug25: short compatibility actually tested and NOT bitexact, normal old34.56→new32.64s, soft26.72→25.92s, file+PCM differ with same original text/ref/seed7811/parameters. `short-compatibility-independent-comparison.json`4+2×24 checks pass while bitExactCompatibilityfalse; no single-causeCOPY or pitch/speed/content conclusion. Keep these new shortWAVs as same-engine baseline; no productionprovider swap. Original decoder bound at273patch/43.68s, not fixedcharlimit. Buildreceipt preserves rc.exePATH failure and repairedlink success.

Actual order compat-normal → compat-soft-guard2 → tea-normal-guard2 → tea-soft, allrealexit0/ownedlockreleased, each300secmax serialfresh4,815,306,368-byte GMSguard. Two original requests softcompat/normaltea had guard-onlyblocked/modelStartedfalse receipts retained, uniqueguard2 requests onlychangeevidencenames, no qualityretry. Memory initial2.792GB thenfluctuated; actualGMS later5.499GB passes beforefirstchild, not assuming userreply. `memory-interface-audit.json` cannotprovefixedWMI/GMSdifference; alwayssupervisorfreshGMSguard, no thresholdlowering. Tea exact258/naturalpunctuation/eachoriginalfixedreferenceWAV+exactoriginalprompt TrueCombined,pairedseed7811/CFG2/temp1/timesteps10/max420/gpu0/low-vram. Normal complete50.24s/2411520frames/314patches SHA`22074f878b72b21806b21b065f82fe6cb081fbdb814607849b402b5b592fa0be`; soft46.40s/2227200/290 SHA`be83fc5badb5e937d86bfe57eea9c2541d24f6c8a5344a68c3dd0d36241e14d5`. Bothfull48kmonoPCM16, threeactualCOPYfallbacklogs each grid_y75360/69600, patchesbelowstepcapbutnotassertingEOSreason. `whole-tea-compare-result.json`+two-WAV ZIP hashverified, independent11summarychecksPASS. Actual4TTS,total157.501ssupervisorwall (notconversationwall),0ASR/crop/stitch/shorten/gain/tempo/pitch/adoption. Listening/transcript/pitchapprovalpending. Preparationfinals retained, separate watch/original-backend/runtime-after-run-final reports allPASS:96/224/782/10+20prioradopted+6/5/19historygroups0change,17originalsource/objects/libs/exes0change,runtime19checkstrue.0allvoxcpm2*.exe/0supervisor/0watch/3locksabsent,3001initial/finalabsent,HEADsame/indexempty.08:52:40UTCfreshGMScommit5,287,243,776bytes/GPU648used+5347freeMiB.No serviceactions/productionsourcechange/commit/push,AudioQualityV1in_progress/SFXpaused. Read [record](records/2026-10-11-audio-quality-v1-tea-whole-compare.md). Earlier blocks are historical.

## Resume here — 2026-10-11 six whole-text reference/seed comparisons completed

User heard yesterday's166-character night-rain output as fast/slightly higher pitch, then explicitly requested three more with that reference plus three ordinary-female takes. Keep that same166 text; no need to resolve the historical320-copy ambiguity for this request. New evidence `I:/AI/asmr-director-old-method-compare/2026-10-11-six-takes` contains soft_zh01/02/03 WAV26.72/26.72/27.84s, normal_zh01/02/03 WAV34.56/32.32/32.32s. Seeds7811/7812/7813 paired across voices; same currentAug25 VoxCPM2/True Combined/natural target+reference punctuation/CFG2/temp1/timesteps10/max420/gpu0/low-vram. All six actual single calls exit0, different completeWAVSHA, full48kmonoPCM16 and eachowner lock released; no automatic retries/cropping/stitching/pitch/speed/loudness changes/ASR/platform publication. `six-takes-result.json` binds unchanged files and a six-WAV ZIP with extracted-byteSHA checks. Reports total186.344s supervisor wall and180.48s audio, not wholeconversation wall.

Independent static/method and final6×21+5 checks pass. Normal reference is original normal-16k-s16.wav8.6s; prompt trim retains「晚上好，欢迎回家。室温已根据您的喜好，提前三十分钟调至二十六摄氏度。」. Formal product reference preprocessing turns punctuation intoASCIIspaces with trailing space; actual normalizedref+WAVidentity matches prior formal sources. Formal previous two texts use target+followingcontext (max16clauses/500chars, actual146–186nonfinalinput), nonfinalunit all clauseends ellipses, finalunit natural, ASR safe prefix extraction and ordered waits/concat. Nonfinal maxsteps600, final220/215; basicCFG/temp/timesteps/gpu/lowvramsame. Source `clip` is only the low-levelnative label; actual outerflow long_text remains real. Both flows use fixed originals, never prior generated takes as next references. Intent to reduce later drift is not listening approval; no objectivepitch estimate or fulltranscriptASR this round.

Fresh96/224/782/10 baseline also protects20prioradopted and6standard-output/copy/projectfiles plus5yesterdaycomparison WAV/request/receipt/copies. Initial3001absent; no service restart/stop. Six supervised calls serial300smax with fresh4,815,306,368-byte committedmemoryguard; initial5,546,717,184bytespassed. No production changes/build/commit/push; otherconversation work preserved, AudioQualityV1in_progress/SFXpaused. Read [record](records/2026-10-11-audio-quality-v1-six-whole-voice-comparisons.md). Earlier runtime/optionalcopy-state snapshots below are historical.

## Resume here — 2026-10-10 old whole-text comparison and restored copy

User disliked the latest auditions and asked to recover old copy and retry the method associated with later higher pitch/faster speech. Two texts recovered: recent Oct8 `I:/AI/asmr-director-two-long-voices/2026-10-08/script.txt`320 characters「你回来啦…晚安，今晚安心休息。」(actual delivery was four clip segments per voice; whole native attempt failed final AudioVAE CUDA grid assertion), and older Aug12 166-character「夜已经很深了…直到困意自然地靠近。」(strong historical whole-text failure-method evidence). An optional copy-choice question is unanswered; do not assert the older experiment is the recent same-script audition. Root stated the older successful night-rain assumption and completed only that one new comparison.

Evidence `I:/AI/asmr-director-old-method-compare/2026-10-10`: `旧方法-夜雨陪伴-整段连续.wav`25.44s/48kHz/mono/PCM16/1221120frames, SHA`7e34920755361e87f9f53b749a60274f139777571bff444e63d63cc8cffbdb57`. Exact old166 text/reference text, soft-16k-s16 reference via both Combined inputs, seed7801/CFG2/temp1/timesteps10/max420/gpu0; current Aug25 executable and added low-vram are disclosed differences. Single continuous native call, natural punctuation, no semantic padding/extraction/stitch/pitch/speed processing/ASR/platform publication. Actual PID3444 exit0,26.453s, owned generation lock released. Independent read-only mode/WAV audit and reviewed18-check proof pass. First proof used absent oldcfg_value, corrected to cfg with first receipt retained; not a model failure. New output is byte-identical to the WAV currently at the old path, but that does not independently prove August original bytes. Listening/content verification remains pending.

Fresh baseline96candidates/224assets/782history/10refs protects the prior20adopted sources plus6final-audio/project/copy files. This run does not add production assets. Initial3001 has no listener (old8088 absent); no service restart/stop, model retries, source/build/commit/push. Existing CLI `--cpu` moves all custom acoustic components toCPU; no VAE-only CPU/chunked-final-decode flag. True Combined bypasses stream and low-vram still uses full final decode; do not blindly rerun320CUDA because memory is available or claim CPU full-copy capacity was tested. ParentAudioQualityV1 remainsin_progress/SFXpaused. Read [record](records/2026-10-10-audio-quality-v1-old-whole-generation-comparison.md); earlier server/PID descriptions below are historical snapshots.

## Resume here — 2026-10-10 formal two-script auditions completed

The user requested two fresh scripts after clarifying yesterday's outputs were four manual `clip` segments, not formal long-generation extraction. This round uses VoxCPM2/`with_reference_text`/`long_text`, actual `semantic_unit=true` clips and `project_segments` plans. The target plus following context is bounded to16 clauses/500 characters; nonfinal clause endings become ellipses and use existing neutral padding if needed, while the final unit ends naturally without padding. Adopt only formally passed/complete, provenance-bound safe crops; never auto-adopt review/full-source output or fall back to clip mode. Evidence root was frozen as `I:/AI/asmr-director-standard-two-scripts/2026-10-09`, but actual work crossed Hong Kong midnight into10-10.

Normal `normal_zh`: project `asmr_20261009_160227`「雨后清晨喝茶·普通女生」,258 characters/228 Han,10 passed adopted units, native overall-preview download62.280020833s at `普通女生-雨后清晨喝茶.wav`. `normal-gate-summary.json` and `normal-final-preview-verification.json` verify all formal bindings plus exact PCM/WAV bytes and standard waits, with no omissions/repeats/extra audio. `normal-project.final.json`/`normal-preview.png` provide system export/UI proof. Unit8 first attempt and local regeneration both stayed review due continuation续→蓄; retain both unadopted candidates. Only move unit8's final clause to unit9, preserve exact whole text/punctuation and units1–7/10 context/fingerprints/adoptions, then regenerate8/9; both passed. Boundary/UI proofs are saved. Passed warnings remain for units3/9/10 (耳→儿,续→蓄 and轻→清,轻→清;95.0/93.75/96.5517%); passing is not listening-quality acceptance.

Shota02: catalog「正太音2」`user-dd2a4e32-e72d-4e80-bf7d-96611831b52b`, project `asmr_20261009_163920`「末世归家的生日礼物·正太02」,282 characters/252 Han,10 formally passed adopted units; native overall WAV `正太02-末世归家的生日礼物.wav`74.22s, SHA256 `0a615e4540b7d60a351278ecec7bfd6463530e78c3cd9a6f9ab6ca9b335e1dea`. Unit1 originally review with3 differences (门外→弯弯/啦→了); new seed passed94.7368% with啦→了 retained. Unit6 review on short continuation戴→带; only move its last clause「你一直都记得。」to7, preserving whole text/punctuation and units1–5/8–10 context/input/fingerprints, then regenerate6/7: both100%passed,4.33/10.42s. Old7 passed target is stale, retained unadopted. Warnings also retain4贴→接96.2963% (not a homophone) and5厂→场96.1538%. Each project has13 actual candidates: total26=20 final adopted+4 review+2 stale-target passed history, automatic quality retries0; do not call this20 model generations.

`two-final-previews-verification.json`:210 lightweight binding checks (105 each) and both exact native PCM/WAV concatenations passed, no model call or mutation. Normal duration/SHA unchanged. Both final projectJSONs/screenshots plus `final-workspace.png` exist. `browser-persistence.json` confirms actual reload→normal→shota on originaltab1, exact text and10 adopted in each project (fourtrue); final shota preview74.2s/download ready. This receipt does not cover old hot-noodle DOM fields. `watch-preservation-final.json` independently protects old70 candidate values/order and manifest header, existing audio/history/10refs-profile;70→96 candidates,52 new WAVs and212 new history files, only existing-file change is candidate manifest. No large-weight reads. Normal/shota planner112.25/120.75s estimates are not actual duration; no extra whole-WAV ASR replaced formal target extraction. Production sources were not changed or rebuilt; only lightweight synthetic verifier fixtures ran. Read [the record](records/2026-10-10-audio-quality-v1-standard-two-scripts.md).

3001 was absent; only start verified latestdist `.next-generation-oom-production`/build `jzycOB_1_hvvzeCLn6eiE` hidden-detachedNode8088, keeping I work/preview roots. OldPID2592 is now svchost: never stop by historicalPID. Guard uses4.010GB historical ASR peak+768MiB=4,815,306,368bytes; initial5.116GB passed, later4.25GB paused, user freed memory and7.402GB passed to resume normal8/9; shota prebatch6.969GB and final local3-target6.636GB passed. Three runtime windows have an approximately74s gap between first and continuation1, so no continuous-monitoring claim. Sampled highestRSS4,003,688,448bytes/GPU5372MiB/minfreeVirtual1,975,980,032bytes, no heavy-model overlap observed. `watch-runtime-final.json`9checks true:0speech/0watch workers,3locks absent,Node8088 sole3001listener/HTTP200,6historical emptyrun directories retained,HEAD unchanged/index empty. Candidate watchers also naturallyexit0 in `candidate-watch-stop-confirmation.json`; no model/service kill.212 added historyfiles=26traces×8+4review failure.json, not unknown extra retry.

`final-twenty-unit-gate.json` confirms20targets=14matched+6different but existing-threshold passed, all26candidate/WAV identities retained and15earlier adopted assets remain the same after boundary moves. `watch-delta-final-reviewed.json`19checks true:96candidates/224assets/782history/10refs-profile,26candidate↔26trace identities,26unique actualseeds, fixedreference pervoice,52WAV=26candidate+26group,20finalpassed completeadopted+6retainedunadopted. The first `watch-delta-final.json` false was a temporary auditor comparing the entire stored-plan wrapper with the inner result.plan; retained firstreceipt, corrected innerplan comparison plus independent project/clip/source/context bindings, reviewedpassed. No audio/candidate/production mutation, not a model failure.

Selected20 reportedpipeline sum2605.810s, native749.894s/CPU ASR1854.680s; all26pipeline sum3307.008s (not exact observedwallclock). CPU ASR dominated this task. Follow-up only after listening: short continuation续/蓄 or戴/带 can still fail strict90%locating; current workaround moved valid semantic boundaries with exact text, no production threshold change. Future fixes must keep real quiet/independent left-right/final target guards. Preserve all foreign/shared dirty work; no commit/push this turn. This audition production/download task is complete; AudioQualityV1 stays in_progress/SFX paused, listening acceptance and historical whole-script CUDA grid limit unresolved.

## Resume here — 2026-10-08 two long voice auditions

Generated through the existing3001 UI: ordinary female `normal_zh` and catalog「正太音2」`user-dd2a4e32-e72d-4e80-bf7d-96611831b52b`, same320-character Chinese night-companion script. A direct whole-script normal attempt failed in final AudioVAE CUDA decode at `cpy.cu:228 grid_y < USHRT_MAX`; no WAV/candidate and no proven OOM. The native long-output limit is still unresolved. Existing serial batch + adopted-voice preview provided a working path: four78/87/80/75-character clips per voice, all adopted in two new projects with gap0, yielding69.92s and75.04s WAV downloads. Do not auto-regenerate an entire long clip on this machine based on the theoretical96s steps cap.

Projects: `asmr_20261008_134758`「长语音试听·普通女生」 and `asmr_20261008_135931`「长语音试听·正太02」. Evidence/output root `I:/AI/asmr-director-two-long-voices/2026-10-08`: `普通女生-深夜陪伴.wav`, `正太02-深夜陪伴.wav`, `script.txt`, two final projectJSONs, screenshots and strict concat receipts. Both finalWAVs exactly preserve the4 adopted sources in order; no appended speech, model crop, added wait or spatial processing.8 new candidates/8 assets/32 success tracefiles plus3 first-failure files; all old62 candidates/164 assets/535 historical files/10 reference-profile files protected. Original hot-noodle project keeps20 voices/10 adopted/1 pending/9 unadopted and all30 textarea values. Global voice selection/generation mode changed for this task. Both new projects survive reload/switching.

Final independent offline large-v3 CPU/int8 ASR completed both WAVs in99.49s, with one model load in the successful run and unchanged WAV SHA. Normal similarity99.096%/ordered coverage98.917%, shota98.917%/98.917%; both reach exact ending「晚安今晚安心休息」with no body/end truncation indication. Minor differences are preserved in `final-asr-summary.json`; do not assume all differences are recognizer errors. The existing short-clip helper marks the277-character full transcript uncertain at3 cumulative edits versus its fixed2-edit cap; this is a diagnostic, not a failed long output, and no threshold/candidate metadata was altered. The first verifier actually ran and stopped at46.97s on Windows checkpoint replace denial; it remains under `asr-attempt-1`. A bounded sharing retry and read-lock reproduction fixed the temporary verifier, with no production change. Successful supervisor19116/child16152 have exited, no model/3 locks remain. Read [the record](records/2026-10-08-audio-quality-v1-two-long-voices.md).3001 remains hiddenNode2592, build `jzycOB_1_hvvzeCLn6eiE`/`.next-generation-oom-production`; no restart, production edit, commit or push. Parent AudioQualityV1 remains in_progress/SFX paused; listening and timbre consistency are user judgments.

## Resume here — 2026-10-08 actual single-generation retry succeeded

User authorized anotherattempt.3001 wasalreadyabsent/no locks/native; onlystartedverifiedbuild, noStop-Process orpolicybypass. Currenthidden-detachedNode2592/`.next-generation-oom-production`/build `jzycOB_1_hvvzeCLn6eiE`,HTTP200/buildmarkerchecked. PriorCUDAallocationerrorfix isnowdeployed. OriginalUIrow10/normal_zh/combined/longtext/textcontext unchanged; onegeneration succeeded, candidate `vox_c610ae7101a94c119b7035ad9bf8131e`,3.9s/crop0.00–3.90/90.9%ordinary90%match, only啦→了; source20.48s/20.5UIseconds. Trace `dbebef70-3859-4c34-848e-b1502e6af3c1` performance92978ms/native24768ms/automaticQualityRetries0. Noadoption/listening; old4.3/22.4candidates retained, refresh/newresult/all50input/title/10adopted/1pending/9unadopted unchanged.62candidates/164assets/535history: exact1newcandidate/2WAV/8tracefilesincludingperformance, olddata/reference/profile SHAprotection andnoactiveVox/ASR/3locks/bothownscratch checks pass. Evidence `I:/AI/asmr-director-generation-retry/2026-10-08`,screenshot `generation-success.png`; read [record](records/2026-10-08-audio-quality-v1-generation-retry.md). SampledRSS3.518GB differsfromWindowsASRhistoricalpeak4.010GB; minfreeVirtual2.596GB/GPUusedsamplepeak4140MiB,noOOM. Parentin_progress/SFXpaused/no commitpush. Thissupersedes historicalnot-deployedbelow; earlierfast-failcause remainsunknown, listeningmanualadoptionpending.

## Resume here — 2026-10-08 generation VRAM diagnosis; new build not deployed

3001 remainsPID24036/build `KCxT0NZBLvlLRQ-bSZXj1`. User's16:40:00.951 failure explicitly has cudaMalloc failed: out of memory requesting757.27MiB during referenceAudioVAE encode graph reservation;16:40:53.402 exit3221226505 has noexplicitOOM, causeunconfirmed. Application event window has nomatch. PostexitRTX3060Laptop6GiB/free5064MiB is notfailedpeak. Source-only3-lineproviderfix classifies bounded same-line cudaMalloc/cudaMallocAsync failed:outofmemory as explicitVRAM503, preserving oldclassifiers/cancel/locks/diagnostics/references and noautomaticretry.7newregressions/provider+session54pass/finalfullTypeScript/2-fileESLint/build/11staticchecks pass. Freshdist `.next-generation-oom-production`, build `jzycOB_1_hvvzeCLn6eiE`, **not deployed**: automaticapproval blocked identity-checked Stop-Process/Start-Process command beforeexecution; do notbypass. Oldservice stilllive; noactualTTS/ASR/newaudio/candidate/adoption. Evidence `I:/AI/asmr-director-generation-failure/2026-10-08`; read [record](records/2026-10-08-audio-quality-v1-generation-vram-diagnosis.md). Parentin_progress/SFXpaused/no commitpush. Below successfulrecheck remainscurrent; genericgenerationmessagewillpersistuntilnormaldeployment, and realgenerationrecovery isunverified.

## Resume here — 2026-10-08 recheck service connection recovered

User saw UI default recheck failure. Fresh evidence:3001 had no listener, oldNode24328/PTY66711 absent, manifest still60 and no new trace/ASR worker; old candidate/raw source preserved. Do not label this as phonetic rejection or OOM; old process exit reason is unconfirmed. Restore original3001 with hidden independent Node and persistent stdout/stderr. Minimal sharedStudioApp handler separates failed fetch from invalid/unreadable response, preserving valid422/503 error text, cancellation and late-result guards.20mock recheck regressions/fullTypeScript/2-fileESLint/productionbuild pass;50DOM fields/title/timeline/currentrow10 survive reload, old network error cleared.

Current3001/PID24036, `.next-recheck-connection-production`, BUILD_ID `KCxT0NZBLvlLRQ-bSZXj1`, hidden detached launch (no owned PTY). I evidence root `I:/AI/asmr-director-recheck-failure/2026-10-08`; `start-final-3001.ps1` restarts only if3001 is free, explicitly overrides unrelated dist and keeps prior accepted-preview temp root. SharedNext configs restored. After tests/build leave, committed-memory guard passed; originalUI ran one source-only22.4s recheck with300s deadline, noTTS/auto-adoption. Actual result **passed**: new`vox_1d169d20af8a4221a5ee235ecd6933f4`,4.3s crop0.48–4.78s,complete/phonetic_substitutions, literal81.8%/pinyin95.5%, actualquiet/left/right/final/clauses checks passed. Old22.4s candidate is nowcandidate2, source list has2 complete22.4s copies. Refresh retains newresult and all50input/title/timeline/currentrow10,10adopted/1pending/9unadopted. `browser-success.json`/`recheck-success.png` provide realmode UI proof; user listening/adoption pending. This supersedes the previous pending-ASR snapshot below, **not** its still-unmeasured embedding status.

Old60/160/512 baseline and exactsourceSHA are saved; strict audit must allow only thisactualnewcandidate/twoWAVs/seven-tracefiles and preserve oldrecords. SharedStudioApp remainder is byte-for-byte protected through exacttwo-change reconstruction; preserve other conversations/previouspreview/pinyin work. Watcher missed the model run (`not_observed`), so noactualRSSpeak or precise outsidewallclock claim. ParentAudioQualityV1 staysin_progress/SFXpaused, no commit/push. Read [record](records/2026-10-08-audio-quality-v1-recheck-connection.md); below entries describe historical verification/runtime states.

## Resume here — 2026-10-07 local pinyin tolerance; actual ASR pending memory

User authorized local text alignment/pinyin tolerance and asked whether embedding was tested. It was not previously tested; this turn's official MiniLM int8 ONNX preparation timed out before loading, all28 fixture cosine values null. No inference/accuracy conclusion, Flash API or embedding integration. Retain `embedding/embedding-attempt-verification.json` under `I:/AI/asmr-director-phonetic-review/2026-10-07` as a failed preparation receipt.

New `phonetic_substitutions` only refines crop validation after the existing source90% locator. Ordinary90%/conditional85% remain. At least10 characters/max2 same-position differences; identical syllable/tone cost0, at most1 tone difference backed by exact source character cost.25, clause-ending neutral啦la5↔了le5 cost.25; weighted pinyin score≥.95. Protect negations/numerals and reject inserts/deletes/swaps/repeats/unsupported near sounds. Optional dictionary failure conservatively retains old behavior. Real160ms quiet/80ms each-side cut, independent left/right/final recognition, transcript-word agreement, clauses/timestamps/internal pauses remain mandatory. No following speech or exact leading-hmm bridge cannot use this path. TS binds all public text/source/word evidence and scores; unresolved traditional/simplified normalization is rejected. UI separates literal score from pinyin rule score, explains differing characters and keeps manual Adopt.

Current user-reordered row10 is `来~~，面来啦！汤也喝一点，暖胃。`, followed by row11 `今天是不是又加班了？眼睛都红红的。`. Old22.4s candidate `vox_4e1b84066347486ca3ed765154b4281b` remains, raw trace31dc4f86-a66a-4266-88e8-bef671d71c0f. Source prefix91% passes old locating; crop81.8% rejected before this patch. Deterministic new-rule example scores95.45% pinyin, while literal81.8% stays visible; this is not actual saved-audio success. Python110mock/initialTS172/final5-file98compatible tests (overlap), independent29mock, fullTypeScript/9-filefinalESLint/native-Dbuild passed. Browser reload keeps title/50fields/timeline/current selection,10adopted/1pending/9generated-unadopted; old recognition view/recheck enabled. New phonetic metadata rendering is unit-tested, not verified on a real newly-created candidate.

**Actual ASR was not started**: final guard receipt records3,965,165,568 free virtual bytes below3,470,000,000 historical peak＋768MiB headroom. No TTS/recheck request, auto-adoption or candidate/material additions. When enough memory is available, click current row10 candidate1's **重新识别** once; keep the300s deadline/cancellation, verify real quiet/left/right/final evidence and append new result while preserving old source. Do not claim the existing old warning changed merely because the code deployed.

Latest3001/PID24328, owned terminal66711, `.next-phonetic-review-production`, BUILD_ID `Jye0tEJ_csWpN5S-HqM6I`. Explicitly override unrelated `.env.local` dist, heap1536MiB and TEMP/TMP under this evidence root. Preview temp root remains previous accepted-preview path. Old19636 stopped only after clean-runtime check, configs restored afterbuild. Strict final preservation receipt must cover160assets/512original files/60candidates,5refs/profile/Hinput,33foreignfiles/17shared slices/4configs and previous17preview sources/3docs/3shared slices. HEAD unchanged/index empty/no commit or push this turn. Fixed Audio Quality V1 parent remains in_progress, SFX paused; preserve all other conversations' edits and current row order. Read [record](records/2026-10-07-audio-quality-v1-phonetic-recognition.md) / [Chinese contract](superpowers/specs/2026-10-07-voice-recognition-phonetic-tolerance.zh.md). Prior entries below are historical runtime snapshots.

## Resume here — 2026-10-07 adopted-voice preview and row ordering

Added a compact preview bar below script batch actions: concatenate currently adopted local voice WAVs in row order, preserve each clip's following wait, skip pending/unadopted rows, play and natively download the same PCM16/48kHz/stereo WAV. It keeps complete source audio and does not apply other tracks/spatial settings or call models. POST `/api/assets/voice-preview` prepares; repeated GET/HEAD supports Range, `download=1` attachment and DELETE retirement. Bounds:2,000 clips,128MiB/10min source,20min total,120s serial preparation,three sessions/30min TTL with stream leases. Source/order/adoption edits discard preview, including undo to an old fingerprint; late responses, cancellation, StrictMode reattach and pagehide are covered.

Each voice row has compact up/down controls. Adjacent complete clips and their waits move together, with audio/adoption/IDs/storyboard association retained; affected voice times reflow using adopted duration. Selection, saving and undo remain intact. Nonvoice tracks and emotion are preserved.112 regressions/full TypeScript/17-file ESLint/native-D final build passed; independent final17-source-SHA review is `review-post-undo.json`. Original3001 hot-noodle project has20 voices,10 adopted/2 pending/8 generated-unadopted:67.65s complete playback, native WAV download and exact final bytes verified (SHA33fb49150067e8a4b8d0fc2cd34f0d22bdb2c7bf6bc90edcaba5303ad26de797). Real move/undo/refresh retains title/all50 input values/timeline/selected10; released tokens404;390px preview has no horizontal overflow, desktop viewport restored. Final screenshots and receipts are under `I:/AI/asmr-director-accepted-preview/2026-10-07`.

Latest runtime is3001/PID19636, owned terminal52142, `.next-accepted-preview-final-production`, BUILD_ID `SSXvbu_a_TttobAxNwNAt`; explicitly override unrelated `.env.local` dist on restart. Shared Next config bytes restored after build. Preview temp root is `I:/AI/asmr-director-accepted-preview/2026-10-07/previews`, with one current playable temporary WAV. Existing assets/original recordings/candidates/references/spatial/Qwen are protected; no model tasks or persisted media additions. Shared source/config/doc edits from other conversations remain local, index empty and no commit/push requested this turn. The fixed Audio Quality V1 parent stays in progress, SFX paused. Read [the development record](records/2026-10-07-audio-quality-v1-accepted-preview-and-order.md) / [Chinese contract](superpowers/specs/2026-10-07-accepted-voice-preview-and-order.zh.md).

## Resume here — 2026-10-07 recognition release

The user explicitly authorized recording and pushing the accumulated recognition repairs/recheck since `bdfd1cc`. Publish the24 ASR code/test files, related records/bilingual specs and only the ASR/release portions of shared docs; retain all spatial/Qwen/code/config changes in the working tree. Existing real ASR/product evidence is retained, and a staged-source snapshot is independently tested/reviewed. Actual commit/push SHA and remote equality are confirmed by Git and `I:/AI/asmr-director-recognition-release/2026-10-07/release-verification.json`, not by advance claims in this commit. Read [the release record](records/2026-10-07-audio-quality-v1-recognition-release.md). Earlier “no commit/push requested” statements are historical checkpoints superseded by this authorization. The fixed Audio Quality V1 stage remains in progress, SFX paused; preserve the shared checkout and do not reset or stage unrelated work.

## Earlier — 2026-10-07 candidate recognition recheck

The user requested **重新识别** beside Adopt/Discard. This is implemented for candidates with a long-text plan and unique saved-original provenance. It performs offline serial ASR only, saves a new candidate/trace, and preserves old candidates, voice options and project adoption. Unsupported clip-mode history lacks stable candidate-to-original linkage and is disabled with a reason. POST `/api/audio-candidates/[candidateId]/recheck` accepts `{project, clipId}`; server verifies owner/ready/current context, exact per-group trace/source, shared runtime gate and a300s total deadline. Cancellation, project/clip switching and late-result guards are covered. Review results can retain full source; fatal failures/cancel do not publish. A final manifest-lock source-candidate comparison prevents publication after another tab discards the original.

8 targeted files/136 tests, related ESLint/full TypeScript and native-D production build passed. Real UI cancellation started ASR22300 and cleanly stopped it, with the original manifest57 records/bytes and all materials unchanged. A second click on saved candidate `vox_7bdb2a8f903c4f27881210ca6f85a695` succeeded: new `vox_1596288fdf3d4a0aacba093b50074519`, trace `ccd9a388-052b-47eb-8724-b0da2c4a8ccd`, final5.05s from0.52–5.57s,100% exact target,1420ms internal pause, passed/complete and no warnings. No TTS/text API, no automatic adoption. Browser now has6 candidates for clip10, with the new result first and old30.4s second. Refresh retains them; manually selected clip10 afterward. The20-paragraph project,50 DOM input values, title/timeline and normal_zh voice are identical to the fresh baseline. Desktop and390px screenshots verified the compact three-button row, viewport restored, console empty.

Formal3001 now Node PID25096, native-D `.next-candidate-recheck-production`, BUILD_ID `fC1Y4z7etgCJEEIReA6ty`, owned terminal88196; shared config bytes restored after build. Explicitly override `.env.local`'s unrelated `.next-spatial` setting on restart. Final audit permits exactly1 new candidate,2 WAVs and7 new trace files, preserving old57 records/489 original files and all references/profile/spatial/Qwen/H-drive input. Current156 assets/496 original files/58 candidates, no native tasks/locks/scratch or7863–7866 services. Evidence `I:/AI/asmr-director-candidate-recheck/2026-10-07`: `browser-verification.json`, `candidate-preservation-after-real-ui-success.json`, cancellation receipts and `recheck-final.png` / `recheck-mobile.png`. The watchdog's77.3s includes pre/post observation, not exact ASR latency. Audio Quality V1 remains in progress, SFX paused, no commit/push requested. Read [the delivery record](records/2026-10-07-audio-quality-v1-candidate-recheck.md) and [bilingual spec](superpowers/specs/2026-10-07-candidate-recognition-recheck.zh.md). Preserve all other conversations' edits below.

## Earlier — 2026-10-07 natural internal pause validation

The next user report had an exact target in both the30.4s original and trial crop, with normal continuation `来~~，`. Run `c6953f1e-bfd9-4c65-9569-0775e1537693` failed at `target_validation/uncertain_internal_pause`: the internal-pause collector incorrectly rejected gaps above1200ms, although the server already accepts recordings up to10000ms and the join recipe separately excludes samples above1200ms. Source word times show1480ms, with a measured quiet region2.47–4.27s. This is a valid natural pause, not a transcript or continuation error.

Python now records finite validated gaps up to10000ms without shortening the audio or measured interval; keep the original−1e-6ms numerical tolerance. Nonfinite values, larger negative gaps and gaps beyond the recording cap still fail. The join recipe, content thresholds, word guards, bridge and protocol shape remain unchanged. Final Python92 tests and two TS contract files/51 tests passed, with related ESLint/full TypeScript. Only Python runtime code changed, so the existing3001 build dynamically reads the repair without rebuilding/restarting.

Real offline ASR replay completed52.58s, peak RSS3,471,667,200 bytes, no watchdog stop: isolated5.05s crop (source0.52–5.57s),100% target match and actual final ASR pause1420ms. The source's1480ms is not the final recognizer's measurement. The actual JSON/WAV passed the existing service with unchanged audio bytes and `[1420]`, while10001ms/wrong pause counts were rejected422. Evidence root `I:/AI/asmr-director-internal-pause-repair/2026-10-07`: `real-original-check-final-receipt.json`, `service-final-real-internal-pause.json`, `waveform-diagnostic.json`. The final helper SHA differs from the real replay helper only because the original floating-point tolerance was restored afterward; its positive1420ms branch is unchanged, the restored branch is mocked, and no final-SHA model run is claimed (`final-helper-attestation.json`).

The user now has20 paragraphs in the hot-noodle project, having edited the following text; do not restore the earlier23-paragraph snapshot. Old review candidates remain historical and the isolated new WAV was not adopted or added to the browser project. The preceding25.76s run `b0072f48-62ee-47e4-8ef1-b12b6afdf7bf` is explicitly cancelled, not a separate transcription failure. Final fresh protection passed154 assets,489 historical originals,10 reference/profile files,11 uploads,3 backups,25 spatial files,1111 Qwen artifacts,59 model metadata entries and the H-drive MP3. Formal3001 remains PID23976/BUILD_ID `mMBc94MV0dYU8X8CKteWT`; no native tasks/locks/scratch or7863–7866 listeners. Preserve the dist override and other conversations' edits described below. Audio Quality V1 remains in progress, SFX paused, no commit/push or new roadmap stage. Read [the repair record](records/2026-10-07-audio-quality-v1-long-internal-pause.md) and [the bilingual integration contract](superpowers/specs/2026-09-08-voxcpm2-product-integration-design.zh.md).

## Earlier — 2026-10-07 exact target and continuation recognition

The user reported an exact target followed by `嗯面快好了` being rejected despite the existing text tolerance. The target has15 normalized characters and zero errors; the failing stage was strict continuation alignment. Keep the90% substitution and85%/at-least10-characters/at-most2-edit target paths unchanged. The new bridge requires an exact source target, one separately timestamped source `嗯`, at least160ms measured quiet between target end+80ms and interjection start−80ms, exact independent left and final target recognition, and strict right-side whole-word/segment prefixes. Independently recognize the complete remainder within the existing120s source/deadline bounds. The right recognizer may omit only this source-confirmed initial interjection; arbitrary extra words, merged words, homophone substitutions and missing continuation characters still fail. Do not scan later speech for an anchor.

After the user freed memory, the saved original run `7e564226-9ac0-462c-a736-38016383a316` passed a real offline large-v3 CPU/int8 replay in73.89s, peak RSS3,471,515,648 bytes, no watchdog stop. The isolated result is `I:/AI/asmr-director-continuation-repair/2026-10-07/real-original-check-final`: final4.36s WAV, coverage1, zero substitutions, complete bridge evidence and quiet proof4.27–4.62s. Its right transcript actually starts `面快好了…`; do not invent an ASR-recognized `嗯`. The original SHA remained unchanged. This is a new isolated analysis result, not an adopted candidate or a rewrite of the historical review candidate. Short-right-window diagnostics and the earlier memory-guard stop are retained in the same evidence root.

Python88 tests, six JS files/172 tests,13 related ESLint files, full TypeScript and production build passed; the final Python-only context repair needs no additional web build. The real3001 page now explains continuation failure accurately and distinguishes original/context/unadopted trial text. The user's23-paragraph hot-noodle project,33 DOM input values, title, selection10, timeline and normal_zh voice remained identical. Desktop screenshots are saved;390px DOM had no overflow, but the narrow screenshot provider shrank its rendering and is not full visual evidence. Read [the delivery record](records/2026-10-07-audio-quality-v1-continuation-recognition.md) and the [bilingual contract](superpowers/specs/2026-09-24-ending-anchor-extraction.zh.md).

Actual result replay through the existing TS schema and `analyzeVoiceGroup` passed with identical WAV bytes; five malformed-evidence cases were rejected422 without running another model. Receipts: `service-final-real-worker.json`, `preservation-final-after-real-service.json` and `runtime-final-after-real-service.json`. Final preservation confirms152 assets,10 references/profile files,11 uploads,3 profile backups,25 spatial sources,1111 Qwen artifacts,475 historical originals and the H-drive MP3 unchanged;59 Qwen model files were compared by size/mtime only.

Current formal runtime: `http://127.0.0.1:3001/`, Node PID23976, nativeD `.next-reference-asr-repair-production`, BUILD_ID `mMBc94MV0dYU8X8CKteWT`, owned terminal60216. `.env.local` still points at the other conversation's `.next-spatial`; explicitly override `ASMR_NEXT_DIST_DIR` when restarting this runtime. Do not restart stopped7863–7866 Qwen processes or start parallel model jobs. Final HTTP/build/catalog/original-reference checks passed, with no native tasks, locks or ASR scratch. All other spatial/Qwen changes and existing project/reference/original files remain protected. No commit/push requested for this repair. Audio Quality V1 remains in progress, SFX remains paused, and no new roadmap stage was created.

## Earlier — 2026-10-06 fixed-instruction and single-line Qwen extension

The user found instructions useful but voice consistency too low, then requested fixed role instructions and single-line rerolls on the same7866 page. Fixed mode defaults off, retains drafts when off, and uses one complete effective instruction per role when on; trim boundary whitespace once, preserve internal line breaks, and ignore per-line delivery. Legacy options/history remain compatible. Reroll permits changes only to the target text/effective delivery while retaining effective global settings, then creates a new job with unchanged non-target WAV/JSON bytes and actual seeds. Per-turn seed plans survive later rerolls/resume; source corruption is rejected and the same serial gate is used.

Actual fixed-mode eight-line job `faeeb20182784bdbb2b62a91ae349431` completed50.02s. Its successor `e39d7c9782f44d2881b9870c9c8e4333` completed50.10s: only`t04` regenerated with seed46, seven clips reused, global seed45/gap300ms unchanged. Both used normal_zh/正太音2, released the model, and completed in the same community worker without another restart. `logs/consistency-live-verification.json` passed342 checks: role-instruction equality, seven unchanged WAV/JSON/actual seeds/source receipts, one changed target source/seed/WAV, exact PCM/SRT, non-silent/unclipped audio,37 old dialogue-output hashes and64 protected-file hashes. `logs/consistency-unit-tests.txt` records34 passing mocked tests; frontend Node checks passed.

Actual browser checks passed for fixed-mode toggle, inactive draft behavior, legacy freshness, reload, target-only edit compatibility and boundary-whitespace normalization. The reroll result is fresh, target actual seed46 proposes47 for the next take, and other clips keep actual45/propose46. The entire50.10s audio played to ended=true with no media error; native WAV download bytes matched, reload retained fixed instructions and next seeds, and the390px layout had no overflow. Receipts: `logs/consistency-browser-verification.json`, `consistency-download-verification.json`, `consistency-studio.png` and `consistency-mobile.png`. Frontend15/15 checks passed (`logs/consistency-frontend-checks.txt`); perceptual consistency improvement remains unaccepted. The local bilingual READMEs and [delivery record](records/2026-10-06-qwen-dialogue-studio.md) include usage and provenance. Formal provider/profile remain unchanged, Audio Quality V1 remains in progress and SFX remains paused. No commit/push or automatic worker restart was added.

## Earlier — 2026-10-06 standalone Qwen dialogue studio

The user gave qualified feedback ("还行吧") on the emotion trial and requested a historical dialogue with a normal female voice and 正太音2, plus a reusable dialogue/API/cast workflow. The independent page is at `127.0.0.1:7866`, root `I:/AI/qwen3-tts-dialogue`, with bilingual READMEs and owned `start.cmd`/`stop.cmd` launchers. It supports 1–8 characters, editable dialogue and delivery directions, reference assignment, serial synthesis, partial downloads, and **继续未完成配音**. Text API credentials are read server-side from the existing project configuration and are not copied to the browser. GPU work remains in the existing community 7864 process; the new server does not import PyTorch or load another model.

Actual example **雨渡送药** is complete: job `3fc32d9e69084d629efd1ec5a5090153`, eight lines, 48.26s, `normal_zh` and 正太音2, seed45/gap300ms. Its `outputs/<jobid>` folder retains eight original WAV/JSON pairs, `combined.wav`, `dialogue.txt`, `subtitles.srt` and `manifest.json`. `logs/live-verification.json` passed 117 checks and preservation of 64 pre-existing files; `logs/unit-tests.txt` records 24 passing mocked boundary tests. A real API call generated three characters/six lines, with `logs/text-api-job-6198e86e077242d1ac8d7beaf61387c2.json` and `logs/api-three-speakers.png`. `logs/launcher-verification.json` confirms already-running startup returned normally, HTTP200 and unchanged listener PIDs. `logs/browser-verification.json` confirms actual full 48.26s playback to ended without a media error, correct stale/fresh status after editing/restoring a line, and complete job/eight lines/both voice bindings retained after reload. `logs/download-verification.json` confirms the native WAV download SHA matched the canonical combined file. Technical checks do not establish acting quality or voice similarity.

The first run and first resume stopped after two saved lines due to Windows system commit exhaustion. `logs/tts-errors.jsonl` retains the failure records. The owned 7864 worker was manually stopped/restarted to reclaim memory, then the next resume finished. Resume creates a new job only when the frozen story/bindings/options still match, verifies/copies the completed prefix unchanged, and generates the suffix; original partial jobs remain. The client uses four transport threads to avoid an SSE deadlock while GPU generation remains serial. No automatic worker restart or paging-setting change was added. If memory fails again, finish/cancel active generation before using the existing community stop/start scripts, then resume with matching settings. Model release completed after the successful run.

Read [the dialogue studio record](records/2026-10-06-qwen-dialogue-studio.md) and the bilingual local READMEs. The formal product provider/profile were not replaced, Audio Quality V1 remains in progress, SFX work remains paused, unrelated spatial changes remain protected, and no commit/push was requested for this slice. The prior whisper rejection/retry status below is unchanged.

## Earlier — 2026-10-06 community Qwen3-TTS Python adaptation

Latest slice: nine emotion/fullness candidates (joy/sadness/anger × restrained/clear/full) are saved in `I:/AI/qwen3-tts-community/outputs/emotion_20261006035420Z.json`, status complete, 82.32s total. All use soft_zh/graft/the original Chinese text/Chinese/seed44/cap512; only instructions differ. `logs/emotion-verification.json` passed: nine distinct mono 24kHz PCM16 WAVs, non-silent with zero clipped samples; ten source files and the four earlier community WAV/JSON pairs are preserved. The standalone gallery at `127.0.0.1:7865` serves `outputs/galleries/emotion_20261006035420Z`, with all nine cards, original-volume audio and reference playback. `logs/emotion-gallery-verification.json` passed HTTP200 and served WAV/reference/HTML hash checks. Its `start/stop-emotion-gallery.cmd` wrappers are available; the generation page on 7864 remains open. Cold load 9.880s, peak allocation 4.260GiB, about 880MiB overall GPU use after release and 22,546,743,296 bytes free on I. All nine clips (82.32s) passed sequential full playback in the real gallery UI; see `logs/emotion-browser-verification.json` and `logs/emotion-grid.png`. Intensity labels are instruction targets, not calibrated strengths or verified perceptual differences; user listening remains pending. Earlier whisper rejection/retry status below is preserved.

The user authorized the [community method](https://github.com/gabriele-mastrapasqua/qwen3-tts); the experiment is isolated in `I:/AI/qwen3-tts-community`, with Chinese `app.py`, `bridge.py`, `start.cmd`/`stop.cmd` and a live page at `127.0.0.1:7864`. This is a Python adaptation of xvector/TPAD/WOVR ideas, using the original official 1.7B CustomVoice weights and existing environment. The upstream C engine was not compiled or tested. A range-downloaded Base subset is about 51MiB; its official whole-file SHA is provenance, not a full-file download/hash verification. This graft uses a reference speaker embedding and Base projection/embedding fragments, without reference text or reference codec context.

Actual `graft/soft_zh` comparison is complete at `I:/AI/qwen3-tts-community/outputs/comparison_20261006_091806_551356.json`: same text/Chinese/seed42/max_new_tokens512; plain 8.80s, soft 9.36s, whisper 9.68s, about 4.17–4.20GiB peak allocation. `I:/AI/qwen3-tts-community/logs/verification.json` passed all technical checks: three mono 24kHz PCM16 WAVs are non-silent with zero clipped samples. `browser-verification.json` records full playback of all three players and model release; `runtime-check.json` records HTTP200, about 870MiB overall GPU use after release and 22,703,898,624 bytes free on I. `reference-preservation-after.json` confirms all ten protected files (profile, five WAVs, four transcripts) retained their hashes, and `original-customvoice-weight-check.json` records a fresh full-weight SHA match. These receipts and `community-three-comparison.png` are in the community `logs` directory; see the [experiment record](records/2026-10-06-qwen3-tts-local-evaluation.md). The user explicitly rejected the 9.68s whisper's perceptual result. A retry keeps graft/soft_zh/text/Chinese/cap512, changes seed42 to43 and uses an English instruction for continuous breathy whispering; `outputs/adaptation_graft_soft_zh_20261006_114933_072753.wav` is 10.72s with about 4.228GiB peak allocation. `logs/whisper-retry-verification.json` passed file checks and confirms the rejected sample plus ten source files retained their hashes. The retry receipt also records full UI playback to 0:11, model release (883MiB overall GPU use), HTTP200 and `logs/whisper-retry.png`. The new candidate awaits user listening; whisper repair and voice similarity are not established. The original 7863 page was stopped to free memory; current community identity is `I:/AI/qwen3-tts-community/server.json`, and official identity is `I:/AI/qwen3-tts/server.json`. Formal product-provider adoption has not occurred. Audio Quality V1 stays in progress, SFX model work stays paused, and unrelated spatial edits/3001 project context remain protected.

## Earlier — 2026-10-06 standalone official Qwen3-TTS listening

Latest independent experiment: [Qwen3-TTS local evaluation](records/2026-10-06-qwen3-tts-local-evaluation.md), root `I:/AI/qwen3-tts`, page `127.0.0.1:7863`, start/stop CMDs and bilingual local READMEs. The original 0.6B/1.7B CustomVoice downloads and Serena samples passed playback/WAV+JSON/model release. The added 0.6B Base download has 14 SHA-verified files. A read-only adapter now lists all five saved references from the existing ASMR profile; actual audio-plus-text clones are `soft_zh` 6.32s and 正太音2 7.52s. Separate 1.7B Serena instruction comparison generated 6.8s without instructions and 13.76s with the gentle, soft-whisper instruction, using the same text, Chinese, seed42 and max_new_tokens512. Evidence is archived at `I:/AI/qwen3-tts/logs/clone-comparison-verification.json`; browser evidence must come from its actual UI record, not generation alone.

Base cloning does not support the CustomVoice instruction API. Windows `pread` plus disabled loading warmup resolved pagefile error1455; no system paging changes or derived weights in this official-model slice. Official server identity lives in `I:/AI/qwen3-tts/server.json`;7863 is currently stopped as recorded above. The formal provider/profile and existing recordings are preserved; voice similarity and user listening acceptance remain unverified. Audio Quality V1 stays in progress and SFX model work stays paused. Preserve the spatial edits and3001 project context described below.

## Earlier — 2026-10-06 toolbar publication and conversation handoff

The user explicitly asked to record, push and hand off to another conversation. Read [the toolbar release record](records/2026-10-06-audio-quality-v1-reference-toolbar-release.md), the existing ROADMAP/PROJECT_MANAGEMENT and Git state. This publication contains only the compact reference toolbar, browser-storage explanation and matching docs. Actual commit/remote equality and fresh asset/runtime verification are in Git and `I:/AI/asmr-director-reference-toolbar-release/2026-10-06/release-verification.json`; earlier UI-uncommitted notes are superseded by this authorization.

Continue **D:/CodexWorkplace/asmr_director**, branch **codex/voxcpm2-product-generation**. Unpublished spatial source/config/docs still exist in the dirty working tree; do not stage all/reset or overwrite shared docs. The live local build includes spatial work, while this remote release excludes it. Old PID10268 was found stopped; after a fresh offline protection baseline the same `.next-reference-audio-production` / BUILD_ID `7kOAx2s2ugVKdKslbLLEY` was restored at **127.0.0.1:3001 / PID9716** in a controllable session terminal. Hidden background launch was policy-rejected; another conversation must recheck service liveness before restarting with the record's parameters. Latest HTTP/native-task status comes from the release receipt. Preserve user browser storage, references and assets; Audio Quality V1 remains in progress, SFX model work remains paused. No model/ASR run or project import during publication.

## Earlier — 2026-10-06 single reference toolbar

User rejected the remaining three rows. `voice-generation-panel.tsx` passes a144×32px selector and240×32px preview into the stable importer's toolbar slot with add/refresh; normal desktop toolbar is32px high. Below560px panel width, selector/management share the first row and preview wraps below. Actual default2025×1252 and390×900 screenshots confirm one desktop row, two mobile rows(72px) and no page overflow; temporary viewport reset. Existing76 panel/import tests, two-file ESLint and final production build/TypeScript pass. Form expand/close and14-second native playback pass, final pause confirmed;22 lines/title/timeline/voice choice preserved and selection4 restored. No media mutation, model call or seek claim. Other recording previews/lifecycle stay unchanged.

Latest **http://127.0.0.1:3001/ / PID10268 / `.next-reference-audio-production` / BUILD_ID `7kOAx2s2ugVKdKslbLLEY`**; old39024/intermediate43924 stopped after no-task checks. Follow the reference record's restart parameters with `ASMR_NEXT_DIST_DIR=.next-reference-audio-production`; do not change origin.150 assets,5 refs, upload storage/backups and25 unrelated spatial source files preserve; no native tasks/locks or ASR scratch. Evidence `I:/AI/asmr-director-reference-toolbar/2026-10-06`, final/mobile screenshots, DOM/playback, test/build and preservation/runtime receipts. Read [reference record follow-up](records/2026-10-05-audio-quality-v1-reference-asr-and-gpu-recovery.md). Chrome and IAB project libraries/Planner drafts/voice choices are separate browser localStorage even at the same origin; no server project sync. Current-project JSON export/import transfers project data and material references, excluding whole library/drafts/revisions/media bytes; same-ID import keeps the existing safety revision. README clarifies this. UI follow-up is uncommitted; preceding release is pushed as5d01621. Audio Quality V1 and SFX pause unchanged; preserve unrelated spatial edits.

## Earlier — 2026-10-06 cumulative reference and Planner publication

The user explicitly asked to record and push. Read the [release record](records/2026-10-06-audio-quality-v1-reference-planner-release.md). Scope is reference upload/transcription/GPU guidance and per-project Planner repair since `6b04ddb`; unrelated spatial-workbench changes stay local. Earlier no-commit/no-push notes are historical checkpoints, superseded by this authorization. Actual SHA/push/upstream equality lives in Git and `I:/AI/asmr-director-reference-planner-release/2026-10-06/release-verification.json`, not an advance claim in this committed note.

Canonical origin remains **http://127.0.0.1:3001/**. Do not restart the service or restore browser snapshots during publication. User usage since the last ASR check added an8s text-backed 正太音 and a14s text-backed 正太音2, bringing the directory to5 references/defaultsoft_zh. Protect the current assets/profile rather than enforcing the earlier3-reference snapshot; counts/PIDs below describe historical checks. Keep the original15s reference and all user additions. No new model execution, install/download or listening acceptance in this publication. The isolated8s TTS success does not verify original15s recovery. Audio Quality V1 remains in progress; SFX model work remains paused.

## Earlier — 2026-10-05 reference transcription delivered; GPU failure diagnosed

Canonical origin remains **http://127.0.0.1:3001/**. Latest production is **PID32132 / `.next-reference-asr-repair-production` / BUILD_ID `YJZx9Jfr-uExxaFCd1yr-`**; old23144 and ports3000/3002 are absent. Final receipts show no descendants/native generation processes, runtime/import/profile locks or ASR temporary directories. Preserve the origin and current browser library. The user has since adopted the earlier Planner result **《末世归途的礼物》** as a22-unit engineering project; do not restore its previous blank/unadopted snapshot.

Read [delivery/diagnosis record](records/2026-10-05-audio-quality-v1-reference-asr-and-gpu-recovery.md), [English](superpowers/specs/2026-10-05-reference-transcription-and-generation-recovery.md) / [中文](superpowers/specs/2026-10-05-reference-transcription-and-generation-recovery.zh.md). Reference conditioning (audio only/audio+text) is separate from generation scope (current range/continuous long text). New uploads default8s with3–8s guidance; the saved 正太音15s/profile remain unchanged. Language zh/en/ja/ko → explicit local recognition → editable transcript → explicit save is available. Existing local Faster Whisper large-v3 runs CPU/int8/offline, shares VoxCPM2's runtime lock, has a180s total FFmpeg/ASR budget and confirmed-exit cleanup. No install/download/cloud upload or automatic reference publication.

One actual browser recognition of the user's H-drive MP3, zh/0–8s, returned **“干嘛一直盯着我看有什么好看的”**. Manual editing was verified then the exact result restored; the open form is awaiting user audition/correction and remains unsaved, avoiding a duplicate import. Recognition blocked generation/save/refresh and released them afterward. Only Chinese ASR was actually tested, with default-viewport proof; no new mobile/playback/listening acceptance.

The failed15s voice run successfully read the WAV then failed AudioVAE cuBLAS initialization (`CUBLAS_STATUS_NOT_INITIALIZED`, exit3221226505). This is not a missing-transcript/invalid-WAV failure and does not alone establish VRAM exhaustion. Safe503 GPU initialization guidance now reaches the UI. One isolated8s reference + “你回来了。” diagnostic succeeded in13.922s, producing1.44s mono48kPCM16; original15s recovery and cloning quality remain unverified. Do not silently crop/retry/switchCPU/change seed or repeat completed diagnostics.

Verification: **11 unique JS files239 tests**, Python11 mocked tests, full TypeScript,11 unique related-code ESLint files and production build pass. The actual browser ASR supplies model evidence independently of mocks. Final preservation confirms138 assets,6 reference/profile files,25 unrelated spatial source files, originalMP3 and GitHEAD unchanged; home/catalog/original15s preview200,3 references/defaultsoft_zh and WAVSHA preserved. Evidence **`I:/AI/asmr-director-reference-asr-repair/2026-10-05`**, including `browser-asr-result.json`, `reference-asr-result.jpg`, `preservation-receipt.json`, `runtime-receipt.json`, logs and restart command in the record. Build-only tsconfig includes restored to the baseline. Do not rerun `capture_before.py` or `diagnose_short_reference.py`. No commit/push in this task, preserve unrelated spatial edits; Audio Quality V1 remains in progress and SFX model work remains paused.

## Earlier — 2026-10-05 project Planner state and output repaired

Canonical origin remains **http://127.0.0.1:3001/**. Latest production is **PID23144 / `.next-project-planner-repair-production` / BUILD_ID `zvjK9OjnJVHN-Sl5s6HPs`**. Ports3000/3002 are absent; no generation descendants or runtime locks remain. Earlier PID/build/browser-unavailable statements below are historical checkpoints. Read the [repair record](records/2026-10-05-audio-quality-v1-project-planner-repair.md) for the restart command and [English](superpowers/specs/2026-10-05-project-planner-state-and-output.md) / [中文](superpowers/specs/2026-10-05-project-planner-state-and-output.zh.md) contracts. Do not change the origin or restore the old single-project backup over the current browser library.

Planner drafts now belong to each project. The App waits for the real library before mounting; switching flushes recent edits and rejects old Planner/scene/waveform replies. Scoped memory preserves current-session edits on storage failure. Old global draft bytes remain intact, auto-migration requires known ownership or full source/draft+generation-brief equality, and unowned legacy content has explicit reversible recovery. New-project audio editing still uses the existing demo template; the blank Planner is intentional. Adopted source snapshots are not rewritten.

Official DeepSeek creative requests explicitly disable thinking and allocate finite 1/3/5/10-minute budgets4096/8192/12288/16384; rewrites8192. Other providers and structural analysis retain their policies. Truncated JSON still fails; one invalid-JSON repair and all upstream calls share the300s deadline. The earlier failure's usage was not captured, so reasoning-token consumption is a mechanism inference, not a measured diagnosis.

Verification: **10 unique targeted files149 tests**, full TypeScript,7 owned-code ESLint files and production build pass. Actual original browser showed the bug before reload, then a blank new-project Planner and the hot-soup project's own6-unit/645-character source draft. One UI generation with the user's exact3-minute apocalypse/mechanical-watch birthday theme succeeded as **《末世归途的礼物》22 units/204 characters**; reload and project round-trip preserve both. New draft is saved in the currently selected 未命名项目's scoped Planner storage, not adopted to the timeline. No TTS/H3/SFX calls occurred. Actual180s audio/creative-quality acceptance remains unverified;204 characters is below the prompt's soft estimate. Default-viewport screenshot is saved; no new390/320px or reference-upload playback acceptance is claimed.

Evidence root **`I:/AI/asmr-director-project-planner-repair/2026-10-05`** contains test/build logs, browser snapshots and real-generation DOM results, `planner-result.jpg`, `preservation-receipt.json` and `runtime-receipt.json`. Post-generation receipts verify138 assets,6 reference/profile files,25 unrelated spatial files and originalMP3 unchanged; home/catalog/preview200, catalog3 refs/defaultsoft_zh, unchanged referenceWAV SHA. Do not rerun `capture_before.py` or the unused `verify_real_planner.mjs`. The earlier 正太音 import remains valid and must not be repeated. This repair and reference feature are uncommitted/unpushed; preserve unrelated spatial edits. Audio Quality V1 stays in progress; SFX model work remains paused.

## Earlier — 2026-10-05 user reference upload and 正太音 imported

**Canonical existing-project origin: http://127.0.0.1:3001/.** An initial feature launch on3000 made “深夜回家，小安陪你吃碗热汤面” appear absent because project-library localStorage is origin-scoped. The same new build is now restored on **3001/PID36780**, HTTP home/spatial/catalog/preview200, unchanged reference SHA;3000/PID46872 remains. No browser data was copied or overwritten. Browser UI still cannot be inspected (kernel assets OSerror3), so actual project visibility is unconfirmed. Historical backup `I:/AI/asmr-director-storyboard-export/2026-10-03/current-project.json` retains this title/22voices/9storyboards; do not replace current library with this older single-project snapshot. Latest receipts `original-origin-verification.json` / `original-origin-process.json` under the reference-import evidence root. Keep host127.0.0.1 and port3001 for future upgrades; README/restart command now agree.

VoxCPM2 now has **添加参考音频 / 刷新参考列表**: MP3/WAV upload32MiB, editable 1–30s interval (15s default), source/segment preview, optional exact transcript, bounded FFmpeg normalization, atomic profile append and safe reference preview. Success updates/selects/persists the voice choice; import is mutually exclusive with generation/mix. Existing project/adopted audio/candidates are preserved. GPT-SoVITS retains its old configuration. Read the [record](records/2026-10-05-user-reference-audio.md) and [English](superpowers/specs/2026-10-05-user-reference-audio.md) / [中文](superpowers/specs/2026-10-05-user-reference-audio.zh.md) contracts.

Authorized `H:/comfyui/output/sd2素材/正太音/正太音.mp3` was imported **once**, first15s, as **正太音** / `user-c8c77e2d-0347-44bc-afcf-5a3381c848b9` / `reference_only`. Do not repeat the import. WAV resides under `I:/AI/asmr-director-voice-references/<id>/reference.wav`, mono16kPCM16/240000frames/480078bytes. Source/full upload SHA, old2 refs/default/profile fields, 4 reference files, 138 asset files and 25 unrelated spatial files are unchanged. API import did not alter browser localStorage selection; refresh reference list and select 正太音. UI immediate selection is covered by React regression.

Verification: 11 unique targeted files168 tests (backend49/UI74/generation regression45), 15 owned-file ESLint, full TS and production Webpack build pass. Production **3000/PID46872/`.next-reference-audio-production`**, home/spatial/catalog/preview HTTP200, catalog3 refs, preview hash matches WAV. Native D dist/cache-only I junction recovers an initial full-dist-junction readlink EISDIR; initial parallel UI OOM recovered with one worker. Browser visual/mobile/playback unavailable due computer-use kernel assets OSerror3; no actual UI acceptance or real voice-model call is claimed. Evidence `I:/AI/asmr-director-reference-import/2026-10-05/final-verification.json`; restart command in record. Build-only include additions removed without changing existing spatial includes. This feature is uncommitted/unpushed; unrelated spatial work remains. Audio Quality V1 stays in progress and SFX model tests remain paused.

## Earlier — 2026-10-05 generated SFX rejected; model tests paused; publication authorized

User listened to the three remote AudioLDM2 8-second brush candidates and said **“相当烂，没法用，先这样吧，记录一下推一版”**. All three are **rejected / unusable**, with no production adoption. Local AudioLDM2 produced 0; remote produced 3; massage failed on quota, and ear cleaning/spray/long takes were not completed. This rejection applies to the generated samples, not the separate 13-item recorded-source library (still listening pending). Stable Audio Open and other alternatives have not been run. Audio Quality V1 remains **in progress**; further model work is **paused by the user**. Do not resume host clarification, inference, downloads, installation or paid calls until the user asks to continue.

Read the [rejection/publication record](records/2026-10-05-audio-quality-v1-sfx-rejection-release.md). Raw audio, weights and logs stay outside Git. The remote manifest, analysis/catalog and audition page now carry the rejection; all 9 raw/copy/audition WAV hashes are unchanged. Source-only publication covers SFX acquisition, isolated generation/analysis, bounded supervision, the unexecuted Open adapter and documentation. Unrelated spatial-workbench changes remain in the working tree and are excluded from this release. Earlier pending/resume/no-push notes below are historical; actual commit/push and remote equality are established by Git and `I:/AI/asmr-director-sfx-release/2026-10-05/release-verification.json`, not preclaimed by this in-commit note.

## Earlier — 2026-10-04 model SFX execution requested; preparation only

At that checkpoint, user said **“开始测试模型生成音频吧”**, superseding the earlier research-only steering. A single bounded Stable Audio Open 1.0 brush test was prepared; the current RTX3060 Laptop6GB and missing 5070 Ti16GB connection details prevented a new run. Host clarification was pending then and is no longer an active task after the 2026-10-05 pause. No new model output, install or download occurred. Read the [resume record](records/2026-10-04-audio-quality-v1-stable-open-resume.md). Future execution, if requested, requires external 300s timeout/cancel and confirmed child cleanup. Preserve existing samples and unrelated spatial-workbench changes.

Preparation at that checkpoint: `run_bounded.py` (6 Windows synthetic lifecycle checks, including exact root/descendant death) and `generate_stable_open.py` (24 stdlib request/preservation checks), with bilingual portable commands. Deadline/cancel are tested, not actual model inference or Codex UI cancellation. External test kit has no weights/audio; host information was pending then and model tests are now paused. Any future user-requested first run must remain one category/seed, not the adapter's whole default matrix.

## Resume here — 2026-10-04 independent spatial audio workbench

User explicitly requested a separate audio post-processing page with head-model paths and proximity control. `/spatial-studio` now supports imports/local audio, drawing/editing horizontal ear-level paths, distance/arrival controls, original-D rendering, compare/play/cancel and native WAV/JSON downloads. The director desktop header links to it. Read the [record](records/2026-10-04-spatial-audio-workbench.md) and [English](superpowers/specs/2026-10-04-spatial-audio-workbench.md) / [中文](superpowers/specs/2026-10-04-spatial-audio-workbench.zh.md) contracts. No asset adoption or source overwrite; stereo spatial input is explicitly averaged to mono, dry stereo retained. Draft key `asmr:spatial-studio:v1` is separate; audio is reimported after reload. Diagram radii are compressed, processing metre values unchanged.

Verification: 9 targeted files / 49 tests (2 real Python/SOFA integration), Python29, full TypeScript/ESLint/build logs and native browser downloads under `I:/AI/asmr-spatial-studio/2026-10-04/evidence`. Actual 9-point demo output is stereo48k PCM24 / 607200frames / 12.65s including .65s room tail. User listening acceptance remains pending. Audio Quality V1 stays in progress; vertical/multitrack/new SFX generation are outside this slice. No commit/push. Preserve pre-existing SFX research files and runtime assets.

Latest verified service: **3000 / PID27696 / `.next-spatial-studio-build`**, final production rendering/download passed and no new error/warn after service start. See `browser-verification.json` and `workbench-desktop.jpg`. Preview dev process PID28096 was stopped after confirming ownership. Build cache alone is junctioned to I:. An incremental Webpack WasmHash failure was recovered with a fresh owned webpack cache; old cache/log retained. Restart command and constraints are in the record; previous3001 status below is historical.

## Earlier — 2026-10-04 SFX model attempt stopped; research only

Follow-up: user may use another **RTX 5070 Ti 16GB desktop** and asked for other local models. Research remains the scope; that hypothetical statement did not request connection or execution. [Updated bilingual comparison](audio-quality/MODEL_SFX_ALTERNATIVES.zh.md) adds Stable Audio Open 1.0 (simpler first GPU smoke), Stable Audio 3 Medium (long takes; FA2/Blackwell setup), TangoFlux (explicit lower-level seed needed) and AudioGen (16GB official minimum). Earlier CPU advice applies to the current 6GB laptop. No actual 5070 Ti measurements; verify supporting PyTorch/cu128+ and add cancellation/timeout before future execution.

User steering at that checkpoint: **“昨天跑了5个小时，好像卡住了，都没法中断对话，如果内存不够就先调研其他方案吧”**. The attempt produced **local 0 / remote 3** brush candidates, initially listening pending and now rejected on 2026-10-05; AudioLDM2 weights downloaded and hash-verified (26 files / 4,480,952,551 bytes), but native load/CUDA memory failures prevented local output. The public demo exhausted quota on the next massage job. The saved stop/preservation receipt found no owned generation Python and recorded 151 files / changed 0. Root cause is not established as VRAM capacity alone. Preserve all external weights, raw samples and logs.

Read [experiment record](records/2026-10-04-audio-quality-v1-sfx-model-test.md), [alternatives](audio-quality/MODEL_SFX_ALTERNATIVES.md) / [中文](audio-quality/MODEL_SFX_ALTERNATIVES.zh.md). The earlier research proposed Stable Audio 3 Small-SFX through Windows LiteRT CPU; actual RAM/speed/quality remain untested. Optimized assets are separately ungated, unlike original Small-SFX, but model/encoder terms still apply. Paid API options remain deferred. A bounded supervisor was subsequently prepared for the Open route, but no new model ran and all further tests are paused. No conversation cancellation repair is claimed.

Remote audition root `I:/AI/asmr-director-sfx-model-test/2026-10-04/remote/listening`, preview 8769 at verification, keeps 3 raw and 3 gain-only WAVs with actual playback/mobile checks. No long-take matrix completed, no production adoption or new app build, no commit/push. Audio Quality V1 remains in progress. The earlier recorded audition below is preserved.

## Earlier — 2026-10-04 personal-care SFX acquisition

User selected **贴耳护理：掏耳、刷耳、按摩、喷雾** after asking to expand effects. Read [acquisition record](records/2026-10-04-audio-quality-v1-sfx-acquisition.md) and [English](audio-quality/FREE_ASSET_ACQUISITION.md) / [中文](audio-quality/FREE_ASSET_ACQUISITION.zh.md). Main production code remains at procedural SFX; the unchanged old licensed library contains six verified HQ MP3 preview recordings. Seven new CC0 previews now cover cotton-swab cleaning, ear rubbing, hand-friction massage (two), spray and generic brushing (two). Actual ear brushing remains missing; stereo does not prove binaural recording.

Standalone audition root **`I:/AI/asmr-director-sfx-expansion/2026-10-04/listening`** has 13 pending entries and 26 verified dry/audition WAVs. Audition copies adjust volume only (-30 dBFS RMS target, -6 dBFS peak ceiling), with dry links in card details; very quiet sources need noise scrutiny. Old 13 files are SHA/size preserved. Actual Edge decode/playback/single-player/filter and 1280/390/320px checks pass with no final browser errors. Preview **http://127.0.0.1:8768/** / PID6852 at verification; separate from production3001. Reproduce with Python3.11 and `tools/sfx-library/prepare_listening.py`; source definitions live in the repository as metadata, audio remains outside Git. Canceled 5MiB full-pack `.part` sits outside the listening root and is not a valid asset.

No listening acceptance, local SFX model, paid call, product adoption, candidate mutation, app build or commit/push in this slice. Audio Quality V1 stays in progress. Integrate library selection/adoption/undo/provenance only after evaluating recordings; do not insert these into the voice-only VoxCPM2 manifest or wholesale merge the dirty round-one worktree. The next section retains the prior release checkpoint.

## Resume here — 2026-10-03 authorized batch workflow release and handoff

The user explicitly requested **“记录一下，推一版，我要交接给其他会话”**. The cumulative release since `8f22021` is prepared on **`codex/voxcpm2-product-generation`**, remote [128Ghe980/asmr_director](https://github.com/128Ghe980/asmr_director). Read the [release/handoff record](records/2026-10-03-audio-quality-v1-batch-workflow-release.md). Actual delivery SHA, push result and upstream equality are established by Git and `I:/AI/asmr-director-storyboard-export/2026-10-03/release-verification.json` after publication; this in-commit note does not preclaim a completed push. Earlier **No commit/push / no authorization** statements are historical feature-verification snapshots, superseded by this explicit publication authorization.

The release includes serial missing/all audio and storyboard generation, fatal-storage recovery, audio overview/colors, native batch-download transport, continuous/new-shot preferences, storyboard colors and per-paragraph H3 TXT ZIP. These features are already implemented and verified; preserve current candidates, adopted audio, dialogue and saved storyboard edits. Latest verification is **12 unique targeted files / 211 tests, 16 related-file ESLint, full TypeScript and production build**, not a newly rerun 1,028-test suite. Current browser checkpoint is 22 voices with **8/13/1 storyboard states** and a verified 8-TXT ZIP. The details immediately below retain the evidence. Audio counts **10/0/12** were a browser snapshot at that checkpoint, not a permanent project invariant.

Latest verified runtime is **3001 / PID14196 / `.next-batch-generation-production` / HTTP200**, with no generation lock and empty download temp directory; resolve fresh publishing checks from the receipt and recheck process identity before any restart. Continue using the I-drive voice-work/download roots and the restart command below. Runtime assets/tmp on D: remain junctions to `I:/AI/asmr-director-runtime-storage/{assets,tmp}`; preserve their recoverable originals and use I: for scratch/logs.

New conversation entry order: **`AGENT.md` → `docs/ROADMAP.md` → `docs/PROJECT_MANAGEMENT.md` → this handoff → Git status/log**. Do not repeat accepted features or restore historical project snapshots. Follow the only ROADMAP: **Audio Quality V1 remains in progress; real SFX, vertical motion and general expressive “更柔” control remain unfinished**. No H3-video or new listening acceptance is claimed. This publication request changes Git delivery, not the top-level route.

## Earlier — 2026-10-03 storyboard colors and batch TXT export verified

Each paragraph's existing storyboard button now has a right-side status dot: green for a complete current H3 prompt, gray for no saved storyboard, amber for saved notes needing an update or completion. Accessible text and tooltips accompany the colors; the existing grid and adjacent Continuous/New shot toggle stay intact. Shared ordered validation supplies both per-clip markers and export counts, propagating source/adopted-audio/background/predecessor changes while retaining saved fields.

The top **批量下载** popover now has **音频 / 分镜** tabs. Audio keeps its raw/processed package. Storyboard exports one exact existing UTF-8 H3 TXT per usable paragraph in a project-title folder/ZIP, retaining original voice paragraph numbers and gaps. Missing, stale and incomplete prompts are excluded, empty exports are rejected, and downloading never generates replacements. Optional `kind: "audio" | "storyboard"` on the existing batch-download POST defaults to audio; both use JSON preparation metadata and native token GET delivery, retaining binary audio POST compatibility. Source changes abort/ignore obsolete preparation results.

**Verified:** **12 unique targeted files / 211 tests**, **16 related-file ESLint**, separate full TypeScript and production Webpack build pass. This includes old audio and manual storyboard regressions; the prior 1,028-test suite was not repeated. Existing SWC/WASM warning remains, and build-only `tsconfig.json` changes were restored cleanly. Actual current project shows **8 ready / 13 pending / 1 needs update across 22 voice paragraphs**. The actual browser download `C:/Users/Yuki1/Downloads/深夜回家，小安陪你吃碗热汤面_分镜.zip` contains **8 TXT / 10,645 bytes**: all CRC, exact UTF-8 prompt bytes, current dialogue and `fully_copy` once, folder/filenames and original numbers `001/002/003/005…009` pass. Desktop **1182×892 / 390×844 / 320×740** have no page overflow; popover/download action and 32px list buttons fit, default viewport reset, console empty. All **29 visible planner/project dialogue values, title, two timeline DOM groups and 138 asset files including manifest hashes** are unchanged. Zero real model calls or candidate/source edits; no generated video or new listening acceptance.

Latest production **3001/PID14196/`.next-batch-generation-production`/HTTP200**, no generation lock and empty package temp directory. Old PID38384 was absent at entry; temporary restored PID3192 was identity-checked/stopped without active generation before final rebuild. The existing I-drive voice-work/download roots and restart command below apply. Evidence root: `I:/AI/asmr-director-storyboard-export/2026-10-03`, including `browser-verification.json`, `browser-zip-verification.json`, `final-runtime-assets-verification.json`, test/lint/typecheck/build logs and `storyboard-status-export.jpg`. No commit/push; Audio Quality V1 stays in progress. Read [development record](records/2026-10-03-audio-quality-v1-storyboard-status-export.md), [English spec](superpowers/specs/2026-10-03-storyboard-status-and-batch-txt.md) / [中文说明](superpowers/specs/2026-10-03-storyboard-status-and-batch-txt.zh.md). Earlier runtime notes are historical.

## Earlier — 2026-10-02 per-paragraph storyboard reference modes verified

The continuity checkbox is now **连续镜头 / 新镜头**. A 32px link/frame icon toggle sits right of each paragraph's storyboard entry, changing only its next-generation preference; the inspector's radio choices synchronize with it. Optional `videoPlan.referenceModes` persists preferences and optional shot `referenceMode` records provenance. First voice is always new; continuous requires a usable adjacent complete predecessor, while new prioritizes background/current dialogue and can proceed without one. Both explicit modes use usable previous visual fields only, avoiding prior dialogue/full H3 duplication. Legacy mode-omitted API behavior and existing source/predecessor fingerprints remain compatible; changing preferences alone keeps old prompts usable. Manual and serial batches verify mode/source/audio/prior before accepting results and batches reference the newly saved predecessor.

**Verified:** nine targeted files / 181 tests, separate full TypeScript, ten related-file ESLint and production Webpack build pass. Actual IAB list/panel synchronization, nonselecting toggle and refresh pass; desktop/390px/320px have no page overflow, all 138 asset hashes and 29 visible planner/project lines plus timeline unchanged, console empty, default viewport reset. Screenshot/evidence in `I:/AI/asmr-director-storyboard-modes/2026-10-02`; zero actual model calls or candidate changes. Latest **3001/PID38384/`.next-batch-generation-production`/HTTP200**, previous32092 identity-checked/stopped with no active generation. Same I-drive work/download roots as below; tsconfig build-only changes restored. No commit/push; Audio Quality V1 stays in progress. Read [development record](records/2026-10-02-audio-quality-v1-storyboard-reference-modes.md), [English spec](superpowers/specs/2026-10-02-storyboard-reference-modes.md) / [中文说明](superpowers/specs/2026-10-02-storyboard-reference-modes.zh.md). Earlier runtime notes are historical.

## Earlier — 2026-10-02 batch download transport fixed

The current 10-clip ZIP was fully prepared/read by the server (20,982,790 bytes), but the embedded browser's binary fetch failed. Removing the attachment header alone did not help; no specific internal browser size limit was established. The UI now requests small JSON metadata with `Accept: application/json`, then starts a native same-origin GET download using an opaque UUID token. Default binary POST remains compatible. Ready links are process-local, single-use, expire after five minutes and are bounded to two; streams open/stat before headers, use 64 KiB byte backpressure and clean up once on completion/cancel/open failure. Unknown/expired links require a fresh preparation.

**Verified:** 27 targeted tests in two files (UI11/API16), five owned-file ESLint, separate full TypeScript and production Webpack build pass. The actual IAB file `C:/Users/Yuki1/Downloads/深夜回家，小安陪你吃碗热汤面_已采用音频.zip` was reopened: 10 adopted clips, 21 entries, all CRC/raw-source SHA/processed PCM/duration checks pass. An independent 20-clip existing-source fixture produces 21,015,839 bytes with 41 valid entries. Visible title/dialogue/timeline and 138 asset hashes are unchanged; console errors/warnings empty, temporary package directory empty. Zero TTS/text-model/H3 and no candidate adoption/discard. Latest production **3001/PID32092/`.next-batch-generation-production`/HTTP200**, same I-drive voice-work/batch-temp roots and restart command below. Old PIDs17804/27136/29772 were identity-checked and stopped without active generation. No commit/push; parent Audio Quality V1 remains in progress. Read the [bug record](records/2026-10-02-audio-quality-v1-batch-download-recovery.md); evidence root `I:/AI/asmr-director-batch-download-recovery/2026-10-02/recovery-verification.json`. Earlier process notes are historical.

## Earlier — 2026-10-02 paragraph audio colors verified

Each voice paragraph now has a small dot above its number: green adopted, gray pending, amber generated/unadopted, matching the overview. The selected paragraph also has a text badge; existing generating/failed badges retain priority. Candidate-dependent loading/error states use an outline dot and accessible status text. `getStudioAudioProgress` derives both the overview and per-clip states in one pass, retaining all existing candidate validity rules and batch targets.

Verified **five targeted files / 45 tests** (UI33, domain12), full TypeScript, changed-file ESLint and production Webpack build. Live UI shows **10/10/2** dots for 22 paragraphs; desktop/390px/320px have no page horizontal overflow. Dialogue/timeline and all **114 asset hashes** are unchanged; console errors/warnings empty, viewport reset, no real generation or candidate changes. Evidence: `I:/AI/asmr-director-audio-markers/2026-10-02/marker-verification.json`. Latest production **3001/PID17804/HTTP200**, same `.next-batch-generation-production` and I-drive roots. PID6176 was identity-checked and stopped with no active audio generation. Use the restart command in the overview section below. No commit/push; Audio Quality V1 remains in progress.

## Earlier — 2026-10-02 audio overview verified

Latest addition: mutually exclusive nonempty-voice paragraph counts **已采用 / 待生成 / 已生成未采用**. Adopted audio wins; otherwise any current ready candidate counts the clip once as generated/unadopted, with no candidate meaning pending. Ignore discarded/foreign-project/removed-clip/stale-source and stale long-text-context candidates. Changing voice options does not invalidate this generated-state overview. A single project-level candidate read supplies counts and the selected inspector; clip selection filters locally. Generation/discard refresh the list; adoption/undo/edit derives updated counts. Candidate-dependent loading/error values show **—**, not false zero. Existing batch target selection remains unchanged.

**This addition verified:** **seven unique targeted files / 66 tests pass** (UI35, domain12, candidate API19), full TypeScript exit zero, changed-file ESLint pass, production Webpack build exit zero with the existing SWC/WASM warning. The prior 1,028-test suite was not repeated. Evidence root: `I:/AI/asmr-director-audio-overview/2026-10-02`, including `overview-verification.json`, `assets-before-overview.json`, targeted test/lint logs, `typecheck.log`, `build.log`. Read the existing [English spec](superpowers/specs/2026-10-02-project-batch-generation.md) / [中文说明](superpowers/specs/2026-10-02-project-batch-generation.zh.md) and [development record's new section](records/2026-10-02-audio-quality-v1-batch-generation.md). Current production **3001/PID6176/`.next-batch-generation-production`/HTTP200**; old PID2212 was identity-checked and stopped with no active generation. The recovery section below retains its historical PID2212 evidence. No commit/push; Audio Quality V1 stays in progress without a new route/framework.

Browser overview is **10 adopted / 10 pending / 2 generated-unadopted = 22 paragraphs**, not the candidate count. Selecting paragraph11 retains **eight inspector candidates / 9.6-second display** and unchanged overview. Existing audio-missing batch target count remains **12** because its two generated/unadopted paragraphs are still unadopted; do not change that rule to ten. All dialogue, 22 timeline/adoption entries and **114 asset files, including manifest hashes**, are unchanged, with no additions/deletions. Desktop **1182×892 / 390×844 / 320×740** have no page horizontal overflow and all four buttons fit; viewport reset, console errors/warnings empty. Screenshots inspected only, not saved. **Zero actual TTS / text-model / H3 calls, no user candidate adoption/discard**; adoption/undo/discard and refresh are covered through the real App with simulated HTTP. No extra full-suite run, generation or restart is performed by documentation work.

Latest verified restart command; existing I-drive roots are unchanged:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-batch-generation-production'
$env:ASMR_VOICE_WORK_ROOT = 'I:/AI/asmr-director-voice-work'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-02 full-disk generation recovery verified

The later audio-batch failure was caused by **D: free space reaching zero**, interrupting public WAV saves and runtime-lock creation. Read the [storage bug record](records/2026-10-02-audio-quality-v1-storage-recovery.md). Assets **112 files / 84,795,530 bytes** and runtime tmp **1,146 files / 362,246,998 bytes** were copied to `I:/AI/asmr-director-runtime-storage/{assets,tmp}` and SHA-verified, then the original D: directories moved recoverably to `I:/AI/asmr-director-batch-generation-recovery/2026-10-02/original-runtime-directories/{assets,tmp}`. The original D: paths are junctions; asset URLs/config stay compatible. Full original sources remain at `ASMR_VOICE_WORK_ROOT=I:/AI/asmr-director-voice-work`.

The two earlier successful candidates are intact. Nine zero-byte WAVs and one truncated WAV are preserved and were unreferenced by the valid 36-candidate manifest at failure (maximum seven per clip then); see `incomplete-assets-evidence.json`. A specifically identified zero-byte generation lock was moved to `abandoned-voxcpm2-generation.lock` after Next stopped and no audio children remained. Do not delete all malformed/foreign locks. The fixes retain owned-inode/prefix cleanup and child/late-result protection, add atomic clip/mix WAV publication and propagate storage errors through provider/API JSON/NDJSON/bridge as **507 / `INSUFFICIENT_STORAGE`**. Storage-fatal queue errors stop scheduling and preserve completed candidates; ordinary failures continue. App reports the last fatal cause and remaining items.

**Recovery complete:** **90 files / 1,028 tests pass**, one existing opt-in skipped; whole ESLint/TypeScript and production Webpack build exit zero. Evidence root: `I:/AI/asmr-director-batch-generation-recovery/2026-10-02` (`full-tests.log`, `eslint.log`, `typecheck.log`, `build.log`, `recovery-verification.json`, `existing-assets-preservation.json`; verifier `verify_recovery.py`). Current production **3001/PID2212/`.next-batch-generation-production`/HTTP200**; old PID28252 is stopped. Earlier runtime commands below are historical. D: recovered to about428MiB and I: about78GB at the migration checkpoint; continue using I: for logs/scratch. No commit/push request or publication of these new changes; Audio Quality V1 stays in progress.

Real UI **audio_missing / 音频全部生成** smoke queued **12 targets**: paragraph **11** published one ready candidate **`vox_719209e4b91645eda32c7125b90b8932`**, then the second native task was canceled. Final **success 1 / failure 0**, not all twelve completed, and **no automatic adoption**. Paragraph-11 candidates **7→8**, remain after reload and can be manually adopted; four buttons recover with counts **12/22/2/10**. Candidate **9.56 seconds / 917,804 bytes** and full original **26.24 seconds / 2,519,084 bytes** are complete by RIFF/frame checks on I:. Preserve its **88.9% text-similarity/listening warning**; technical recovery does not establish listening quality. All **111 immutable asset hashes** and **36 previous candidate records** match, project dialogue/all **22 timeline entries/adopted states** remain unchanged. Console errors/warnings empty, no horizontal overflow; screenshots inspected only, not saved. After cancel, **no generation lock / no audio child processes** remain. The earlier failed original recordings were preserved, not regenerated by this smoke.

Latest verified restart command:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-batch-generation-production'
$env:ASMR_VOICE_WORK_ROOT = 'I:/AI/asmr-director-voice-work'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-02 project batch generation acceptance

New authorized implementation: four engineering-editor actions for missing/all audio and missing/all storyboards. VoxCPM2 produces candidates and leaves adopted assets unchanged until manual adoption; GPT-SoVITS retains its existing direct asset-commit behavior. Missing audio skips `asset_generated` clips with nonempty asset ID/URI. Missing-storyboard mode skips any saved shot, even stale notes; all-storyboard mode replaces valid adopted-local-voice shots only on accepted success. A serial, cancelable queue fixes its targets at start and revalidates against the latest project before dispatch/write, continues after partial failure, and guards project/source/session ownership and late responses. Stable child busy callbacks coordinate manual/batch exclusion; batch locks editing. Existing predecessor references are retained for regeneration, while new missing shots are independent. Read the [English spec](superpowers/specs/2026-10-02-project-batch-generation.md) / [中文说明](superpowers/specs/2026-10-02-project-batch-generation.zh.md) and [development record](records/2026-10-02-audio-quality-v1-batch-generation.md).

**Implementation and verification complete:** **89 Vitest files / 990 tests pass**, one existing opt-in file/test skipped (`full-tests.log`); final full ESLint, TypeScript and production Webpack build exit zero (`eslint.log`, `typecheck.log`, `build.log`), with the existing SWC warning successfully falling back to WASM. Evidence root: `I:/AI/asmr-director-batch-generation/2026-10-02`. Use I: for logs/scratch. After D: exhaustion, interrupted files were restored and checked; five unused build server directories remain recoverably stored in this root's `unused-build-server-backups`. Current production: **3001 / PID28252 / `.next-batch-generation-production` / HTTP200**, native D: output and cache-only junction to this root's `next-cache`. Old 3001/PID20660 and preview 3002/PID624 were identity-checked and stopped. Earlier runtime instructions are historical. Previous milestone `8f22021` is published; this new work is not committed/pushed and has no publication request. Audio Quality V1 stays in progress.

`browser-verification.json` records a real missing-storyboard batch: **six targets, five successful saved shots for voice paragraphs 5–9, then cancellation; paragraph 10 was not saved**. The five new shots remain in the current project, **3→8** shots total. Counts **13/22/6/9→13/22/1/9** persist after reload. Four actions and child editing lock during the run and recover after cancel; Copy/TXT preserve their prior usable behavior under automated tests. The first shot's fields/prompt, all **22 voice texts/timeline/adopted labels** and **76 WAV SHA-256 values** are unchanged. Shot 5 “温暖归家” produces an **881-character** prompt with exact dialogue, **3.32-second measured audio**, no summary. Five external text results were accepted, sixth item canceled; upstream internal request/repair counts/token costs were not collected. **Zero TTS / zero H3-video**, with audio batches tested automatically rather than real TTS. Desktop **1182×892** groups share a row; **390×844 / 320×740** groups use two rows without page horizontal overflow or clipped buttons. Console errors zero, viewport reset; screenshots inspected only, not saved. No rendered-video or new listening acceptance.

Earlier acceptance restart command only; PID28252 has been stopped and replaced by the verified PID2212 recovery above:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-batch-generation-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier milestone — 2026-10-02 authorized publication

The user explicitly authorized “记录一下推一版”: record, commit and push the accumulated batch-download, Planner/storyboard, adopted-audio clip-storyboard and concise Chinese-background work. Implementation and verification are complete, and local release contents are prepared. Read the [milestone release record](records/2026-10-02-audio-quality-v1-storyboard-release.md). Branch: `codex/voxcpm2-product-generation`; commit subject: `feat: add batch audio downloads and audio-bound H3 storyboards`. Resolve the actual SHA and remote result through the branch log/upstream comparison and `I:/AI/asmr-director-concise-h3/2026-10-02/release-verification.json`, written after publication by the publishing task. This record does not pre-claim a successful push or embed its own commit hash.

This earlier release reused **86 files / 956 tests** and full lint/typecheck/build/browser evidence. Its **3001 / PID20660 / `.next-concise-h3-production`** runtime is historical and has been replaced by the verified batch-generation runtime above. Audio Quality V1 stays in progress; older “no commit/push requested” notes describe feature-verification snapshots before that release authorization.

## Earlier implementation — 2026-10-02 concise prompts and Chinese story background

The user asks for shorter H3 exports and a short Chinese **剧情背景** for human review. The model derives specific current-shot visual directions from that background; the formatter does not paste full background or previous-shot context into every export. Read the [English spec](superpowers/specs/2026-10-02-concise-h3-story-backgrounds.md) / [中文说明](superpowers/specs/2026-10-02-concise-h3-story-backgrounds.zh.md) and [development record](records/2026-10-02-audio-quality-v1-concise-h3.md). Existing Audio Quality V1 route, no new stage. **Implementation, automated checks, real text-provider and production-browser verification complete.** Evidence root: `I:/AI/asmr-director-concise-h3/2026-10-02`. The newer publication authorization is recorded above.

Official complete Ref rewrites include `summary`; this compact product template intentionally omits the complete six-section wrapper rather than declaring that field unofficial or optional. Both Planner and adopted-clip H3 helpers use one concise renderer with reference/retention rules, current shot fields, exact dialogue/mouth instruction and `N/A` music. Background and predecessor context are provided only to the text model. New generated backgrounds are capped at 160 characters; legacy storage/editing still allows 4,000. Optional adjacent-voice continuity and stale dependencies remain intact; old backgrounds, clip metadata and hand edits are preserved.

Historical checks: **86 Vitest files / 956 tests pass**, one existing opt-in file/test skipped (`full-tests.log`); full TypeScript, ESLint and production Webpack build pass (`typecheck.log`, `eslint.log`, `build.log`). Historical production: **3001 / PID20660 / `.next-concise-h3-production` / HTTP200**, since identity-checked and stopped. Output was native on D:, cache-only junction to that evidence root's `next-cache`; preview **3002 / PID23072** was stopped. Use the current batch-generation runtime above, not this or the October 1 historical commands.

`browser-verification.json` records **two successful browser requests for external DeepSeek text generation**: 47-character Chinese Planner background and first-clip regeneration. Both succeeded in the UI; upstream internal repair calls/token costs were not collected. Project background was explicitly edited to **48 characters** preserving its apartment/late-night food/sleep story. First prompt is **2,921 old → 1,569 renderer-only → 907 regenerated characters**, about **69% shorter**; renderer-only changes preserve original fields, regenerated visual/action/camera lengths are **193 / 59 / 42**. Current asset, exact engineering dialogue and measured **3.210 seconds** remain bound. No summary, full background or repeated previous-shot text is exported; clipboard exactly matches the entire preview. Reload preserves both backgrounds and the 907-character prompt. **Seven Planner paragraphs / 22 engineering voices**, timeline/adopted states and **all 76 WAV SHA-256 values** stay unchanged (`audio-hashes-before.json`, `audio-hashes-after.json`). Other shots, including third/fourth, are stale after the explicit background change but retain fields; regenerate only at the user's choice. No new project. Desktop **1182×892**, **390×844** and **320×740** show no horizontal page overflow, console errors zero and viewport restored. Screenshot views were inspected, not saved; TXT bytes are automated-test covered, with no reopened actual download claimed. **Zero TTS / zero H3-video calls**, no rendered-video or new listening acceptance.

Historical concise-build restart command only; use the latest batch-generation command above for current recovery:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-concise-h3-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-01 shared scene and adopted-clip video storyboards

The following is the historical English-background/audio-binding iteration. Its verbose export and background presentation are superseded by the concise workflow above; use the top runtime command for current production.

The latest user workflow replaces first-step multi-shot planning with **文案 / 场景**: prepare one shared English base scene, then plan each video shot beside the corresponding adopted voice in the audio editor. Read the [English spec](superpowers/specs/2026-10-01-adopted-clip-video-storyboards.md) / [中文说明](superpowers/specs/2026-10-01-adopted-clip-video-storyboards.zh.md) and [development record](records/2026-10-01-audio-quality-v1-clip-video-storyboards.md). This remains an Audio Quality V1 internal extension, without a new roadmap stage. **Implementation, automated checks, real text-provider and production-browser verification complete.** Evidence root: `I:/AI/asmr-director-clip-video/2026-10-01`. No commit or push was requested.

Planner supports scene generation/regeneration/manual editing, preferences, persistence/undo/download and scene carry-over on adoption. Old optional Planner storyboards remain compatible in working state and PlannerSource; loading absent scene clears it rather than borrowing another project's content. Project voice rows open **声音 / 分镜** inspector tabs with internal scrolling. Only unique current `asset_generated` local voice assets are eligible; the server reads/decodes the actual adopted WAV and records full measured seconds, never timeline estimates or model timestamps. Shared scene and per-clip title/English visual/action/camera stay editable.

`project.videoPlan = { version: 1, sceneDescription, shots }` is optional Project JSON metadata. Each shot stores source fingerprint, exact adopted asset ID/URI, measured duration and optional paired predecessor fields. Default generation is independent. Optional continuity requires the adjacent preceding voice's current complete storyboard; it informs visual continuity while the current task uses its own audio and exact current Chinese `clip.text`. H3 output is one independent `[Shot 1]` with `<Subject 1>`, `<Picture 1>` appearance priority and `<Audio 1>` `fully_copy`, no added sound/music, original timing and pauses, visible mouth/lip synchronization and `non_diegetic_music: N/A`. Do not infer a generated H3 video from a copied prompt.

Source changes in text, adopted asset, base scene/character or shared scene make notes stale without deleting them. Referenced predecessor edits and source/reference-chain changes invalidate dependent shots iteratively. Waiting/gain/fades/spatial settings and estimated clip duration do not change clip source identity. Copy/TXT requires valid, complete data and a nonblank global scene. Cancellation/source changes/manual edits ignore late responses. Video edits merge the latest project without cancelling audio jobs; audio/mix and candidate undo fingerprints exclude video metadata. Undoing audio adoption preserves the current video plan so the changed source naturally becomes stale. Corrupt optional metadata drops independently while old V1 audio and drafts survive; duplication/revisions retain valid plans.

Data/helper verification: **4 files / 116 tests** in `data-tests-final.log` (new video-plan 39 plus persistence/library/candidate 77). Final full regression passes **86 files / 953 tests**, one existing opt-in file/test skipped (`full-tests-final.log`). Full TypeScript, ESLint, diff check and production Webpack build pass (`typecheck-final.log`, `eslint-final.log`, `diff-check-final.log`, `build-final.log`), including the existing successful Win32 SWC fallback. Historical October 1 production is **3001 / PID 25824 / `.next-clip-storyboard-production` / HTTP 200**; temporary 3002 is stopped. Native output stays on D:, with only the cache junction pointing to this evidence root's `next-cache`. Earlier PID12896 and all older dist/PID notes below are historical.

`browser-verification.json` records **three successful DeepSeek-v4-pro requests**: shared scene, independent third clip and fourth clip referencing the third. Prompts use exact current engineering dialogue rather than draft/previous dialogue, measured **3.24 / 8.59 seconds**, `fully_copy` and `N/A`. Fourth-clip continuity contains preceding visual/action/camera without preceding dialogue; a new fifth clip defaults to independent and an unadopted second clip cannot generate. Editing the preceding camera makes its dependent shot stale with notes retained/copy disabled; restoring it restores availability. Empty shared scene disables generation/copy. Reload preserves scene, shots, continuity and exact clipboard prompt. Planner's seven original texts remain exact, and its scene and enabled regenerate button survive reload. The current **22 voice clips**, title, dialogue and timeline labels/timing remain unchanged; **all 76 WAV SHA-256 values match** (`audio-hashes-before.json`, `audio-hashes-after.json`). Desktop **1768×1252**, **390×844** and **320×740** have no document width/height overflow and use inspector scrolling; mobile per-line entries select the correct panel and focus its visible storyboard tab. Console errors: zero. Viewport is restored to desktop and the fourth storyboard is the final deliverable view. TXT download was triggered; Blob bytes/filename have automated proof, but no browser download path/reopened file is claimed. Screenshots were inspected, not saved. **Zero TTS / zero video-generation calls**; no image upload, rendered H3 video or video-quality/listening acceptance.

Historical clip-storyboard recovery command only; use the top concise-H3 command for current production:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-clip-storyboard-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-01 H3 storyboard prompts

This section preserves the earlier first-step multi-shot feature and its verification. Its placement and deferred real-audio binding are superseded by the latest per-adopted-clip workflow above; do not treat those earlier limitations as instructions to remove the new binding.

The user approved adapting storyboards to the official H3 guide's section four and reference-format guidance already reviewed in the conversation. Read the [English spec](superpowers/specs/2026-10-01-h3-storyboard-prompts.md) / [中文说明](superpowers/specs/2026-10-01-h3-storyboard-prompts.zh.md). This remains an internal planning feature within Audio Quality V1, without a new roadmap stage. Implementation and verification are complete for text planning/export. Evidence/log root: `I:/AI/asmr-director-h3-storyboard/2026-10-01`. No H3 video output or video/audio-quality acceptance is claimed.

New generated storyboards use English visual/action/camera, retain Chinese dialogue directly from the original draft and carry optional `promptFormat: 'minimax-h3'`. Deterministic per-shot H3 copy and combined TXT export share a consistent `Subject1 (S1)`, `Picture1` as appearance/clothing reference rather than first-frame composition, and `Audio1` `fully_copy` as the complete final soundtrack at original speed and pauses. No new dialogue, ambience, effects or BGM; `non_diegetic_music: N/A`. Visible mouths follow audio timing and close during pauses/after speech. Keep actions continuous and camera movement restrained; never invent seconds or duration. The official alternative spelling is `partially_copy`, outside this iteration; do not use `partial_copy`.

Old Chinese storyboard records stay readable/editable and invite regeneration for English H3 prompts. Stale source text or invalid source mapping disables H3 copy/export while ordinary Markdown remains available with its established stale indication. Preserve save/undo/source/revision compatibility, complete ordered grouping, cancellation, late-response guards and the one-screen layout. The UI only prepares prompts for the user to pair with character references and corresponding TTS. There is no image upload, TTS synthesis/attachment, real audio or duration binding, H3 video API or generated video in this feature. Later measured-duration binding is deferred. Retain the previous uncommitted batch-download and text-storyboard work; no commit/push is requested. The text-storyboard runtime below is historical; use the latest clip-video runtime and restart command at the top of this handoff for current production.

Historical H3-iteration browser baseline: **22 timeline speech units / 7 Planner sections / 7 legacy Chinese shots**. The user has edited the timeline since the earlier 15-unit verification; preserve the current 22-unit project and never restore the older snapshot for a test. Export labels are `<Subject 1>`, `<Picture 1>`, `<Audio 1>` and `[Shot 1]`, with each task's `Source lines` identifying original draft section numbers. Final full Vitest (`--maxWorkers=4`) passes **77 files / 829 tests**, one existing opt-in file/test skipped. Full TypeScript, ESLint and Webpack build pass (`types.log`, `lint.log`, `build.log`); generated `tsconfig.json` edits were restored. The first suite ran concurrently with the build and an existing 205-run recording-pagination test exceeded its five-second limit; retain `tests-build-concurrent-first.log`. The full rerun after the build passed without changing that test or production behavior.

One real **DeepSeek-v4-pro** request returned seven English shots; seven Planner texts and current 22-item audio timeline labels/titles remained exact. The response still invented hair/outfit and complex turns, so those demo fields were edited through the UI. Model instructions now forbid inventing appearance from script settings, and every deterministic prompt gives `<Picture 1>` priority over invented gender/age/face/hair/outfit directions. The app was rebuilt with this correction; no second paid request was made, so the strengthened model guidance has request-contract proof rather than another real response. Final browser clipboard readback confirms the priority sentence, exact Chinese dialogue, `fully_copy` and `N/A`. Stale copy/TXT gating, undo and reload persistence pass. Clipboard fallback, TXT contents, invalid/legacy metadata and cancellation are automated-test covered. Desktop, 390×844 and 320×740 visual checks pass with no document overflow and internal Planner scrolling; viewport reset. Screenshots were inspected in the tool, not saved. Structured evidence: `browser-verification.json`. No TTS or audio-project adoption occurred.

Historical H3 production (superseded by clip-video above): **3001 / PID 17600 / `.next-h3-storyboard-production` / HTTP 200**. Temporary 3002 and earlier 3001 PIDs are stopped. Native output stays on D:, cache-only junction to `I:/AI/asmr-director-h3-storyboard/2026-10-01/next-cache`; preserve the batch-download temp root. Existing native SWC warning uses the successful WASM fallback. This is only the historical H3 recovery command; use the top clip-video command for current production:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-h3-storyboard-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-01 Planner text storyboards

The previous user request added editable text-storyboard generation to the existing first-step Planner with a simple separate prompt. Read the [English spec](superpowers/specs/2026-10-01-planner-storyboard.md) / [中文说明](superpowers/specs/2026-10-01-planner-storyboard.zh.md). This is an internal planning extension within Audio Quality V1, without a new roadmap stage. Implementation, automated checks, one real provider request and desktop/mobile visual checks pass. Evidence/log root: `I:/AI/asmr-director-storyboard/2026-10-01`. The later approved H3 refinement is tracked above rather than rewriting this historical verification.

Contract: Planner right-panel `文案` / `分镜` tabs share the bounded internal-scroll area. Text cards group adjacent speech units into approximately 6–12 shots, at most 24, with editable title/visual/action/camera and associated script. `POST /api/storyboard` accepts `{ provider, draft, instruction? }` and returns a version-1 storyboard with title, server-attached `sourceFingerprint` and `shots[{ id, title, sourceSectionIds, visual, action, camera }]`. The fingerprint uses title/scene/character and ordered section IDs/text; source edits preserve the storyboard with a stale indication, and undo can restore the relationship. Reuse existing provider configuration, cancellation and late-result guards; keep the prompt separate for later refinement.

Working-state persistence accepts temporary empty text and migrates older V1 records. Optional `PlannerSource.storyboard` follows adoption, duplication, revisions and candidate undo, outside audio Project JSON. Invalid storyboard metadata is dropped independently while valid script/brief survives. Loading source without storyboard clears the working storyboard rather than carrying another project's content. Existing selected-range script edits and the one-screen desktop/mobile layout are preserved. Adoption, duplication and revision restoration are covered by automated tests; the browser did not create or adopt a new audio project. No commit/push has been requested for this feature. Previous uncommitted batch-download work below is retained.

Verification: full Vitest **76 passed files / 809 passed tests**, one existing opt-in file/test skipped (`tests.log`); full ESLint (`lint.log`), final TypeScript (`types-final.log`) and Next production Webpack build (`build.log`) pass. A final new project-library test-fixture type was corrected without changing production code. The browser used configured **DeepSeek-v4-pro** once and returned seven shots / 28 editable shot fields from the unchanged seven-unit working script. Visual-field editing/undo, script-edit stale indication/undo and reloading every storyboard field pass. The existing audio project remains **15 speech units / 9 adopted clips**; no new audio generation or audio-project adoption. Desktop **1768×1252**, **390×844** and **320×740** have no document overflow and use internal Planner scrolling. Resetting to desktop and reloading again preserves all seven shots and fields. ArrowLeft switches to the script tab and End returns to the storyboard tab with correct focus. Console errors/warnings are empty. Tool screenshots were inspected but not saved as image files. Structured evidence is saved in `browser-verification.json`. `git diff --check` passes with only CRLF conversion warnings.

Historical text-storyboard production (superseded by H3 above): **3001 / PID 19916 / `.next-storyboard-production` / HTTP 200**. Previous PID 4380 has stopped. Build output stays native on D:, with only cache junction to `I:/AI/asmr-director-storyboard/2026-10-01/native-cache`. Temporary **3002 / PID 18584** has stopped; production 3001 remains running. Preserve the existing batch-download temp setting. The following is only the historical text-storyboard recovery command; use the top clip-video command for current production:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-storyboard-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-01 adopted-audio batch download

The previous user request added a visually restrained batch-download button for all generated and adopted audio in the current project. Implementation, automated checks, real API ZIP/audio and production-browser verification pass, including the final lint rerun after adding build-directory ignores. No commit/push was requested in that feature turn. Read the [English spec](superpowers/specs/2026-10-01-batch-adopted-audio-download.md) / [中文说明](superpowers/specs/2026-10-01-batch-adopted-audio-download.zh.md). This is an existing Audio Quality V1 export improvement, not a new roadmap stage. The previously committed extraction handoff below remains valid historical recovery context.

The header's green entry opens a compact folder-preview popover with adopted count, current spatial-switch explanation, empty/preparing/cancel/error/download-started states and viewport-bounded mobile behavior. Only current `asset_generated` timeline clips with consistent local clip assets are included; candidates, complete generation windows, history and project mixes are excluded. The ZIP has one project-title directory containing `无后处理/`, `后处理/` and `导出清单.json`, with paired timeline-ordered WAV names. Raw entries preserve the adopted source bytes. Processed entries preserve full source length, current clip gain/fades and applicable D/PCM settings; D retains 650 ms of tail. No per-clip master normalization, timeline truncation or loop repetition. Mono D fallback fails visibly; existing stereo is identified without promising new surround processing.

Files: shared `lib/asmr/batch-download.ts`, `local-batch-download.ts`, `stored-zip.ts`, the single-clip renderer in `project-mix-renderer.ts`, `POST /api/assets/batch-download`, `components/studio/batch-audio-download.tsx` and header/workspace wiring. Temporary packages follow I-drive spatial cache and are cleaned after failure/cancellation/stream completion. Server limits: one preparation at a time, 2,000 clips, 128 MiB/source, 10 minutes/clip, 1 GiB/archive. Verify actual code if implementation evolves before closeout.

Evidence root: `I:/AI/asmr-director-batch-download/2026-10-01`, logs `tests.log`, `lint.log`, `build.log`. Full Vitest: 72 files / 755 tests pass, one existing opt-in file/test skipped; targeted UI: 3 files / 24 tests, backend: 5 files / 35 tests (including existing mix-DSP tests). Full TypeScript, ESLint and production Webpack build pass, including the final ignore-configuration lint rerun. Independent backend read review found no required fix. Verified output: `.next-batch-production` on D:, cache-only junction to `I:/AI/asmr-director-batch-download/2026-10-01/native-cache`. Production at that verification: **3001 / PID 4380 / HTTP 200**; it is now superseded by the storyboard runtime above. The older dist/PID notes below are historical.

`live-api.zip` and `live-api-verification.json` verify a real POST using the current first adopted asset, without new TTS: 1,051,540-byte ZIP, all CRCs valid in standard Python `zipfile`, Chinese paired directories/manifest, source bytes unchanged (SHA-256 `9a40366cee0423a10cf252a71954b2c3f4648d5bf1ef9279897f7ecf07cf1e3f`), raw 3.21 seconds and real original-D stereo output 3.86 seconds/48 kHz. Production browser reload preserves all 15 unit texts, shows 9 adopted clips, and a real batch click reaches download-started success. Its download-event tool did not return a saved path, so the browser's nine-clip package was not reopened; do not claim the single-clip file proof verified every browser-exported asset. Desktop 1768×1252 visually inspected, 390×844 and 320×740 fit with viewport-contained popovers, Escape restores trigger focus, no console error/warning. Structured browser evidence is in `browser-verification.json`. Screenshot views were inspected but not saved as image evidence. No adoption, user project/storage change, new TTS or headphone-quality acceptance.

Historical batch-download restart command, retained for recovering that build; use the newer storyboard command above for current production:

```powershell
Set-Location 'D:/CodexWorkplace/asmr_director/apps/web'
$env:ASMR_NEXT_DIST_DIR = '.next-batch-production'
$env:ASMR_BATCH_DOWNLOAD_TEMP_ROOT = 'I:/AI/asmr-director-batch-download/2026-10-01/temp-downloads'
& 'D:/nodejs/node.exe' node_modules/next/dist/bin/next start --port 3001 --hostname 127.0.0.1
```

## Earlier — 2026-10-01 committed handoff snapshot

The user requested recording, committing and pushing this completed iteration for another conversation. This snapshot includes the accumulated semantic short-unit workspace, user-controlled ranges, one-screen layout, recognition inspection, bounded extraction and API fallback, not just the last endpoint change. Branch: **`codex/voxcpm2-product-generation`**; remote: **`origin`**. Use `git log -1`, `git status -sb` and the branch's upstream to establish the exact checked-out/publication revision; do not mistake historical “uncommitted/unpushed” notes below for the state of this handoff commit.

Read the [development and handoff record](records/2026-10-01-audio-quality-v1-semantic-workspace-handoff.md) for changed areas, evidence, current restart commands and remaining scope. The implementation described here has no unfinished delivery item. The parent **Audio Quality V1** stage remains in progress, including real SFX, vertical movement and general softer expression; listen to new user feedback before changing the accepted original-D behavior. Reuse the existing fixed roadmap, not a newly invented route.

Runtime rechecked at handoff: **3001 / PID 19500 / HTTP 200**, native generation lock absent. If the port stops, use the record's current command from `apps/web` with **`ASMR_NEXT_DIST_DIR=.next-semantic-build`**. `.env.local` still names an older output; historical restart examples below are not current. Use I: for scratch/cache/logs; D: had only about **35 MiB** free at handoff. No models, recordings, browser project storage or credentials are included in Git.

### Ending anchors and API boundary fallback

The Sept-24 user request extends extraction to punctuation-heavy targets and small ASR omissions, with explicit approval to reuse the configured external text API as a last resort. Punctuation already does not count in normalized content; words inside direction brackets still do. The original 90% equal-length substitution path stays compatible. A separate ending-anchor fallback accepts targets of at least 10 normalized characters, at most two ordered edits and at least 85% Levenshtein similarity. It requires the same first two characters, an existing whole-word endpoint, matching immediate continuation and independent two-sided quiet validation. Local anchors use 2–6 exact suffix characters. Swaps, moved characters, new repetition, ambiguous clause mappings and word-internal estimated timing are rejected. Internal pauses use unambiguous edit mappings to actual ASR word endpoints.

Only source-alignment failures with bounded local endpoint candidates reach the configured API, once with a 15-second deadline. It receives text and word indices, never audio or timestamps; it can select a listed endpoint or decline. A selected index is independently reanalyzed locally, cannot bypass content/quiet checks, and does not trigger new TTS. Both strict quiet and the existing validated noise-adapted two-sided method remain supported. The API's initial 400 was a missing literal JSON instruction; fixed without changing the model or credentials. Oct-1 live text-only verification returned HTTP 200 and endpoint index 13 in 644 ms.

Real local reanalysis of the user's exact target “来~~，面来啦！慢点儿吃，小心烫。汤也喝一点，暖胃。” succeeded at **0–7.11 seconds**, **88.8889%**, one substitution **啦 → 了** and one deletion **儿 → unrecognized**. Quiet is 7.00–7.55 seconds, final retained tail 110 ms; source is 22.56 seconds. This case used the local ending anchor without API or new TTS. Raw evidence: `I:/AI/asmr-director-ending-anchor/2026-09-24`. Oct-1 evidence and candidate metadata backup: `I:/AI/asmr-director-ending-anchor/2026-10-01`.

Saved derived candidate `vox_8ea1c310dc5641f0ae1cee3b70824b8e` for clip `voice_705043b8-7b9e-4594-b204-054bf2205bab`, preserving the old candidate `vox_d4766c98916e47b4ba1e1f9dc327f862` and source SHA-256 `1891dd45260888252fb4df29636eeeac5d70f8a7c4c6d3ca48b4e1259aa83f89`. No adoption. **The user has since edited following context in the current 15-unit project**; the derived candidate deliberately retains its original context fingerprint and may be previewed but not adopted as if generated for the new context. Never silently rewrite the provenance to remove that warning. See the [English spec](superpowers/specs/2026-09-24-ending-anchor-extraction.md) / [中文说明](superpowers/specs/2026-09-24-ending-anchor-extraction.zh.md).

Final closeout: **67 Vitest files / 734 tests passed** (one existing opt-in file/test skipped), **74 Python tests**, full ESLint, TypeScript, Webpack build and diff check passed. Production is **3001 / PID 19500 / `.next-semantic-build`**; no listener existed on resume. Override the older dist directory in `.env.local` when restarting. New candidate listing and audio HEAD return HTTP 200. Browser reload preserved all 15 unit texts; unit 11 / candidate 1 shows the 7.11-second extraction, 88.9% / 85% threshold, both character differences and the correct stale-context warning. Original-D playback completed at 7.76 seconds including its 650 ms room tail, with no media error or new console warning/error. The 1768×1252 page fits its viewport and both upper panels align at y=127–907.984375. `browser-proof.jpg` and `verification.json` are in the Oct-1 evidence root. No adoption or new headphone-quality claim. Keep new scratch on I: (D: had only 43 MiB free at resume). Existing `.next-semantic-build/cache` remains a junction to I:; no user assets or old builds have been deleted or moved. This verified state is included in the user-requested handoff snapshot above.

## Earlier — 2026-09-23 bounded text differences with verified extraction

The user authorized continuing extraction when most recognized text matches, with an explicit mismatch notice. Target content now permits **at least 90% normalized character agreement, at most two substitutions, equal length and no insertion/deletion/reordering/new repetition**. This supersedes the strict target-anchor behavior described in the Sept-21 entry below. Independent short targets still require the same whole-target threshold. Continuation anchors remain strict, and any nonfinal target with differences must have measured quiet (at least 160 ms, 80 ms either side) plus independent recognition on both sides. If a difference only appears after the exact-content fast cut, an additional bounded analysis pass establishes two-sided evidence. Final segment/word transcripts must agree. Internal clause pauses use actual whole-word boundaries after whole-target approval; no time is estimated from character proportions.

`recognition.contentComparison` records matched/different, similarity, threshold, substitution count and normalized compared texts. A reliable crop remains `checkStatus: passed` even when content is different, with a visible warning and folded character comparison; uncertain cuts still return the full original with `review`. TS validates comparison consistency and independently requires cut evidence for a nonfinal different-text success. Retry warnings are rebuilt from final group states so a successful replacement cannot inherit a stale full-original warning. Existing records without comparison remain compatible. See the [English spec](superpowers/specs/2026-09-23-tolerant-voice-extraction.md) / [中文说明](superpowers/specs/2026-09-23-tolerant-voice-extraction.zh.md).

Real reanalysis of the existing first-window recording succeeded: source range **0–2.45 seconds**, quiet 2.37–2.63 seconds, `two_sided` validation, 90% / one substitution **啦 → 了**, cropped ASR 回来了外面是不是很冷. No new TTS. A new derived candidate **`vox_e34bc7d50ffd440b95bff2828363aeaf`** was saved via the existing store; the old 23.36-second candidate and original WAV are unchanged. It is currently **candidate 1** in the user's first clip and was not adopted. Its provenance marks `reanalysisOnly` and `reprocessedFromCandidateId`. Original-recording history keeps its prior diagnostic; the new crop's current evidence is in the new candidate.

Verification: **65 Vitest files / 692 tests passed** (one existing opt-in file/test skipped), **54 Python mock tests**, full ESLint, TypeScript, Webpack build and diff check. Production is **3001 / PID 25872 / `.next-semantic-build`**; the port was not listening at turn start and was started after the build. Override `.env.local`'s older dist directory explicitly on restart. Browser reload preserved all 11 unit texts, the new candidate shows the 0–2.45 range/90%/third-character difference and plays to completion with no media error; original-D spatial playback includes a 650 ms room tail (3.10 seconds total). Page 1729×1280 fits its viewport and panels align; no new browser errors/warnings. No adoption or headphone-quality claim. Evidence, metadata backup, raw/candidate WAVs and logs: `I:/AI/asmr-director-tolerant-extraction/2026-09-23`. Native lock absent; all shared changes remain uncommitted/unpushed.

## Earlier — 2026-09-21 recognition inspection and boundary diagnosis

The user requested saved ASR text, a small frontend comparison, and investigation of fast-sounding speech, extraction failure and ellipsis strategy. The candidate and complete-original entries now have a collapsed **识别对照** showing the target, full-window ASR, cropped ASR when available and the failure stage/alignment evidence. Python checkpoints preserve bounded text/timestamps after source transcription; success, failure, timeout and cancellation carry that evidence through TS and original-recording APIs. No content/cut threshold was relaxed; complete originals, one native take and no automatic quality retry remain the contract. Read the [English spec](superpowers/specs/2026-09-21-voice-recognition-inspection.md) / [中文说明](superpowers/specs/2026-09-21-voice-recognition-inspection.zh.md).

Actual existing first-window ASR starts **回来了**, while the target starts **回来啦**. The strict first-three-character anchor rejects initial source alignment before boundary search. Measured quiet exists at 2.37–2.63 seconds (260 ms); ASR word timestamps misleadingly suggest only 100 ms. An independent diagnostic crop at 2.5 seconds still recognizes 回来了, while the right side recognizes 快进来. Do not claim no silence, successful extraction, or that ASR proves what the speaker actually pronounced. Full-window average recognized characters/second is 3.81 versus 3.94 and 4.32 in two accepted historical samples, with different texts and assembly; this does not establish an overall speed increase or a punctuation cause.

Ellipsis joining is explicitly in the historical best recipe. `pace=slow` is metadata, not a VoxCPM2 speed parameter; no post-generation time stretch was found. Runtime/reference audio/reference transcript match the Sept-14 run. **Correction to the earlier explanation:** 16 was the historical minimum padding baseline, not a universal maximum. The current semantic-window maximum of 16 was introduced to bound the 69-clause decoder failure; it is a new stability guard, not a historical listening conclusion.

Evidence: `I:/AI/asmr-director-recognition-inspection/2026-09-21`. `real-integration.json` verifies the actual TS → Python → error recognition path. The existing candidate `vox_f33328cbe274426286a088606b03592b` and its original trace were enriched with this ASR; metadata backups and the unchanged source-WAV hash are in `metadata-backfill.json`. No new TTS, text edits, adoption or audio replacement. Both HTTP listings and both frontend comparisons show the evidence; browser reload preserved all 11 units, panels align and the 1877×1280 document fits its viewport, with no console errors/warnings.

Verification: **64 Vitest files / 677 tests passed**, one existing opt-in test/file skipped; **38 Python diagnostic tests passed**, including cleanup of evidence between cut attempts; full ESLint, TypeScript and Webpack production build passed. The first unrestricted parallel test run hit the existing 200-run filesystem paging test's 5-second timeout; the established 4-worker/15-second run passed without changing assertions. Production is now **3001 / PID 29948 / `.next-semantic-build`**, with stdout/stderr in the new evidence root. Explicitly set the dist directory on restart; `.env.local` still names an older one. The native lock was absent. Shared changes remain uncommitted/unpushed; no new headphone acceptance is claimed.

## Earlier — 2026-09-21 first-unit native generation failure

The user's first semantic unit failed twice before producing a WAV. Reproducing the saved native input confirmed **69 clauses / 499 characters**, followed by `GGML_ASSERT(grid_y < USHRT_MAX)` during final AudioVAE decode (exit 3221226505, 53.935 seconds). The window implementation had only enforced the 500-character ceiling and was then given a 16-clause stability ceiling; this was not ASR rejection. The earlier claim that the maximum came from the accepted recipe was incorrect: that recipe used 16 as a minimum padding baseline.

Semantic context snapshots and final input now include at most **16 total target + following clauses**, with fillers only if needed. Target speech is never truncated; legacy unmarked multi-group behavior remains. Out-of-window edits no longer affect the candidate fingerprint. Native failures retain bounded server-local diagnostics after temporary cleanup and return safe classified messages. Evidence: `I:/AI/asmr-director-generation-failure/2026-09-21`; the bilingual semantic-workspace spec includes this correction.

Automated closeout: **64 files / 663 tests passed**, one existing opt-in file/test skipped; full ESLint, TypeScript, production Webpack build and diff check passed. Production is **port 3001 / PID 20008 / `.next-semantic-build`**. It was not listening when investigation began and is now restarted from the corrected build. Explicitly set `ASMR_NEXT_DIST_DIR=.next-semantic-build` when restarting because `.env.local` still names an older directory. This turn generated the user's selected first clip once through the production UI; no text edits or automatic candidate adoption were performed. All prior shared changes remain uncommitted and unpushed.

Real result: target 2 + following 14 clauses / 122 characters; TTS 33.679 seconds, end-to-end 70.387 seconds, one 23.36-second candidate `vox_f33328cbe274426286a088606b03592b`. Native generation succeeded. Alignment returned `uncertain_word_alignment`, retaining the complete original with review status; do not claim successful short-target extraction or new headphone acceptance. Candidate/original/spatial HTTP 200; browser playback advanced past 17 seconds without a media error. A browser-tab crash during verification was recovered by opening the same origin in tab 2; 11 saved units and the candidate remained. No browser storage reset, no adoption, no automatic retry. Lock absent. Trace: `I:/AI/asmr-director-voice-work/long-text/57dfefdd-1e15-4f1f-b663-067919bb3a96`; evidence `verification.json` includes runtime and test logs.

## Earlier — 2026-09-20 semantic units and viewport-sized workspace

The latest user authorized initial semantic short units shared by Planner and engineering, controls only on selection, project-context sliding-window voice generation, and a genuinely viewport-contained workspace. Read the [English spec](superpowers/specs/2026-09-20-semantic-script-workspace.md) / [中文说明](superpowers/specs/2026-09-20-semantic-script-workspace.zh.md). This supersedes the earlier transitional arrangement in which displayed Planner blocks remained large and voice semantic grouping was only internal.

- New generation uses compact `groups[].units`, sharing direction metadata once, and expands losslessly into `sections`; draft `segmentation: semantic` compiles to `semantic_unit: true` voice clips. Normally 2–3 clauses per unit, up to 4 for one action. Oversized units use the existing rule grouping fallback. Old drafts are not silently migrated; Planner's 文案设置 → 按语义整理短句 converts explicitly.
- New units use .18/.35/.6-second default waits and editable exact seconds. New/manual split/inserted semantic units default to long-text mode when VoxCPM2 is selected. Existing assets survive unrelated edits, original revisions survive structural edits, and adopted actual durations retain explicit waits.
- `getVoiceGenerationContext` derives only the next speech within 16 total target + context clauses and the separate 500-character safety limit (corrected 2026-09-21). Semantic long-text generation uses the selected clip as one target group without asking a model to repartition it; following clips provide context only. Only the actual last voice unit gets a natural independent ending. Candidate/bridge/adoption fingerprints include that context; editing it cancels in-flight work and invalidates stale candidates. Ordinary clip mode and unmarked legacy clips remain compatible.
- Outer `100dvh` layout, aligned upper panels and lower timeline use panel scrolling. Mobile switches script/sound panels and uses overlay drawers. Planner uses readable continuous text with selected-only tools. Global control styles inherit only font-family so requested compact sizes actually apply.
- Preserve the original-D implementation and advisory-check/original-delivery policies below. New scratch/cache/audio evidence belongs on I:. No commit or push was requested for these UI iterations.

Evidence: `I:/AI/asmr-director-semantic-workspace/2026-09-20`. The real two-unit VoxCPM2 check generated one nonfinal window with 12 neutral padding clauses and a distinct unpadded final unit. First target alignment returned `uncertain_word_alignment`; its complete 37.28-second original remained accessible. The final unit passed and produced 1.69 seconds. Both candidate and original URLs returned HTTP 200; each unit was generated exactly once. This is technical validation, not new headphone acceptance.

Final checks: **64 Vitest files / 652 tests passed**, one existing opt-in file/test skipped; full ESLint, TypeScript and production Webpack build passed. Real DeepSeek initial generation produced 149 characters / 9 units, adopted into 9 clips with exact text preservation and reload persistence. Desktop 1280×720 and 1024×600 plus mobile 390×844 all fit the document viewport; desktop panels align exactly and mobile overlay/focus behavior passed. Browser error/warn arrays were empty. Detailed measurements and logs are in the bilingual spec and `verification.json` under the evidence root.

**Current runtime: port 3001, PID 6168, `ASMR_NEXT_DIST_DIR=.next-semantic-build`, HTTP 200.** The older PID 19292 and preview port 3002 are stopped; the native generation lock was absent at closeout. **Restart trap:** `.env.local` still names an older directory; explicitly override the dist directory with `.next-semantic-build`. Its cache junction targets `I:/AI/asmr-director-build-cache/semantic-workspace`. The historical restart example below must use this new dist directory and current evidence root. All mutating browser tests used isolated port 3002; the production user's original six-unit project and text were confirmed intact by a read-only reload. The code and docs remain uncommitted and unpushed.

## Earlier same-day user-controlled ranges and workspace revision

The user has now approved a new correction to the existing Planner/engineering interaction: users choose text ranges for rewriting and generation, can edit while work is running, and need independent waits between their chosen segments. The engineering page now places two internally scrolling panels above a full-width timeline and prioritizes common sound/generation actions. This is not another numbered roadmap step or Audio Quality V1 acceptance.

Current implementation and recovery contract:

- Planner and engineering support selected-range AI rewriting plus manual edit/insert/delete/split/merge. Prefixes/suffixes outside an AI rewrite selection are preserved. Editing cancels affected requests; late results cannot overwrite a newer project, text or selection context.
- Engineering selected-range generation first splits the selected text into an independent voice clip and submits that clip. Internal long-text generation groups remain an engine detail, not the user's editing boundaries.
- Unaffected clips keep their audio. Text edits and split/merge operations invalidate the involved whole-clip audio because arbitrary character-to-audio alignment is unavailable. Prior project revisions and original assets/recordings remain; do not invent exact audio trimming from text-length ratios.
- Optional `pause_after` preserves the user's wait after actual speech duration. New Planner projects also compile their short/medium/long waits into this field; older saved projects without it retain compatibility. Adopting shorter or longer generated audio adjusts following timing while retaining the wait. Setting waits reuses audio; non-looping cue audio is not sliced.
- Left panel: editable script, range actions and waits. Right panel: current-range summary, reference voice, generate/cancel, candidates/current audio and complete originals; advanced controls are folded. D distance and horizontal motion controls, original playback/download and candidate undo remain.
- The accepted original-D renderer and **complete originals must always be delivered** policy below are unchanged. Real SFX, vertical motion and general softer expression remain Audio Quality V1 follow-ups.

Final verification: **62 Vitest files / 629 tests passed**, one existing opt-in file/test skipped; full ESLint, `tsc --noEmit` and the final production Webpack build passed. Logs are `tests-final.log`, `lint.log`, `lint-planner-final.log`, `typecheck.log` and `build-final.log` under the evidence root; `verification.json` records the final 629-test / PID-19292 snapshot. Existing Windows SWC/WASM fallback is unchanged. Isolated port-3002 browser checks verified the six-character `你还没睡吗？` selection split, unchanged surrounding text, a 1.7-second wait and timeline shift, reload, exact rewrite target, two desktop scroll containers and 390px mobile without horizontal overflow. No real TTS or LLM request was run for these checks, and no new headphone acceptance is claimed.

Current runtime: **port 3001, PID 19292, `ASMR_NEXT_DIST_DIR=.next-spatial-build`**. The previous PID 14524 and intermediate PID 30540 were stopped for the upgrades; temporary preview port 3002 is stopped. A read-only 3001 browser recheck confirmed the new layout and restored soft Chinese reference, with the user's `深夜回家，小安陪你吃碗热汤面` project still six sections / 4:50 and its text intact; browser error/warn arrays were empty. All mutating browser checks used the separate 3002 origin's sample project. Do not reset browser storage or alter the production project for testing.

Read the [English spec](superpowers/specs/2026-09-20-user-controlled-script-ranges.md) / [中文说明](superpowers/specs/2026-09-20-user-controlled-script-ranges.zh.md). Evidence root: `I:/AI/asmr-director-range-editing/2026-09-20`. These changes remain in the shared working tree; the user has not requested a commit or push for this iteration. The older `df30bb9` pushed-state and PID below are historical. Recheck the current process/build before restart and keep new scratch/evidence on I:.

## Earlier same-day delivery closeout — historical baseline

The user requested recording and pushing the completed work for the next session. Implementation commit **`df30bb9`** is pushed to `origin/codex/voxcpm2-product-generation`. This closeout changes documentation only; it adds no model runs or new listening acceptance. Read `AGENT.md`, `docs/PROJECT_MANAGEMENT.md` and the current priority in `docs/ROADMAP.md` before continuing. The existing roadmap remains the single route source; do not create a competing roadmap from a generic documentation template.

Current contract:

- **Checks cannot withhold audio. Every completed original must be available to listen to and download**, including during a task and after failed checks. The user separately confirmed retaining normal group extraction and assembly.
- A passed group uses the normal extracted opening. A failed/unavailable/timed-out check uses the full source with `review` warnings and continues. One native generation per group; no quality-triggered automatic retries. Full failed groups may include continuation, padding or repetitions. They are delivered for listening, not certified as correct speech. Explicit user adoption is retained.
- Original-D room/distance and continuous horizontal motion are already integrated (`e9c9d91`); keep that accepted sound. Do not restart D/E/F/G selection or treat spatial integration as wholly pending.
- **New storage goes to `I:/AI` where possible.** At closeout C: had 4.24 GiB free, D: 0.32 GiB and I: 82.24 GiB. Existing runtime/assets remain in place; do not move or delete old recordings, models or user projects as part of resuming.

Runtime snapshot (recheck processes before acting):

- Workspace: `D:/CodexWorkplace/asmr_director`; workbench: `http://127.0.0.1:3001/`, HTTP 200 at closeout. Production PID was 14524, using `apps/web/.next-spatial-build`.
- **Restart trap:** Git-ignored `apps/web/.env.local` still names `.next-spatial`, while the running server overrides `ASMR_NEXT_DIST_DIR=.next-spatial-build`. Set that process environment explicitly when restarting the verified build; do not accidentally serve the older directory.
- New native/ASR scratch and originals: `I:/AI/asmr-director-voice-work`; spatial cache: `I:/AI/asmr-director-spatial-cache`. `ASMR_VOICE_PIPELINE=auto` and `ASMR_VOICE_ASR_REUSE=auto`; current low memory selects serial/nonresident analysis. Do not force large-model overlap merely because the option exists.
- `apps/web/.next-spatial-build/cache` is a junction to `I:/AI/asmr-director-build-cache/production-current`. Keep server/static/type build output inside the app for dependency resolution.
- Shared lock remains `D:/CodexWorkplace/asmr_director_runtime/locks/voxcpm2-generation.lock` and was absent at closeout. A future lock must be inspected for its owner and all child PIDs before maintenance; do not release it while a child is alive.
- Local environment files, models, WAVs, browser projects and verification logs are not in Git. Never print the external API key or reset the user's browser storage.

If port 3001 is stopped, this starts the existing verified build in a hidden process; first confirm the port is free. No install or rebuild is needed just to resume:

```powershell
$voiceEvidenceRoot = 'I:/AI/asmr-director-audible-generation/2026-09-20'
$env:ASMR_NEXT_DIST_DIR = '.next-spatial-build'
$env:TEMP = "$voiceEvidenceRoot/tmp"
$env:TMP = $env:TEMP
$env:NODE_COMPILE_CACHE = "$voiceEvidenceRoot/node-compile-cache"
$env:CUDA_CACHE_PATH = 'I:/AI/asmr-director-spatial-integration/cuda-cache'
Start-Process -FilePath 'D:/nodejs/node.exe' -ArgumentList @('node_modules/next/dist/bin/next', 'start', '--port', '3001', '--hostname', '127.0.0.1') -WorkingDirectory 'D:/CodexWorkplace/asmr_director/apps/web' -WindowStyle Hidden -RedirectStandardOutput "$voiceEvidenceRoot/server-resume.stdout.log" -RedirectStandardError "$voiceEvidenceRoot/server-resume.stderr.log"
```

Verification already completed for `df30bb9`: 58 Vitest files / 579 tests passed (one unchanged opt-in spatial test skipped), 27 Python tests, ESLint, TypeScript and production Webpack build passed. Real two-group TTS/ASR returned the entire 34.91-second candidate despite both checks failing; first original was accessible at 32.593 seconds, total time 141.086 seconds, zero automatic retries. Raw and failed-group asset bytes match. Browser playback/seek-to-end/Range/download/reload passed against real originals; only extra busy/error responses were intercepted. These are delivery checks, not user listening approval or a controlled percentage-speedup benchmark.

Evidence: `I:/AI/asmr-director-audible-generation/2026-09-20/{full-tests.log,python-analysis-tests.log,build.log,lint-final.log,browser-verification.json,real-generation/report.json}`. Implementation and limitations: [English spec](superpowers/specs/2026-09-20-audible-generation-and-performance.md), [中文说明](superpowers/specs/2026-09-20-audible-generation-and-performance.zh.md). The separate dry-generation recipe is `D:/CodexWorkplace/通用细节经验/VoxCPM2_当前最优干声生成方案_2026-09-20.md`; its delivery-policy paragraphs are updated, with no spatial-processing recipe added.

At that earlier closeout, no implementation work remained open for the delivery fix itself. The subsequent range/workspace request is tracked above and takes precedence for current work. Remaining Audio Quality V1 work is real SFX, vertical movement and general softer expression; neither the delivery fix nor the range UI counts as their completion.

## Recent delivery context and workspace

Latest user policy (2026-09-20, supersedes the diagnostic-only fix below): checks must never withhold generated originals. Keep normal group extraction/assembly, but every complete native recording must remain listenable and downloadable. The product now publishes originals before checks, exposes historical recovery and paging, generates each group once, and continues with full source + review warnings if ASR fails/unavailable. No quality-triggered rerolls. Valid silent/step-limited WAVs are delivered with warnings; canceled or late-exiting native jobs retain any completed original. Explicit candidate adoption remains unchanged. Real two-group TTS/ASR verification returned 34.91 seconds despite both groups failing checks; first raw audio was listable at 32.59 seconds, total 141.09 seconds, no automatic retries, raw/group bytes identical. Resource-aware pipeline and per-task ASR reuse are implemented, but auto avoids overlapping or retaining heavy models on this low-memory machine. New scratch/originals use `ASMR_VOICE_WORK_ROOT=I:/AI/asmr-director-voice-work`; old D recordings remain accessible. Final evidence and checks: `I:/AI/asmr-director-audible-generation/2026-09-20` and paired `2026-09-20-audible-generation-and-performance` specs. Do not restore the old fail-closed quality gate when following historical docs.

Earlier diagnostic-only fix (2026-09-20, `6d75081`; delivery gating superseded by `df30bb9`): run `d805c739-b7b3-49fe-85a7-cfef6501546c` had two `uncertain_word_alignment` failures. Only take 3 was independently diagnosed: its 3.04–3.41 s quiet interval was valid, but whole-source ASR read 回来啦 while isolated ASR read 回来了. The helper now preserves `cut_text_mismatch` instead of reporting `no_verified_quiet_cut`. Two extra cuts in the same interval did not resolve the transcript difference and were not added. That diagnostic-only task did not generate new speech; its logs are under `I:/AI/asmr-director-voice-failure/2026-09-20`. The subsequent user decision requires delivering the original despite this failed check; the old refusal/retry behavior is no longer current.

Earlier D-integration closeout on 2026-09-20 (`e9c9d91`): 57 Vitest files / 520 tests (including the real Python adapter), 26 spatial Python tests, ESLint and production Webpack/TypeScript passed. A production browser recheck passed playback/seek, adopt/undo, edits without new TTS, remix/download/reload and desktop/mobile layouts without errors. Evidence: `I:/AI/asmr-director-spatial-integration/2026-09-20`; actual source generation and bit-exact D evidence are under September 14. No new TTS was needed for that spatial closeout specifically; the subsequent audible-delivery fix did run real two-group TTS/ASR on September 20. The workbench is on port 3001; the four historical listening pages are separate artifacts.

Latest delivery (2026-09-14): the user accepted the new colloquial original-D sample at port 8770 and requested production integration, recording and push. D now powers full voice previews and mix export, with fixed-distance orbit and orbit-approach controls. Dry assets/provenance remain unchanged; editing distance or motion reuses completed TTS. D mixes skip upward target normalization and only attenuate the whole stereo mix when the enabled limiter requires it. Four accepted D WAVs are byte-identical to product rendering; natural near/far RMS difference survives export (7.367683 → 7.367684 dB). See the paired `docs/superpowers/specs/2026-09-14-spatial-d-product-integration` specs for final verification, environment limitations and handoff instructions. Historical “spatial integration not changed/pending” entries below describe earlier experiments, not the current implementation. Audio Quality V1 as a whole remains in progress, including real SFX, vertical movement and general softer expression.

Primary Codex desktop workspace path:

- `D:\CodexWorkplace\asmr_director`

Current feature work is in the primary workspace:

- `D:\CodexWorkplace\asmr_director`
- Branch at the time of this handoff: `codex/voxcpm2-product-generation` (based on preparation commit `a7ba13f`).

Treat the repository root as the source of truth if the project is opened from another environment. The local runtime lives outside git under `D:\CodexWorkplace\asmr_director_runtime`.

## Product North Star

This project is an **AI ASMR director console**, not a generic AI ASMR generator.

The user should receive an editable sound project: structured timeline, storyboard, emotional beats, binaural positioning, generation metadata, validation, import/export, and eventually local regeneration. The durable product moat is the director layer and Timeline DSL, not a specific TTS or SFX model.

## Current Priority (2026-09-20)

The user accepted **AI 创意策划 / LLM Planner V1** for this iteration on 2026-09-08 ("暂时算是过了"), asked to record/push, and subsequently authorized VoxCPM2 implementation ("好，开始实施"). Immediate priority is **人声导演与真实 ASMR 音效质量 V1**. Base VoxCPM2 clip generation/candidate adoption/remix is technically verified. On 2026-09-09 the selected long-text route also passed real-workbench technical verification, including single-group regeneration and the candidate-to-export workflow. The user accepted the original-D colloquial motion sample and authorized its product integration on 2026-09-14. D is now integrated; real SFX and the remaining Audio Quality V1 controls remain unfinished. There is no numbered Step 11.

Latest spatial decision (2026-09-14): the user prefers original D over E/F/G and finds E's weaker distant echo/reverberation less spacious. Keep D as the listening baseline. The continuous orbits with the accepted old 34.75-second voice remain at `http://127.0.0.1:8769/`. The user then requested new, plain conversational copy: actual local VoxCPM2 generation is complete, producing a new 34.54-second source and four D paths at `http://127.0.0.1:8770/`. Six groups pass extracted ASR; final ASR covers 22/22 clauses in order with one 露/落 transcript difference. Eight 35.19-second WAVs, 38 numerical tests, original-D endpoint checks and real desktop/mobile playback/download verification passed. Artifacts and evidence: `I:/AI/asmr-director-distance-listening/2026-09-14-colloquial-source` and `2026-09-14-d-colloquial-motion`; see paired `docs/superpowers/specs/2026-09-14-d-colloquial-motion` specs. Previous outputs are preserved. The user subsequently accepted this source/motion version and requested product integration. D now supplies full voice previews and mix export; user projects are preserved. See the spatial product integration spec for implementation and final checks.

Planner design: `docs/superpowers/specs/2026-09-07-llm-planner-v1-design.md` and `.zh.md`. Accepted milestone `bd0d058` was pushed to `origin/codex/step10-product-workflow` on 2026-09-08.

VoxCPM2 design and implementation results: `docs/superpowers/specs/2026-09-08-voxcpm2-product-integration-design.md` and `.zh.md`. The first slice is complete: optional VoxCPM2 generation → candidate comparison → explicit adopt/undo → 48 kHz-compatible remix/export. The second slice implements the selected long-text mode, safe extraction, adaptive joins and individual group rerolls. Do not confuse technical acceptance with user listening acceptance or completion of Audio Quality V1.

Closeout checked on 2026-09-13: implementation commit `4d5f8ab` is present on `origin/codex/voxcpm2-product-generation`; a fresh fetch confirmed local and remote heads matched and the main workspace was clean. The user requested recording/pushing the completed integration before further work. This closeout updates documentation only and retains the 2026-09-09 verification evidence below; no new TTS, API generation or listening acceptance is claimed. Resume later with new product-sample feedback and the approved spatial/real-SFX work, not another base or long-text integration pass.

Planner implementation is accepted for this iteration; real external DeepSeek generation, section rewrite and project adoption have passed browser acceptance. Local Ollama acceptance remains pending memory recovery as a non-blocking follow-up. The studio has planning/editing views, separate locally saved creative drafts, local Ollama and configured external JSON-mode API options, single-section rewrite/cancel/undo, script download, and safe adoption into a new project. Draft metadata stays outside Project JSON. Do not represent unavailable sound suggestions as generated assets.

New implementation entry points:

- `apps/web/src/components/studio/planner-panel.tsx`: editable planner workflow, local save, request identity/cancellation, in-session undo, script download.
- `apps/web/src/lib/asmr/planner.ts` and `planner-persistence.ts`: creative contracts, deterministic voice-project compilation, independent working draft with original brief.
- `apps/web/src/lib/asmr/planner-provider.ts` and `apps/web/src/app/api/planner/route.ts`: local Ollama / configured JSON-mode API, bounded requests, one structural repair, safe errors and cancellation.
- `project-library.ts`: safe adoption plus validated entry/revision `plannerSource`; replacements clear source and revision restores recover it.
- Voice WAVs now record actual duration; `commitGenerationSuccess(..., { fitVoiceTiming: true })` extends underestimated Planner voice clips and shifts following timing. Only Planner voice generation ignores start-time changes in stale-result fingerprints; other edits remain protected.

Runtime configuration is documented in `apps/web/README.md` and `.env.example`. Default local model is the already installed `qwen3:1.7b`; default context is 8192, GPU layers -1 (automatic), explicit 0 enables CPU. The user has now configured and authorized their external DeepSeek V4 API.

Configuration follow-up: the user filled the key locally in Git-ignored `apps/web/.env.local`, using the official base URL, `deepseek-v4-pro`, and default provider `api`. GET `/api/planner` reports external configuration complete. Next dev automatically loaded the change; browser refresh updated the catalog without a service restart. There is currently no frontend credentials form. Saved drafts preserve their selected provider. Do not log or echo the key.

Initial Planner implementation verification (2026-09-07, before the UI cleanup below): 34 Vitest files / 260 tests passed, including 9 React StrictMode planner interaction tests with mocked provider HTTP responses. Full ESLint, TypeScript, production webpack build, and `git diff --check` passed. The existing Windows native SWC warning falls back to WASM; the build exits successfully. Browser checks covered form editing, unconfigured-provider and real-provider failure states, cancellation, reload persistence, and 1280px / 390px layouts without horizontal overflow.

Real DeepSeek browser acceptance (2026-09-07, about 22:20–22:25 HKT): the user's deep-night bookstore theme and 180-second target generated 《深夜书店的翻书声》, 6 sections / 380 readable characters. A real section-4 rewrite changed only its spoken text and direction; all other text fields were unchanged. Undo restored every original text field, then manual editing retained the revised text and direction (367 total characters). Adoption created `asmr_planner_20260907_142342`, 6 pending voice clips, estimated 02:55, valid project JSON, with the previous demo preserved and given a safety revision. Reload restored the project, draft and external provider; loading the project source matched every saved text field. The 390px long-draft layout had no horizontal overflow; console error/warn was empty. Two browser Planner POST actions were used; internal repair count and exact upstream token cost were not captured. Export was triggered, but the downloaded JSON contents were not inspected in this browser run; export boundaries remain covered by automated tests. No new audio was generated.

Remaining local verification boundary (2026-09-07): real Ollama generation failed on both GPU and a minimal CPU probe due to memory allocation. Evidence is under `D:\CodexWorkplace\asmr_director_runtime\planner-verification`, especially `real-generation-failure.json` and `cpu-probe-after-build.json`. Earlier automatic approval rejected restarting the task-started Ollama service and starting a separately configured fixture app, reporting only `blocked by policy`; no bypass was attempted. These historical failures do not block the verified external API path. The user's 2026-09-08 acceptance defers local-model acceptance without pretending it succeeded; the bilingual spec records that iteration boundary. One real external sample does not establish general artistic quality. Fixture responses / unit tests are not real LLM evidence.

## UI Information Policy and Current Cleanup (2026-09-07)

The user said the functionality was mostly usable, but the frontend was filled with unnecessary information and notes intended for the development team. Treat this as an explicit product correction inside the current Planner stage, not a new roadmap stage. Default surfaces should contain the current task's actions and creative content. Keep technical data behind optional disclosure controls. Do not reintroduce implementation explanations, marketing copy, workflow step banners or duplicate status messages into the main flow.

Planning now uses a task-focused header and a theme/settings column beside the script on wide screens, stacked on narrow screens. The project details dock and engineering import/export/reset controls belong to project editing only. Scene/character settings, per-section director/sound/performance fields and project-source loading are expandable. The script remains directly editable; rewrite, undo, download and adoption remain available. Required error, save-state and external-transmission/cost messages remain visible when relevant.

The project rail starts collapsed and no longer repeats the current project's header card. On mobile, the collapsed rail is hidden and the header's project button opens it. Editing and preview surfaces remove repeated IDs, status badges, statistics, placeholder waveforms and implementation notes. History, metadata, technical generation fields, non-empty track progress and quality details are expandable; actual generation/mix/analysis failures and actionable validation or audio problems remain visible.

This cleanup changes presentation, not domain/provider/generation behavior. Preserve the user's current 5-section / 203-character draft and existing projects; do not replace it with earlier verification samples or trigger a model call merely to check layout. Cleanup verification: all 260 tests passed; after final markup adjustments, all 9 Planner component cases, full ESLint, TypeScript and the production webpack build passed. Browser checks confirmed draft fields unchanged across reload, planning without the engineering dock, expandable director/rewrite inputs, and editing/preview controls retained at 1280px. At 390px, page width was 380px without horizontal overflow. Final refresh and interactions after 14:56 UTC produced no new error/warn logs; transient 14:47 JSX errors during editing were fixed before final checks. No model generation was triggered for these layout checks.

## Current State

The app is a Next.js frontend prototype at `apps/web`.

Current user-facing capabilities:

- Renders the "雨夜睡前陪伴" demo project from a validated ASMR Project JSON / Timeline DSL.
- Shows task-specific planning/editing views with a collapsible project rail; the right project details dock is rendered only for editing.
- Lets the left project rail and right project details dock collapse independently.
- `专注编辑` collapses both side regions together; when both sides are collapsed, clicking it again expands both sides.
- Keeps project-level operations `导出`, `载入`, and `重置` in the workspace header.
- Shows the approved C hybrid lightweight preview layer in the right project details dock.
- Allows selecting clips from Storyboard or Timeline.
- Shows lightweight generation-status dots on Timeline clips.
- Allows editing selected clip fields in Inspector.
- Exposes the selected clip asset details in the Inspector's expandable technical section.
- Syncs edits across Storyboard, Timeline, Inspector, Validation Panel, Project Details Dock, workspace summaries, Preview Layer, and Export JSON.
- Validates current project live via Zod schema.
- Highlights selected Clip Inspector fields when their schema validation issues map to editable inputs.
- Shows compact inline field messages while keeping the global Validation Panel as the full issue list.
- Shows voice-only Director Actions in Clip Inspector: `更柔`, `更近`, `左耳`, `右耳`, `停顿`, `降低`.
- Shows compact Timing Actions for the selected clip: `开始 -0.5秒`, `开始 +0.5秒`, `时长 -0.5秒`, `时长 +0.5秒`.
- Exports current project JSON from the workspace header.
- Autosaves current project to browser `localStorage`.
- Restores saved project on reload.
- Imports pasted JSON if schema-valid.
- Rejects invalid import JSON without replacing current project.
- Resets to the built-in demo project.
- Uses Chinese-first interface copy with short, clear button names while keeping technical abbreviations such as `ASMR`, `JSON`, `dB`, `LUFS`, and `seed`.
- Adds a local real Generation Bridge for selected voice clips, using mock only when `NEXT_PUBLIC_ASMR_GENERATION_MODE=mock`.
- Keeps runtime generation job state outside `AsmrProject` and out of exported project JSON.
- GPT-SoVITS/non-voice generation commits final asset state; VoxCPM2 returns a separate candidate and commits a successful asset only after explicit adoption. Failed/canceled candidates leave the project audio unchanged.
- Resolves `mock://asset/<clipId>/<jobId>` URIs to playable local mock audio at runtime.
- Resolves `asset://clip/<assetId>` URIs to `/api/assets/clip/<assetId>` for local generated WAV playback.
- Exposes selected clip `生成`, `重生成`, `重试`, and `取消` controls in Inspector.
- Enables selected clip preview in the right Preview Layer for both mock assets and local real `asset://clip/...` assets.
- Generates local semi-real WAV assets for `breath`, `sfx`, and `ambience` clips through the same selected-clip `生成` / `重生成` flow.
- Mixes generated `asset://clip/...` assets into a real full-project `asset://mix/...` WAV through the Preview Layer.
- Exposes Preview Layer project-mix controls: `生成整段`, `重混`, `试听`, `WAV`, and `取消`.
- Stores a versioned local multi-project library under `ai-asmr-studio:v1:project-library` and migrates the legacy single-project key.
- Lets users create, switch, duplicate, and delete local projects from the real left-rail project list.
- Keeps at most 12 recovery revisions per project, with manual `留版本` and safety revisions before replacement, reset, restore, and project switching.
- Analyzes real local clip/mix WAV assets through `GET /api/assets/analysis` and renders true 64-bar peak waveforms in Preview Layer.
- Offers expandable right-dock checks for schema validity, clip readiness, mix freshness, WAV analysis, channels, and peak headroom, while keeping actionable failures visible.
- Persists successful mix fingerprints in project-library metadata so stale or unverified mixes remain marked `需重混` after switching or reload.
- Surfaces `本地保存不可用` when browser persistence fails instead of claiming the project is saved.

Current product status: all fixed roadmap Steps 1-10 are implemented. Voice clips offer local GPT-SoVITS (default) or VoxCPM2 with normal/soft references and two reference modes. VoxCPM2 produces previewable candidates; explicit adoption persists the selected stable `asset://clip/...` reference into Project JSON. Breath, SFX, and ambience still use the procedural WAV renderer. Full-project mixes write stable `asset://mix/...` references into `exports[type="wav"]`, now at 48 kHz stereo by default with mixed-rate input support. Timeline DSL remains unchanged; candidate provenance/options/undo live outside exported Project JSON.

The user approved **人声导演与真实 ASMR 音效质量 V1** on 2026-07-13 and prioritized Planner V1 on 2026-09-07. Audio Quality V1 remains an approved unfinished named stage. Base VoxCPM2, semantic grouping, adaptive group pauses and original-D room/distance/horizontal motion are integrated. Real SFX, vertical movement and general softer expression remain unfinished.

## VoxCPM2 Product Slice (2026-09-08)

- UI: in engineering/editing view select a voice clip, choose `VoxCPM2` under `人声引擎`, select normal/soft reference and Reference-only/Combined mode, generate, preview, then adopt. Source details are collapsed. Generation options persist separately under `ai-asmr-studio:v1:voice-options`; GPT-SoVITS remains the default.
- Provider: `voxcpm2-profile.ts`, `voxcpm2-provider.ts`, `voice-provider-catalog.ts`, `local-voice-candidate-generation.ts` under `apps/web/src/lib/asmr`. Existing native CLI/profile and dual GGUFs are used without a new Python server. Combined sends both reference audio and prompt audio/text; punctuation is normalized to spaces with a trailing ASCII space. Server owns paths/parameters; private options do not enter the DSL.
- Runtime: one native generation at a time via a cross-process lock; bounded TTS/ASR overlap may share the reservation. Cancellation/timeout keeps the lock until all children exit. Per-call seed is random and recorded, CFG 2/timesteps 10/temperature 1/GPU layers 0/low-VRAM are fixed; 1–500 text characters, 120–600 step cap, five-minute timeout. GPU layers 0 still uses GPU. As of `df30bb9`, valid silent or step-limited WAVs are delivered with warnings. Unusable files cannot become valid candidates, but any completed original is retained for download. Checks do not certify pronunciation or text completeness.
- Persistence: `audio-candidate.ts`, `local-candidate-store.ts`, `candidate-acceptance.ts`; separate versioned manifest at `runtimeRoot/assets/candidates/voxcpm2-v1/manifest.json`, stable `asset://clip/...` WAVs. At most 12 unadopted candidates per clip. The old prototype manifest is not migrated. Atomic writes and bounded Windows sharing-violation retries protect concurrent access; inaccessible lock ownership is treated as busy.
- Adoption verifies ownership, source fingerprint, ready status and asset existence. Browser persistence succeeds before adoption is shown. A safety revision and `candidateAcceptance` metadata retain the prior project and Planner source; refresh-safe undo restores the full timeline and marks the mix stale. Later edits disable quick undo; existing recovery versions remain available. Actual voice duration extends undersized clips and shifts the later timeline. Invalid intermediate Inspector edits do not crash or overwrite the last valid saved project.
- Mixing: `pcm-audio.ts` plus `project-mix-renderer.ts` normalize 32/44.1/48 kHz to 48 kHz by default, preserve stereo channel phase, and retain existing mono spatial behavior. This is compatibility work, not the V2/HRTF spatial upgrade.
- Verification: 46 Vitest files / 340 tests, full ESLint and Webpack production build (including TypeScript) passed. Existing Windows native SWC warnings remain; WASM fallback builds successfully. Real CLI tests exposed an oversized executable hash limit, now fixed with streaming SHA256; Windows candidate-lock sharing races have deterministic regressions.
- Real acceptance: two local TTS candidates (Combined 5.6 s, Reference-only 6.4 s) were generated, previewed through browser audio, explicitly adopted and restored after refresh. Timeline growth, 8.6 s / 48 kHz stereo voice+procedural-breath remix and actual WAV download passed. Final isolated browser run has `errors: []`; desktop/390px layouts checked. A separate real request abort confirmed child exit, lock removal and unchanged candidate count. No external Planner model call was needed; the user's browser storage was not modified.
- Evidence: `D:\CodexWorkplace\asmr_director_runtime\voxcpm2-product-verification\2026-09-08\browser-result.json`, `real-cancel-result.json`, `browser-acceptance.cjs`, `real-cancel.cjs`, `accepted-mix.wav`, `downloaded-mix.wav`, `desktop-voice-panel.png`, `mobile.png`. Final browser pass reused the two previously generated real candidates to avoid extra TTS; timestamps/provenance are in the evidence. Browser harness supports `--resume`.
- Remaining at that historical checkpoint: user listening quality acceptance, the selected long-text recipe, V2/HRTF spatial product actions, and real SFX expansion. Long-text technical integration subsequently passed on 2026-09-09 as recorded below. The dirty `.worktrees/audio-quality-v1-round1` was left untouched; only selected ideas/code were adapted.

## VoxCPM2 Long-text Product Slice (2026-09-09)

- Entry: select a voice clip in `工程编辑`, choose `VoxCPM2` → `生成方式：长文分组`. Reference and text-analysis choices persist. Local analysis is the default; explicit external analysis reuses the configured Planner API. Candidates expose full preview/adopt and folded group previews/regeneration. Internal metadata stays folded.
- Recipe: preserve the target group plus all remaining original text and required fixed neutral continuation. On a passed check retain the target opening for normal assembly; as of `df30bb9`, failed checks keep the full group source with a listening warning. Every full original remains independently accessible. The last group is generated alone with a natural ending and no padding. Only joins use the accepted class-local rule. Limits are 500 source characters and 12 groups, not the historical sample's 16-clause length.
- Implementation: `voice-longtext-plan.ts`, `voice-longtext-planner.ts`, `voice-longtext-generation.ts`, `voice-longtext-result.ts`, `voice-group-analysis.ts`, `scripts/analyze-voice-group.py`, `voxcpm2-runtime-session.ts`, bounded NDJSON progress, existing candidate store and workbench. Rerolls reuse the stored plan and other group WAVs; first-group seed/parameters track the actual new take. Existing candidate warnings are conservatively inherited because some original audio is reused.
- Runtime: ASR is offline CPU/int8 faster-whisper large-v3, using `engines/gpt-sovits/env-comfyui-clone/python.exe` and the existing GPT-SoVITS ASR model under the external runtime. The spatial `.venv` lacks faster-whisper/OpenCC; readiness probes fall back to the working environment. Optional overrides are `ASMR_VOICE_ANALYSIS_PYTHON` and `ASMR_VOICE_ANALYSIS_MODEL`. Do not start a new ASR server or download weights at request time.
- Current delivery/runtime policy (`df30bb9`): one reservation covers planning and all active TTS/ASR children; each group generates once. Resource-aware overlap and task-scoped ASR reuse are optional, with auto defaults. Checks are advisory: publish the full original first, use verified extraction when available, otherwise assemble the full source with `review` warnings. Cancellation still prevents unintended candidate adoption/publication while preserving completed originals. Late exit recovers stable output and releases only its own lock after all children finish. ASR boundary logic remains available for passed-group extraction; it is not a delivery gate. The multiple-attempt counts below are historical evidence from the old implementation.
- Real model diagnosis: DeepSeek's default thinking consumed the structural request's 2048-token budget with no JSON content. Only official `api.deepseek.com` structural analysis now disables thinking; the actual retry returned five valid groups in 2.204 s with `deepseek-v4-pro`. Creative Planner behavior is unchanged. Local Ollama generation success remains unverified; initial failed external analysis exercised the disclosed rules fallback.
- Automated verification: **53 Vitest files / 465 tests**, **23 Python tests**, full ESLint and Webpack production build including TypeScript passed. Existing Windows native SWC warnings remain; WASM fallback builds successfully. Final logs are in the evidence directory below.
- Real full run `abf9b33d-b5f8-48b1-87e2-fc5b4b686788`: five groups, all ASR coverage 1, attempts `3/2/2/1/1`, assembled duration **20.352 s** (stored window **20.36 s**), joins `390/390/390/390 ms`. These new-script pauses do not replace the historical accepted sample's five pause values.
- Real reroll `7f500a66-0ec3-4a2c-99f2-a6736d2a1e2d`: first group regenerated successfully on one take, new complete candidate **20.57 s**, the other four group asset IDs unchanged. Final adapted helper also passed both previously rejected source takes with full coverage; the other original groups retain the strict verification path. Later metadata/warning fixes were regression-tested without rerunning audio or rewriting historical manifests.
- UI acceptance: actual full and individual-group playback, explicit adopt, timeline growth from 3 to 20.36 s, refresh-safe undo, readoption, **23.36 s / 48 kHz stereo PCM16** remix, WAV and project-JSON download passed. Download SHA256 equals the source mix. Final refresh preserves both candidates, the original adopted voice, undo and fresh mix. Desktop/390px layouts have no horizontal overflow; final error/warn logs are empty. Separate UI cancellation confirmed lock removal, zero published candidates and unchanged source.
- User-facing test project: **长文分组接入验收**, project ID `voxcpm2_longtext_acceptance_20260909`. Candidate `vox_4547649c0f954a2090f2b7de04462b2b` is adopted; newer `vox_fad988bc018d4688a58adac974a0d17d` is available to compare. The newer candidate is not automatically selected as a listening winner. Existing user bookstore projects/draft and the old dirty worktree remain intact.
- Evidence root: `D:\CodexWorkplace\asmr_director_runtime\voxcpm2-longtext-verification\2026-09-09`. Start with `browser-result.json`, `reroll-result.json`, `cancel-result.json`, `mix-verification.json`, `candidate-1.json`, `candidate-2-reroll.json`, `accepted-project.json`, `downloaded-mix.wav`, and `final-*.log`. Raw runs live under `runtimeRoot/voxcpm2-product/long-text/<run-id>`. Screenshots were reviewed in CUA output; no screenshot files are claimed.
- Boundary: this completes the selected long-text workbench integration's technical verification. ASR checks do not certify arbitrary script quality or stable softness/identity. Collect listening feedback on the new product samples, then continue the already approved spatial and real-SFX work; do not reopen fixed padding or the completed default-pause comparison.

## Audio Quality V1 Experiment Handoff (2026-09-07)

### Distance listening experiment (2026-09-13)

The user authorized the proposed fixed-source distance comparison. `tools/distance-listening/` now renders 80 offline PCM24 stereo WAVs for soft voice and a real CC0 brush: pan baseline / measured HRTF / rigid-sphere DVF / added room response, across ear/front/far/approach plus tours and natural/matched loudness. Output is `D:/CodexWorkplace/asmr_director_runtime/distance-listening/2026-09-13`; local `index.html` works beside `audio/`, and `serve.py` serves it with WAV byte-range support at `http://127.0.0.1:8767/`. Thirteen numerical tests, independent audio verification and real browser playback/seeking/download/desktop/mobile checks passed. Start with the bilingual `2026-09-13-distance-listening-experiment` spec and `tools/distance-listening/README.md`.

The user subsequently described the room impression as good and D as acceptable ("确实不错", "D我觉得还行"). This is positive initial feedback, not complete spatial acceptance. No product mixer, Timeline DSL, project storage, old worktree or TTS generation was changed. The HRTF is Viking A measured at 1 m; near field is a model approximation, and the room is first-order geometry plus a synthetic tail, not measured near-field HRTF/BRIR. The brush uses an attributed CC0 public MP3 preview (not original WAV), prepared with a shared 40 Hz high-pass to remove subsonic rumble. Matched static clips preserve ILD; approach still contains internal loudness changes. Do not treat technical success as a listening winner or completed product spatial integration.

### Distance algorithm refinements (2026-09-14)

The user's clarification asks for additional algorithm families plus improvements to room acoustics and near-ear/source orientation. Research covers BRIR, ISM/FDN/SDN, Paraspax, geometric propagation, neural binaural rendering and Ambisonics. BinauralGrad has code/checkpoint links; BinauralFlow has a public paper/demo but public code/weights were not confirmed. None was installed or run. Read the bilingual `2026-09-14-distance-algorithm-refinements` spec.

`refine.py`, `refine_room.py`, `source_geometry.py` generate a new D/E/F/G matrix: unchanged D algorithm; E second-order images + per-wall filtering + eight-line FDN; F onset-aligned ear-parallax interpolation + approximate frequency-dependent voice radiation on direct/reflected paths; G combines E/F. All paths get the same 74-sample interpolation guard. The same dry hashes are required. A left-front approach and fixed-position source rotation expose the changes; brushes get no mouth model.

Output: `I:/AI/asmr-director-distance-listening/2026-09-14`, served at `http://127.0.0.1:8768/`; original D output and 8767 remain intact. D: filled during initial rendering, so only the incomplete new output was moved to I: and regenerated. 27 tests and all 96 audio checks passed; max true-peak estimate -2.1000 dBTP, max loudness error 0.09761 LU, ILD difference <0.000001 dB. Cross-artifact static D and non-scalar reflection rotation checks passed. Edge playback/seek/mode/download/all metadata/file:// and 1280px/390px layout checks passed; screenshots inspected. See `verification.json`, `refinement-verification.json`, `browser-verification.json`. Subsequent feedback is now settled: D remains best for the user; E reduces the distant echo/reverberant spaciousness. E/F/G are not adopted. Do not request this comparison again as if it were still pending. Product mixer, storage, old worktree and TTS remain unchanged.

### Original D with continuous long-voice motion (2026-09-14)

The new user request is a longer continuous text moving around the listener at fixed distances or while approaching. Reuse `I:/AI/voxcpm2-evaluation/listening/longtext-deepseek-class-local-pause-20260904/03_deepseek_class_local_rule.wav`: accepted 34.75-second, 48 kHz mono PCM16, complete 16-clause/six-group voice, SHA256 `0311ca567eecb144c8a93558de4950135dde6833c584d0bbd4ead66de0e9e3e3`. The original ASR verifies ordered 16/16 coverage without repeated 12-grams. No fresh TTS, time stretching, repeated short lines or workbench changes were used.

`long_motion.py` and `motion_convolution.py` render four synchronized original-D trajectories: `orbit_near` 0.18 m, `orbit_mid` 0.8 m, `orbit_far` 1.75 m, and `spiral` 1.75→0.18 m. Distances are from head center. SOFA azimuth 90→450° means left→back→right→front→left, with 1.5 s initial and 2.5 s final holds. Spiral radius reaches 0.18 m at 27.105 s and stays there for the final 7.645 s of source audio. Each path has 353 keyframes, at most 100 ms apart, and preserves full convolution history/tails; original `render.py`/`near_field.py` hashes are unchanged.

Artifact: `I:/AI/asmr-director-distance-listening/2026-09-14-d-long-motion`, `http://127.0.0.1:8769/`, eight 35.4-second 48 kHz stereo PCM24 WAVs (four paths × natural/matched). Whole-clip matching preserves within-clip motion and interaural balance. The page keeps the same speech time when switching and exposes the transcript and preset model position in collapsed disclosures. Position is not a listening measurement. The old 8767 and 8768 outputs remain intact; continue writing large outputs to I: because D: is nearly full.

Evidence: 37 numerical tests passed in this session; `verification.json` reports max true-peak estimate -5.383748 dBTP, matched error 0.029475753 LU and ILD change 1.306728e-7 dB. `motion-verification.json` confirms unchanged original D code and source text, trajectory endpoints/wall clearance and held endpoint residuals <1.2e-7 against full static D convolution. `browser-verification.json` passes real playback, eight metadata loads, method/mode time preservation, position/full transcript, download hash, file:// and 1280px/390px overflow checks with no errors. Screenshots and server logs are beside the JSON reports. Reproduction and remaining approximations: bilingual `docs/superpowers/specs/2026-09-14-d-long-motion` and `tools/distance-listening/README.md`.

This 8769 artifact was followed by the new colloquial source at 8770. The user accepted that later original-D version and authorized its now-completed product integration. D-over-E/F/G is settled; do not reopen either comparison as an unresolved prerequisite. These offline artifacts remain historical evidence separate from the current workbench.

### Current status boundary

- The experiment assets, scripts, manifests, and listening records live outside Git under `I:\AI\voxcpm2-evaluation`.
- At the 2026-09-07 experiment handoff the product used GPT-SoVITS and procedural non-voice. Base optional VoxCPM2 was integrated on 2026-09-08; see the product-slice section above.
- The stage remains `in progress`: long-text automation passed real-workbench technical verification on 2026-09-09; original D integration is now implemented; real SFX expansion and the remaining spatial controls are not complete.

### User-approved direction and constraints

- Prioritize actual audible quality over adding UI or another bridge layer.
- Keep solutions free/local where possible. Paid providers are postponed, and the user cannot provide newly recorded material.
- Keep VoxCPM2 as a user-selectable candidate. For the tested soft Chinese reference, the user judged it substantially better than the current GPT-SoVITS result, but generic `soft` / `whisper` prompts remain too random to count as a stable director action.
- Let users choose the normal/soft reference and Reference-only/reference-text mode in the generation UI instead of hiding those choices.
- Use post-processing for left/right, horizontal/vertical motion, and distance. Direct prompts such as “朝左耳说” and “朝右耳说” produced no audible dry-voice direction and must not be presented as the source of direction.
- The accepted “更近” experiment is a combination: regenerate a lower, more intimate speaking posture, then apply the stronger V2 spatial treatment. The dry regeneration alone did not create a strong physical near-field effect.
- Procedural noise can remain a clearly labelled fallback, but the limited range and realism of ASMR SFX are still an unresolved main-line problem.

### Current best soft-Chinese long-text recipe

Current accepted output:

`I:\AI\voxcpm2-evaluation\listening\longtext-deepseek-class-local-pause-20260904\03_deepseek_class_local_rule.wav`

Use these exact meanings; do not shorten them to the ambiguous phrase “split generation”:

1. VoxCPM2 runs locally from the GGUF runtime with `gpu_layers=0` / low-VRAM mode. The accepted source material used `cfg=2`, `timesteps=10`, and `temperature=1` with `references\soft-16k-s16.wav`. Groups 1–5 came from long-opening runs with `seed=7901` and `max_steps=420`; the true-ending run used `seed=8201` and `max_steps=220`. These seed/cap values record exact sample provenance, not product defaults.
2. Supply the accurate reference transcript with its punctuation replaced by spaces and preserve one trailing ASCII space.
3. The six-group layout was first produced by local Ollama `qwen3:1.7b`; DeepSeek API (`deepseek-v4-pro`) later independently returned the same groups: `1–3 / 4–5 / 6–8 / 9–10 / 11–12 / 13–16`. The short/medium/long boundary classes used in the final pause rule are from DeepSeek. Both models analyze text only; VoxCPM2 generates the audio.
4. For each non-final group, put the **current semantic group at the start**, append the remaining full text and the fixed neutral continuation padding needed to retain the long-input setup, then generate the complete continuation. Normal assembly retains only the verified opening group. Under the 2026-09-20 delivery policy, every full original remains accessible, and failed checks use the full source with a warning even if it includes padding or later text. Do not change non-final generation into isolated short prompts. On 2026-09-08 the user explicitly chose to preserve padding as a default generation condition, recalling that earlier long generations became faster and sharper toward the end; its isolated causal contribution was not tested. Padding removal is not a pending experiment. The old harness kept 16 clauses / roughly 177–196 characters; these are reproduction facts, not a universal cap or permission to truncate new source text. Generate the last group separately as a true ending with natural final punctuation and no continuation padding.
5. Main long-opening candidates connect short clauses with Chinese ellipses. The exact seed8201 ending target is `……我会一直陪在这里……不催促你，也不会突然离开，直到困意自然地靠近。`: it keeps an opening ellipsis, a linking ellipsis after “这里”, natural commas, and a terminal full stop.
6. Keep complete originals and let the user audition candidates for incomplete text, large inhalations, electrical noise, rising pitch, voice drift or bad seams. These are listening/selection criteria, not grounds to hide audio or automatically regenerate it. A single seed is not a stable capability.
7. The accepted sample is a hybrid: groups 1–4 follow the long-opening rule; group 5 is a manual clean replacement taken from the middle of another continuous long generation because the normal candidate read “一点一点变得轻松” poorly. Groups 1–5 originate from seed7901 long-opening runs (group 5 from the middle of the clause-09-start run), while group 6 uses the accepted seed8201 true ending. These seeds document this sample's provenance; they are not recommended fixed defaults.
8. Only after the voice groups are selected should the whole result receive one loudness adjustment.

Pause rule selected by the user:

- In the accepted class-local output, retiming applies only to the five joins **between semantic groups**. The ten clause pauses inside those groups remain exactly as VoxCPM2 generated them; they are measurement/fallback evidence, not retiming targets. Do not silently expand this recipe to all 15 clause boundaries.
- DeepSeek classifies each boundary as short, medium, or long. It does not choose milliseconds directly.
- Class ranges/defaults are: short `120–260 ms` / default `180 ms`; medium `261–480 ms` / default `350 ms`; long `481–900 ms` / default `600 ms`.
- For a join, separately average the real internal short-clause pauses in the preceding and following groups, then average those two group means equally.
- If that value is inside the DeepSeek class range, use it. Otherwise use the mean of other measured natural pauses that have the same class and already lie inside its range. If none exist, use the class default. A measured `0 ms` participates in a group mean but is not a same-class fallback sample.
- All five semantic-group joins in the accepted text were classified medium. The raw local values were `260 / 0 / 200 / 440 / 290 ms`; the first three were outside the medium range and had no valid same-class fallback, so the final joins are `350 / 350 / 350 / 440 / 290 ms`.
- The user found both the fixed-350 and local versions natural and selected the local version overall because it is more adaptive.

Primary records:

- Chinese/English evaluation reports: `docs/superpowers/specs/2026-07-26-voxcpm2-evaluation-design.zh.md` and `.md`.
- Key listening conclusions and evidence index: `I:\AI\voxcpm2-evaluation\evidence\LISTENING_RESULTS.zh.md`. It is not a turn-by-turn log of every experiment from 2026-08-12 through 2026-09-03; use the package READMEs and JSON evidence for those details.
- Accepted-package README/READY: `I:\AI\voxcpm2-evaluation\listening\longtext-deepseek-class-local-pause-20260904`.
- DeepSeek classifications: `I:\AI\voxcpm2-evaluation\evidence\longtext-deepseek-v4-pause-classes.json`.
- Pause measurement: `I:\AI\voxcpm2-evaluation\evidence\longtext-deepseek-class-local-pause-measurement.json`.
- Source-generation provenance: `I:\AI\voxcpm2-evaluation\evidence\longtext-clause16-long-openings-generation.json` and `longtext-api-semantic-hybrid-final-generation.json`.

### Full-clause pause comparison — feedback received 2026-09-08

The following comparison previously lacked recorded listening feedback. On 2026-09-08 the user clarified that they had already listened and had forgotten to report back; the actual listening date is unknown:

`I:\AI\voxcpm2-evaluation\listening\longtext-clause16-opening-default-pauses-20260904`

- `01_original_long_generation_first_clause_only.wav` is the old 03 control.
- `02_deepseek_default_pauses_safe_retime.wav` changes only the 15 clause-boundary timings to the DeepSeek class defaults. It does not run TTS or change gain.
- It is a safe edge retime, not a simple silence insertion: 1525 ms of verified low-energy edges were removed and 700 ms of all-zero silence was inserted. A cropped side keeps at least an 80 ms word-edge guard and receives a 10 ms fade inside that guard; an edge with no safely removable leading quiet is left untrimmed. Spoken-body PCM is sample-exact.
- READY, source hashes, 16/16 ASR coverage, no clipping, and boundary checks pass. Whole-file ASR wrote the last “困意” as “昆依”, while the source and retimed spoken-body PCM are identical; this remains technical evidence, not a user confirmation of intact first/last sounds.
- User feedback received 2026-09-08: no noticeable difference between the original pauses and applying class defaults to all clause boundaries. No new winner was selected. Keep the accepted class-local semantic-group recipe as the current preference.
- This comparison is no longer pending and does not require a repeat listening request. The feedback does not establish complete equivalence or confirm that no word edges are clipped.

### Remaining risks and next-session entry

- This is the current best result for one soft Chinese reference, one text, and manually selected takes. It is not a universal best setting.
- Long-text generation still varies in inhalation, pace, pitch, timbre, and noise. Candidate generation plus automatic and human quality checks remain necessary.
- DeepSeek may incur external cost. Product behavior must keep a free local semantic splitter and fixed pause defaults as fallbacks.
- VoxCPM2 clip and selected long-text generation are registered in the Generation Bridge. Keep private provider parameters out of the Timeline DSL.
- Original D is now a product voice action; E/F/G remain unadopted experiments. Real SFX coverage remains limited.
- Ignore the rejected `longtext-local-tempo-pause` packages, including `longtext-local-tempo-pause-rejected-gain-measurement-20260904`; one archived READY file still says `ready` and points at the old package root, but the method was rejected because it incorrectly used speed/milliseconds-per-character logic that the user did not request.

The 01/02 listening feedback is recorded above and requires no follow-up comparison. Follow the bilingual 2026-09-08 integration design and extend the now-implemented candidate store/panel, explicit adoption/undo and real remix infrastructure. Preserve actual voice timing and Planner source metadata. Do not ask the user to re-approve the already approved audio-quality direction, and do not claim the stage is complete.

### Pre-implementation readiness findings (2026-09-08, historical baseline)

- Native CLI: `I:\AI\voxcpm2-evaluation\src\build-cuda-vs2017\bin\Release\voxcpm2-cli.exe`; both GGUF models and normal/soft reference WAVs exist. The external runtime profile is `D:\CodexWorkplace\asmr_director_runtime\audio-quality-v1\voxcpm2\profile.json`. CLI integration does not require a new Python server.
- Reuse source: `.worktrees/audio-quality-v1-round1`, branch `codex/audio-quality-v1-round1`, inspected HEAD `46d26d7`. It has candidate/accept/preview, 48 kHz and spatial foundations, but many dirty files and untracked Vox provider/profile modules. Recheck status and selectively port; never reset or merge the whole worktree merely to recover these modules.
- Correct old runtime integration: transcript mode must use Combined (`-r` plus prompt audio/text); preserve the transcript's trailing ASCII space; add low-VRAM, appropriate step limits, cancellation and resource exclusion. `gpu_layers=0` still uses GPU. Old in-memory undo and rejection of voice longer than its clip need replacement/adaptation.
- Before this slice the main mixer was 32 kHz and rejected mismatched rates. The required 48 kHz normalization/stereo preservation and persistent content-checked candidate adoption have now been implemented and verified; see the product-slice section.
- Old `integration-result.json` is a 2026-07-29 prototype success, not current-branch acceptance. Long-text experiment scripts contain manual replacements/cuts; port algorithms, not fixed-text packages. The old ASR helper's `env-comfyui-clone\Scripts\python.exe` path is missing; recheck the auxiliary environment before long-text implementation.
- This readiness pass was read-only outside documentation: no service startup, audio generation or model API requests.

## Real Generation Runtime Notes

2026-07-06 manual runtime proof:

- Runtime root: `D:\CodexWorkplace\asmr_director_runtime`.
- GPT-SoVITS repo: `D:\CodexWorkplace\asmr_director_runtime\engines\gpt-sovits\GPT-SoVITS`.
- GPT-SoVITS upstream: `https://github.com/RVC-Boss/GPT-SoVITS.git`; local checked commit `bf81cdb`; root code license observed locally is MIT. See `docs/THIRD_PARTY_RUNTIMES.md`.
- Python env: `D:\CodexWorkplace\asmr_director_runtime\engines\gpt-sovits\env-comfyui-clone`.
- API command used from the GPT-SoVITS repo:

```powershell
D:\CodexWorkplace\asmr_director_runtime\engines\gpt-sovits\env-comfyui-clone\python.exe api_v2.py -a 127.0.0.1 -p 9880 -c GPT_SoVITS/configs/tts_infer.yaml
```

- Local API endpoint: `http://127.0.0.1:9880/tts`.
- Voice pack: `D:\CodexWorkplace\asmr_director_runtime\voice-packs\default\voice-pack.json`.
- Reference audio: `D:\CodexWorkplace\asmr_director_runtime\voice-packs\default\reference.wav`, converted from the user's `D:\temp\音频.MP3`.
- ASR output for reference text: `D:\CodexWorkplace\asmr_director_runtime\asr\output\reference-input.list`.
- Current prompt text is Japanese ASR text:

```text
助けてくれたのかなあの時はありがとう今は財布持ってないから昼休みに非常階段に来てもらって
```

- Current voice pack language settings: `promptLanguage: "ja"`, `textLanguage: "zh"`; manual longer Chinese tests used `text_lang: "all_zh"`.
- Faster Whisper ASR model is downloaded under `D:\CodexWorkplace\asmr_director_runtime\engines\gpt-sovits\GPT-SoVITS\tools\asr\models\faster-whisper-large-v3`.
- Model file check on 2026-07-06: `model.bin` is `3,087,284,237` bytes; no `.incomplete` or `.lock` files remained; ASR successfully produced the Japanese transcript above.
- Successful single real TTS test: `D:\CodexWorkplace\asmr_director_runtime\assets\clips\manual-test-prompt-transcribed-ja-serial.wav`, duration `5.26s`.
- Successful manual "workbench-like" multi-clip ASMR test:
  - Mix: `D:\CodexWorkplace\asmr_director_runtime\assets\mixes\workbench-asmr-test-2026-07-06.wav`.
  - Manifest and clip WAVs: `D:\CodexWorkplace\asmr_director_runtime\assets\clips\workbench-asmr-test-2026-07-06\manifest.json`.
  - Duration: `59.53s`, format `32kHz mono PCM WAV`.
  - It was generated as six real GPT-SoVITS voice clips, then concatenated with short silences. This is a manual runtime proof, not product-integrated Step 9 project mixing.

Known runtime lessons:

- In GPT-SoVITS, `prompt_text` is the transcript of the reference audio, not the text to synthesize. The actual generated content is `text`.
- A Japanese reference audio should use a Japanese prompt transcript and `prompt_lang: "ja"` / possibly `all_ja`.
- Fake Chinese prompt text against Japanese reference audio produced poor / unstable output.
- PowerShell pipeline encoding can corrupt Chinese request text into `?`; send JSON through Python with proper UTF-8 handling or Unicode escapes.
- On the user's RTX 3060 Laptop GPU, GPT-SoVITS parallel inference can hit CUDNN memory allocation failures. A stable test path used `parallel_infer: false`, `split_bucket: false`, `batch_size: 1`, and API restart before generation.
- C: and D: space are critically low. Prefer `I:/AI` for new caches, temporary files and generated outputs. Existing D: runtime/models/assets remain in place; do not migrate or delete them without a separate scoped task.
- Cleared C drive Hugging Face / Torch / pip caches once during this work. Do not assume C drive has enough headroom.

2026-07-07 product integration:

- Roadmap Step 7 is now wired into the app for voice clips.
- Default local runtime config:
  - Runtime root: `D:\CodexWorkplace\asmr_director_runtime`.
  - GPT-SoVITS URL: `http://127.0.0.1:9880`.
  - Voice pack path: `D:\CodexWorkplace\asmr_director_runtime\voice-packs\default\voice-pack.json`.
  - App clip asset root: `D:\CodexWorkplace\asmr_director_runtime\assets\clips\app`.
- Environment overrides:
  - `ASMR_DIRECTOR_RUNTIME_ROOT`
  - `ASMR_GPT_SOVITS_URL`
  - `ASMR_VOICE_PACK_PATH`
  - `ASMR_CLIP_ASSET_ROOT`
  - `NEXT_PUBLIC_ASMR_GENERATION_MODE=mock` switches the UI back to the mock bridge.
- App routes:
  - `POST /api/generation/clip` accepts `{ project, clipId, reason }`, validates the project, only allows voice clips, calls GPT-SoVITS, saves a WAV, and returns `{ asset }`.
  - `GET /api/assets/clip/[assetId]` serves local generated clip WAV bytes as `audio/wav`.
- The browser-side local bridge emits the same queued/generating/succeeded/failed/canceled update shapes as the previous mock bridge. Runtime `jobId` and progress still never enter Project JSON.
- A generated voice clip stores only final asset metadata and a stable `asset://clip/<assetId>` URI in Project JSON.
- Playback resolution:
  - `asset://clip/<assetId>` -> `/api/assets/clip/<assetId>`
  - `mock://asset/<clipId>/<jobId>` -> runtime mock WAV data URL
- Verified generated app asset:
  - `asset://clip/voice_001_20260706T211523064Z_d3b95513`
  - Playback response: `audio/wav`, `241,964` bytes, WAV header `RIFF`.
- Cancel limitation for Step 7: cancellation is client-side best effort for the synchronous local provider. The UI cancels local commit / ignores late success, but GPT-SoVITS itself is not interrupted after a request is already sent.

2026-07-07 multi-type generation integration:

- Roadmap Step 8 is now wired into the app for non-voice clips.
- Non-voice provider: `apps/web/src/lib/asmr/procedural-audio.ts`.
- Supported procedural clip types:
  - `breath`: soft noise shaped with inhale/exhale envelopes.
  - `sfx`: friction noise for cloth / blanket / rubbing labels, with a tap-like impulse branch for future tapping labels.
  - `ambience`: rain-like continuous bed plus sparse droplet ticks.
- `apps/web/src/lib/asmr/local-clip-generation.ts` now exports `generateLocalClip`:
  - `voice` routes to GPT-SoVITS.
  - `breath`, `sfx`, and `ambience` route to the procedural renderer.
  - `generateLocalVoiceClip` remains as a compatibility wrapper.
- `POST /api/generation/clip` calls `generateLocalClip`, so the existing browser bridge and Inspector generation button work for voice and non-voice clips.
- Verified generated assets:
  - `asset://clip/breath_001_20260706T213815920Z_b55ae7b8`, playback `audio/wav`, `153,644` bytes, WAV header `RIFF`.
  - `asset://clip/sfx_blanket_001_20260706T213816276Z_0089677d`, playback `audio/wav`, `217,644` bytes, WAV header `RIFF`.
- Procedural generation is intentionally a local semi-real preview provider, not final studio-quality sound design. It exists to make the timeline contract real enough for Step 9 mixing.

## Step 10 Product Workflow Integration

- Product-library state lives outside `AsmrProject` in `apps/web/src/lib/asmr/project-library.ts`.
- Storage envelope: `version: 1`, `currentProjectId`, and project entries containing current project JSON, update time, revisions, and optional successful mix fingerprint.
- The legacy `ai-asmr-studio:v0:project` key is read once and migrated to `ai-asmr-studio:v1:project-library`.
- New projects reuse the demo timeline structure but clear generated assets and export results. Duplicates retain assets but receive a collision-safe project ID and no trusted mix fingerprint.
- Revisions are deduplicated, capped at 12, and validated to keep the same project ID as their parent entry.
- `replaceLibraryProject` protects any existing same-ID project before import/reset and clears its old mix fingerprint.
- `GET /api/assets/analysis?uri=<durable-uri>&bars=64` accepts only local clip/mix durable URIs, reads the D-drive WAV, and returns waveform/technical metrics.
- `apps/web/src/lib/asmr/product-quality.ts` derives six stable checks: schema, assets, mix, analysis, channels, headroom.
- Unknown or lost mix fingerprints are intentionally conservative: an exported WAV remains playable/downloadable but is marked `需重混` until a current successful mix fingerprint is known.
- Project JSON export remains unchanged and does not contain library records, revisions, fingerprint metadata, waveform arrays, or runtime analysis.

## Architecture Map

Core app:

- `apps/web/src/app/page.tsx` renders the studio with `demoProject`.
- `apps/web/src/app/api/generation/clip/route.ts` runs selected voice clip generation through the local provider and returns stable asset metadata.
- `apps/web/src/app/api/assets/clip/[assetId]/route.ts` serves local generated clip WAV bytes for playback.
- `apps/web/src/app/api/generation/mix/route.ts` runs local full-project mix rendering from generated clip assets and returns stable mix asset metadata.
- `apps/web/src/app/api/assets/mix/[assetId]/route.ts` serves local generated mix WAV bytes for playback and download.
- `apps/web/src/components/studio/studio-app.tsx` owns editable project state, runtime generation state, bridge callbacks, export, import, autosave, reset, validation, selected clip state, playback, director presets, and timing nudges. It uses the local real bridge by default and the mock bridge only when `NEXT_PUBLIC_ASMR_GENERATION_MODE=mock`.
- `apps/web/src/components/studio/project-workspace.tsx` composes planning/editing shells; planning hides the engineering details dock and returns its width to the creative content.
- `apps/web/src/components/studio/project-workspace-header.tsx` shows a planning header or compact editing identity/save state; focus and project-level `导出` / `载入` / `重置` actions are editing-only.
- `apps/web/src/components/studio/project-rail.tsx` renders the collapsible real local project library and project actions.
- `apps/web/src/components/studio/project-details-dock.tsx` renders the collapsible right dock and hosts Preview Layer, quality, version, and metadata surfaces.
- `apps/web/src/components/studio/project-workspace-badge.tsx` provides compact workspace badge display helpers.
- `apps/web/src/components/studio/preview-layer-panel.tsx` renders generation/playback/WAV controls, real analyzed waveforms and expandable non-empty track progress; no default count grid or placeholder waveform.
- `apps/web/src/components/studio/preview-waveform-placeholder.tsx` is the waveform renderer; the preview now passes real analyzed bars only.
- `apps/web/src/components/studio/project-quality-panel.tsx` keeps actionable issues visible and places the full six checks behind a disclosure control.
- `apps/web/src/components/studio/project-version-panel.tsx` renders recent revisions and recovery actions.
- `apps/web/src/components/studio/generation-slot-list.tsx` renders project/track/clip asset slot summaries.
- `apps/web/src/components/studio/storyboard-panel.tsx` renders chronological clip cards.
- `apps/web/src/components/studio/timeline-panel.tsx` renders fixed track timeline blocks and compact generation-status dots.
- `apps/web/src/components/studio/clip-inspector.tsx` edits selected clip fields, displays field-level validation state, exposes Director Actions, Timing Actions, selected clip asset slot, and selected clip generation controls.
- `apps/web/src/components/studio/validation-panel.tsx` shows live schema issues.
- The former `project-header.tsx` and `project-controls.tsx` were deleted; do not reintroduce project-level actions there.

Domain/data:

- `apps/web/src/lib/asmr/schema.ts` defines the Zod schema and TypeScript types for ASMR Project JSON / Timeline DSL.
- `apps/web/src/lib/asmr/mock-project.ts` is the canonical "雨夜睡前陪伴" demo project.
- `apps/web/src/lib/asmr/validate.ts` wraps schema parsing and clip flattening.
- `apps/web/src/lib/asmr/view-model.ts` contains display helpers and `flattenClips`.
- `apps/web/src/lib/asmr/ui-copy.ts` contains shared Chinese UI labels and validation-message translations.
- `apps/web/src/lib/asmr/edit-project.ts` contains immutable clip update helpers, selected-clip timing nudges, validation issue formatting, and selected-clip field issue mapping.
- `apps/web/src/lib/asmr/project-persistence.ts` contains import parsing, JSON serialization, and localStorage helpers.
- `apps/web/src/lib/asmr/project-library.ts` owns the versioned multi-project/revision envelope, legacy migration, mix-fingerprint metadata, and safe replacement helpers.
- `apps/web/src/lib/asmr/director-presets.ts` contains deterministic Director Action preset behavior for voice clips.
- `apps/web/src/lib/asmr/project-summary.ts` derives project-level summary metrics for the workspace shell.
- `apps/web/src/lib/asmr/generation-summary.ts` derives preview-layer generation counts and asset slots from `AsmrProject` without mutating the schema or export contract.
- `apps/web/src/lib/asmr/generation-bridge.ts` defines the backend-shaped generation bridge contract.
- `apps/web/src/lib/asmr/mock-generation-bridge.ts` implements the local mock bridge.
- `apps/web/src/lib/asmr/generation-project-state.ts` commits final generation success/failure into `AsmrProject`.
- `apps/web/src/lib/asmr/generation-runtime.ts` manages runtime-only generation jobs keyed by `jobId`, selected clip IDs, and project mix export type.
- `apps/web/src/lib/asmr/generation-view.ts` merges durable project data and runtime generation state into UI-ready controls, including selected-clip controls and project-mix controls.
- `apps/web/src/lib/asmr/mock-asset-resolver.ts` resolves `mock://` asset URIs to runtime-only playable WAV data URLs.
- `apps/web/src/lib/asmr/local-runtime-config.ts` reads local runtime paths and provider URL with D-drive defaults and environment overrides.
- `apps/web/src/lib/asmr/voice-pack.ts` loads and validates the GPT-SoVITS voice pack and prompt transcript.
- `apps/web/src/lib/asmr/gpt-sovits-provider.ts` maps voice clips into GPT-SoVITS `/tts` payloads and requests WAV bytes.
- `apps/web/src/lib/asmr/local-asset-store.ts` writes local generated WAVs and resolves safe `asset://clip/...` and `asset://mix/...` IDs.
- `apps/web/src/lib/asmr/project-mix-state.ts` derives mix readiness, updates `exports[type="wav"]`, and preserves a previous usable mix when remix fails.
- `apps/web/src/lib/asmr/project-mix-renderer.ts` decodes PCM WAVs, renders timeline-aware stereo project mixes, applies gain/fades/pan/distance/movement/loop/normalization/limiting, and writes PCM16 WAV output.
- `apps/web/src/lib/asmr/local-project-mix-generation.ts` reads local clip assets, calls the renderer, and saves durable mix assets.
- `apps/web/src/lib/asmr/procedural-audio.ts` renders deterministic local WAV files for breath, SFX, and ambience clips.
- `apps/web/src/lib/asmr/local-clip-generation.ts` ties project clip lookup, voice pack loading, GPT-SoVITS voice generation, procedural non-voice generation, and asset saving together.
- `apps/web/src/lib/asmr/local-generation-bridge.ts` implements the browser-side bridge for the local generation API.
- `apps/web/src/lib/asmr/playback-asset-resolver.ts` resolves `asset://clip/...`, `asset://mix/...`, and `mock://asset/...` playback URIs.
- `apps/web/src/lib/asmr/audio-analysis.ts` derives real peak bars and technical metrics from decoded PCM WAVs.
- `apps/web/src/lib/asmr/product-quality.ts` combines durable project readiness and optional WAV analysis into user-facing pass/warn/block checks.
- `apps/web/src/app/api/assets/analysis/route.ts` safely analyzes local durable clip/mix WAV assets.

Tests:

- `apps/web/src/lib/asmr/schema.test.ts`
- `apps/web/src/lib/asmr/view-model.test.ts`
- `apps/web/src/lib/asmr/edit-project.test.ts`
- `apps/web/src/lib/asmr/project-persistence.test.ts`
- `apps/web/src/lib/asmr/project-library.test.ts`
- `apps/web/src/lib/asmr/director-presets.test.ts`
- `apps/web/src/lib/asmr/ui-copy.test.ts`
- `apps/web/src/lib/asmr/project-summary.test.ts`
- `apps/web/src/lib/asmr/generation-summary.test.ts`
- `apps/web/src/lib/asmr/mock-generation-bridge.test.ts`
- `apps/web/src/lib/asmr/generation-project-state.test.ts`
- `apps/web/src/lib/asmr/generation-runtime.test.ts`
- `apps/web/src/lib/asmr/generation-view.test.ts`
- `apps/web/src/lib/asmr/mock-asset-resolver.test.ts`
- `apps/web/src/lib/asmr/local-runtime-config.test.ts`
- `apps/web/src/lib/asmr/voice-pack.test.ts`
- `apps/web/src/lib/asmr/local-asset-store.test.ts`
- `apps/web/src/lib/asmr/gpt-sovits-provider.test.ts`
- `apps/web/src/lib/asmr/procedural-audio.test.ts`
- `apps/web/src/lib/asmr/local-clip-generation.test.ts`
- `apps/web/src/lib/asmr/project-mix-state.test.ts`
- `apps/web/src/lib/asmr/project-mix-renderer.test.ts`
- `apps/web/src/lib/asmr/local-project-mix-generation.test.ts`
- `apps/web/src/lib/asmr/local-generation-bridge.test.ts`
- `apps/web/src/lib/asmr/playback-asset-resolver.test.ts`
- `apps/web/src/lib/asmr/audio-analysis.test.ts`
- `apps/web/src/lib/asmr/product-quality.test.ts`
- `apps/web/src/app/api/assets/analysis/route.test.ts`

Docs:

- `docs/ROADMAP.md` is the canonical top-level roadmap and the only hard source for product sequence.
- `docs/PROJECT_MANAGEMENT.md` defines project collaboration and roadmap-following rules.
- `docs/THIRD_PARTY_RUNTIMES.md` records external runtime projects, licenses, and asset ownership boundaries.
- `docs/AI_HANDOFF.md` is the high-signal recovery entrypoint.
- `docs/project-archive.md` is the running project archive.
- `docs/asmr导演早期设计.md` is the original product/technical vision.
- `docs/superpowers/specs/` contains approved specs.
- Starting 2026-06-17, approved specs should include a Chinese companion file named `*.zh.md` for user review and context recovery.
- `docs/superpowers/plans/` contains implementation plans.

## Data Model Facts

Fixed timeline tracks:

- `voice`
- `breath`
- `sfx`
- `ambience`
- `post_processing`

Important validation rules:

- Timeline must contain exactly one of each fixed track.
- `position.pan` must be between `-1` and `1`.
- Clip `duration` must be positive.
- Clip start/end must be within project duration.
- Emotion curve points must have `end > start`.
- Emotion curve start/end must be within project duration.

Generation persistence rules:

- Runtime `jobId`, progress, queued/generating/canceling state, and callback state stay outside `AsmrProject`.
- Successful mock generation commits `asset_generated` plus final asset metadata with a `mock://asset/<clipId>/<jobId>` URI.
- Successful local voice and non-voice generation commits `asset_generated` plus final asset metadata with an `asset://clip/<assetId>` URI.
- Successful local project mix generation commits only `exports[type="wav"] = { status: "exported", uri: "asset://mix/<assetId>" }`.
- Normal generation failure commits `asset_failed` and an error.
- Failed regeneration preserves a previous generated asset.
- Failed remix preserves a previous exported `asset://mix/...` when one exists; first mix failure writes a `wav` export with `status: "export_failed"` and `uri: null`.
- `mock://` URIs are resolved into data URLs only at runtime for playback.
- `asset://clip/...` URIs are resolved into local API playback URLs only at runtime for playback.
- `asset://mix/...` URIs are resolved into local API playback URLs only at runtime for full-project preview and WAV download.
- Exported JSON must not contain browser `blob:` URLs, `data:audio` URLs, runtime progress, or runtime job state.

localStorage key:

- Current: `ai-asmr-studio:v1:project-library`.
- Legacy migration source: `ai-asmr-studio:v0:project`; it is removed after successful migration.
- The library envelope is not Project JSON. Exported JSON remains one plain `AsmrProject`.

## Current Verification

Use these commands from repo root:

```powershell
npm.cmd run test --prefix apps/web
npm.cmd run lint --prefix apps/web
npm.cmd run build --prefix apps/web -- --webpack
```

Pre-Planner baseline verification (historical):

- `npm.cmd run test --prefix apps/web`: 29 test files passed, 184 tests passed.
- `npm.cmd run lint --prefix apps/web`: passed with 0 warnings.
- `npm.cmd run build --prefix apps/web -- --webpack`: passed. The default Turbopack build is not the verification command on this Windows environment because Turbopack reports an unsupported native binding and asks to use Webpack. The known SWC native binding warning can appear while Webpack/WASM still completes with exit code 0.
- Local dev server verification at `http://localhost:3000/`: page returned HTTP 200 with rendered app HTML.
- Step 9 API verification used a minimal schema-valid project with one generated local clip asset and called `POST /api/generation/mix`. It generated `asset://mix/step9_verify_project_wav_20260711T203915972Z_697118df`; `GET /api/assets/mix/step9_verify_project_wav_20260711T203915972Z_697118df` returned `audio/wav`, `128,044` bytes, WAV header `RIFF`.
- Step 9 user-facing showcase generated a 32 second mix through `POST /api/generation/mix`, reusing existing local clip assets `voice_001_20260706T211523064Z_d3b95513`, `breath_001_20260706T213815920Z_b55ae7b8`, and `sfx_blanket_001_20260706T213816276Z_0089677d`. It produced `asset://mix/showcase_step9_mix_001_wav_20260711T210548715Z_c39775de`; `GET /api/assets/mix/showcase_step9_mix_001_wav_20260711T210548715Z_c39775de` returned `audio/wav`, `4,096,044` bytes, WAV header `RIFF`. The WAV lives under `D:\CodexWorkplace\asmr_director_runtime\assets\mixes\app` and is not a checked-in repo asset.
- Earlier Step 7/8 browser verification remains valid for selected clip generation and playback: generated app assets include `asset://clip/voice_001_20260706T211523064Z_d3b95513`, `asset://clip/breath_001_20260706T213815920Z_b55ae7b8`, and `asset://clip/sfx_blanket_001_20260706T213816276Z_0089677d`.
- Step 10 browser acceptance at desktop and 390px width verified real project create/switch/duplicate, manual revision plus restore safety revision, independent/focus side-panel collapse, and zero horizontal overflow or console error/warning.
- Real waveform acceptance reused `asset://mix/showcase_step9_mix_001_wav_20260711T210548715Z_c39775de`: the UI rendered 64 bars (19 non-zero for this sample), and analysis reported 32.0 kHz, 32.0 seconds, stereo, peak `-6.1 dBFS`, RMS `-35.2 dBFS`.
- After code review hardening, importing an exported mix without a persisted fingerprint still renders/analyzes its real waveform but marks the mix `需重混` instead of falsely passing freshness.

Run locally:

```powershell
npm.cmd run dev --prefix apps/web -- --port 3000 --webpack
```

Open:

```text
http://localhost:3000/
```

## Recent Commit Trail

Planner milestone:

- `bd0d058 feat: add ASMR planner and simplify creative workspace` — recorded and pushed 2026-09-08.

Step 10 branch commits:

- `39f896b fix: preserve local workflow integrity`
- `96cbb5c feat: harden local product workflow`
- `1d21893 feat: add project quality report`
- `d0aaf7a feat: analyze real local wav assets`
- `b169196 feat: add local project library and revisions`
- `53154e5 docs: plan product workflow hardening`
- `da64a3a docs: design product workflow hardening`

Most recent generation bridge commits:

- `aed50b5 fix: use flattened clips in generation view`
- `2bee9bc fix: harden mock generation controls`
- `a024267 feat: wire mock generation controls`
- `acc91b9 test: harden mock asset WAV headers`
- `18e29c8 feat: resolve mock audio assets`
- `3bf98ae fix: handle terminal generation jobs`
- `863ce65 feat: derive runtime generation view`
- `848f8d6 feat: commit generated assets to project state`
- `7c2f429 fix: make mock generation cancellation immediate`
- `df9b14d fix: align mock generation bridge contract`
- `bf2ec6c feat: add mock generation bridge`

Recent preview/workspace commits:

- `44b9abf fix: expose timeline generation status accessibly`
- `04e3ce4 feat: show lightweight generation status`
- `59f373e feat: wire preview layer into project shell`
- `91cca6e feat: add preview layer components`
- `ad85af5 fix: align preview summary public types`
- `8dbd589 fix: refine preview generation summary`
- `b34b2c4 feat: derive preview generation summary`
- `1fffef3 docs: plan preview layer implementation`
- `f74568c docs: design preview layer before real audio`
- `b29129f feat: add collapsible project workspace shell`
- `154f973 feat: localize studio ui copy`
- `6dbee1a feat: add inspector timing actions`
- `cbfee19 feat: highlight invalid inspector fields`
- `b207728 feat: persist studio projects locally`
- `8d6b4c1 feat: add v0 editing loop`

## Recommended Next Work

Planner is accepted for this iteration. **Audio Quality V1** has resumed; base VoxCPM2 and the selected long-text product slice are technically verified. Local Planner recovery and broader script-quality evaluation remain follow-ups and must not prevent this priority switch. Do not ask the user to re-approve the already approved audio direction.

Proceed within Audio Quality V1 in this order:

1. Retain the accepted class-local semantic-group recipe as the implementation reference. Feedback on `longtext-clause16-opening-default-pauses-20260904` was received on 2026-09-08: the user had previously listened and noticed no clear difference. This selects no replacement winner and is no longer a pending listening task.
2. The bilingual `2026-09-08-voxcpm2-product-integration-design` first slice is implemented. Collect user listening feedback on the product's candidate workflow; keep the current restrained UI and do not repeat the completed base integration.
3. Long-text real-workbench verification is complete, including grouping, safe extraction, adaptive/fallback pauses, individual group rerolls and candidate-to-export behavior. Collect user listening feedback on the new product samples; keep GPT-SoVITS available and do not repeat completed integration, the accepted padding decision or pause comparison.
4. Keep the accepted original D as the current product baseline; room/distance and continuous horizontal motion are integrated. Collect feedback on the updated workbench and retain full-original delivery. Vertical movement and general softer expression remain Audio Quality V1 work. Do not reopen D/E/F/G or the old 8769 artifact as unanswered prerequisites, or imply direction comes from dry-voice prompts.
5. Continue the unresolved real ASMR SFX library/local-generation work; retain procedural audio only as a labelled fallback.

The fixed roadmap still has no numbered Step 11. The audio work above belongs to Audio Quality V1; Planner V1 is separately approved. Before each remaining integration slice, compare experiment assumptions with current code and keep the docs synchronized.

## Initial Product Path

The canonical roadmap is `docs/ROADMAP.md`.

Do not treat this file as a competing roadmap. Current summary only:

- Completed: roadmap steps 1-10.
- Accepted for this iteration: `AI 创意策划 / LLM Planner V1`; external DeepSeek workflow and UI cleanup accepted by the user on 2026-09-08. Local recovery remains a follow-up.
- Current priority: `人声导演与真实 ASMR 音效质量 V1`; base VoxCPM2 and the selected long-text route are technically verified, with new product-sample listening, spatial and real SFX work still remaining within the same approved stage.
- No numbered Step 11 has been created. Any different new top-level direction still requires user approval.

When the user asks “what next?”, first read `docs/ROADMAP.md`, then compare it with current project status before answering.

## Next Work Protocol

When the user asks "what next?", "what should we do now?", "理论上下一步是什么？", or any equivalent roadmap question, do not answer from fresh intuition alone.

First read `docs/ROADMAP.md`, `docs/PROJECT_MANAGEMENT.md`, and this file, then do a fresh project reality check before recommending work. At minimum, check current git status/recent commits and inspect the relevant files or app behavior when the route depends on implementation details.

Answer from `docs/ROADMAP.md`, `Recommended Next Work`, and current project reality using this shape:

```text
Documented path points to:
Current project reality check:
Already done:
Recommended next step:
Route adjustment needed?:
Why not the other options yet:
Needed doc/plan/implementation step:
```

If the documented path feels stale, conflicts with current implementation, or the implementation work reveals a design gap, say that explicitly and propose a documentation update before changing direction. Do not silently replace the roadmap with a newly invented one, and do not blindly follow stale roadmap steps when current project facts show they need revision.

## Do Not Do Yet

Do not invent a new top-level roadmap after the completed canonical 10 steps without user approval:

- A new model-quality/audio-editing v2 roadmap presented as already approved.
- A new mock-only or bridge-only milestone presented as required product progress.
- Turning adapter / API / provider wrapper work into a new top-level roadmap gate without user approval.
- Full DAW drag/drop timeline, cloud sync, auth, payment, publishing, and collaboration require a new user-approved scope.

Real project-mix rendering/export is no longer "Do Not Do Yet"; it was completed as Roadmap Step 9. Future work should build on the real `asset://clip/...` and `asset://mix/...` contracts instead of replacing them with another mock gate.

## Working Rules For Future Agents

- Speak Chinese to the user unless they ask otherwise.
- Treat `docs/ROADMAP.md` as the only top-level roadmap source.
- Read `docs/PROJECT_MANAGEMENT.md` before answering next-step / roadmap questions.
- Do not insert, rename, or reorder top-level roadmap steps without user approval.
- If the roadmap looks stale, explain the mismatch and propose a roadmap edit instead of silently changing direction.
- Prefer existing schema and helpers over ad hoc object manipulation.
- Keep Project Workspace, Storyboard, Timeline, Inspector, Validation Panel, Project Details Dock, Preview Layer, and Export JSON driven by the same `AsmrProject` state plus runtime-only UI state.
- Keep runtime generation state out of `AsmrProject`, localStorage project JSON, and export JSON.
- Use TDD for behavior changes in `apps/web/src/lib/asmr/`.
- After meaningful UI changes, run browser verification at desktop and mobile widths.
- Preserve the Studio Console visual direction: professional tool first, restrained ASMR atmosphere second.
- Keep docs updated when changing product direction, data contracts, or next-step recommendations.
- For new approved specs, keep the English spec and add a Chinese companion `*.zh.md` version.
- Treat roadmap questions as document-synchronized and project-synchronized work: check `docs/ROADMAP.md`, `Recommended Next Work`, `Next Work Protocol`, and current repo/app reality before recommending the next task.
