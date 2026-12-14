# 文案时长提示与草稿采用

11 月 17 日用户要求时长不合建议的稿子也应展示，采用由用户决定。实现及构建于当日完成，11 月 19 日接续额度中断后的部署与验收。

此前在加入自动无台词段后，60 秒目标的实测回复出现约 52 秒台词加 37 秒动作，共 89 秒。程序因此按目标的 80%–120% 核对并请求一次修复，修后仍偏离就报错。历史原因及实际样本见[当时的记录](2026-10-28-performance-script.md)。

现在结构和必需内容完整的首稿会完整返回。目标上下 20% 和单段节奏用作界面提示，用户可以编辑、采用或重新生成。缺少必需动作、字段或合法结构时仍有一次修复机会，修好后仅时长偏离也可显示。提示随修改重新计算，使用生成该稿时的目标时长。视频导出按实际采用音频和留白检查单段 15 秒上限。

## 验证

- 10 个相关测试文件的 146 项测试全部通过，覆盖旧稿兼容、不同模板、单段建议、短长稿采用、结构修复和持续动作。包含当时目标 90 秒而估计 125 秒的真实回复回归，文本保留且只调用模型一次。
- 生产构建与 TypeScript 通过。三个生产文件与隔离构建源码逐字节一致。
- 在 3027 编译服务上调用真实策划接口，使用本地模拟模型返回固定内容。目标 60 秒的 36 秒、92 秒稿均返回 HTTP 200，各仅调用一次模拟模型，文字和秒数完整保留。旧构建相同输入均在两次调用后返回 502。
- 正式 3001 首页、静态资源、两个策划来源配置及 7 个音色参考检查通过。独立浏览器上下文中，60 秒目标的 24 秒和 84 秒文案都可显示并采用。另把 24 秒稿编辑到 48 秒，验证提示更新、草稿刷新恢复及采用后工程刷新恢复，三个用例均无页面错误。真实模型生成的内容质量仍由用户审阅。

## 运行与恢复

构建 `6uemKHuvBOanoF3tV8zOm`，运行目录 `D:/CodexWorkplace/asmr_director/.local/releases/planner-duration-preview/apps/web`。正式配置 `I:/AI/asmr_director/service/2026-10-16/start-production.ps1` 指向该目录，根目录的启动工作台命令随该配置启动。

QA 沿用 `I:/AI/asmr_director/qa/project-planner-repair/2026-11-17-duration-preview/`，查看 `build.json`、`overlay.json`、`tests-resume-2026-11-19.log`、`probe-before.json`、`probe-after.json`、`activation.json`、`browser-preview.json`、`browser-followup.json` 和 `final-verification-2026-11-19.json`。原启动配置备份在 `start-production.before.ps1`，指向上版 `project-create-planner`。回退时先确认 3001 的任务已结束，再恢复配置并重启。
