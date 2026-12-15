# ASMR Director · Codex 入口

先读 [AGENT.md](AGENT.md) 和 [目录规则](docs/STORAGE.md)。本分支用于在 Windows 新机独立部署，保留项目既有路线。新机部署或排障先按 [部署手册](docs/DEPLOYMENT.md) 执行，检查当前分支和实际机器环境。

- 从空工程开始。用户无需迁移旧工程、浏览器数据或历史音视频。只导入本次音频资源清单。使用用户指定且授权的参考音色，不能代用户确认授权。
- 源码、私有数据和共享模型分开管理。新机确定一个独立数据根，依据 `.local/deployment.json` 判断实际路径。旧机盘符及历史回执仅作溯源依据。不要修改旧工作台、共享模型或其他项目。
- 模型、密钥、.env.local、录音、打包文件和真实机器配置不进 Git。沿用已有 ComfyUI，检查其节点和模型后再补缺项。不要用安装脚本更新共享 Python 或改动无关工作流。
- 用 `tools/setup.ps1` 部署，`tools/doctor.ps1` 自检。脚本自测命令为 `py -3.11 -X utf8 -B -m unittest discover -s tools/deployment -v`。报告缺项、真实验证结果与启动入口。自检、模拟或 dry-run 不能替代真实生成和合片。
- 当前目标是部署并验证制作链路。涉及产品规划和功能改动时遵循 AGENT.md 的项目管理、固定路线和文档同步要求。
