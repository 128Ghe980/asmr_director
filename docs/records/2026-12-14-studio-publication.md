# 2026-12-14 工作台启动、文案时长和中日语人声发布

分支 `codex/voxcpm2-product-generation`，上次发布 `a9bb6ad9320b002536d94631de49a8ca8d949bc2`。本次归档 Audio Quality V1 中已完成的三项工作。

- [启动工作台.cmd](../../启动工作台.cmd) 调用 [PowerShell 启动脚本](../../tools/start-studio.ps1)，使用数据盘的正式服务配置。工作台已运行时会复用现有服务。
- [文案时长提示](2026-11-19-planner-duration-preview.md)让用户查看、修改和采用偏短或偏长的完整草稿。视频导出仍按实际音频、尾音和留白核对单段 15 秒上限。
- [参考上传与日语切分](2026-12-14-reference-upload-and-japanese.md)支持直接添加中文、日语参考录音。录音语言与台词语言分开设置。日语窗口使用日语补句，找不到安全静音时会尝试按词间的低能量位置强切，保留完整原音并新增候选供试听。

## 验证

文案时长改动已通过 146 项测试和浏览器短长稿验收。参考上传与切分已通过 450 项 Web 测试、192 项 Python 测试、类型检查、lint 和生产构建。真实中日语上传后可试听并在刷新后恢复。普通日语切分在 5 个自然录音样本中有 1 个具备安全静音，其余 4 个保留原音。另一个 8.64 秒样本经实际强切入口得到 3 段候选，拼回的 PCM 与原音一致。切点仍需试听确认。详见[中日语约定](../specs/2026-12-14-reference-upload-and-japanese.zh.md)与 [English specification](../specs/2026-12-14-reference-upload-and-japanese.en.md)。

本次发布核对了两轮验收清单中的 43 个源码及测试文件，所有生产源码与本机部署目录一致。通过根目录命令启动工作台，确认 3001 首页返回构建 `DTBA9b0qzj6BpqsRqzu7c`，VoxCPM2 可用，正式参考列表有 7 项。沿用已通过验收的构建和测试结果，没有重新生成媒体。

## 范围和回执

共 58 个文件，含 43 个应用源码与测试文件、2 个启动文件，以及 13 个说明、规格和记录文件。原 28 项实验改动和独立 Irodori 试听记录保留在本地。用户录音、运行环境、QA 数据和机器配置不进入提交。

本次提交、远端分支 SHA、文件清单与校验结果保存在 `I:/AI/asmr_director/qa/reference-import/2026-12-14-zh-ja/publication-2026-12-14.json`。同目录的 `asr/summary.json` 记录真实切分结果，`browser/final-build-smoke.json` 记录最终页面检查。文案时长验证见 `I:/AI/asmr_director/qa/project-planner-repair/2026-11-17-duration-preview/final-verification-2026-11-19.json`。
