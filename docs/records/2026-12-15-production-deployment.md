# 2026-12-15 · Windows 独立生产部署

**所属阶段**　Audio Quality V1 配套部署，顶层路线和暂停项保持。部署分支 `codex/production-deployment` 基于正式提交 `d341caceb3624e3d6e6877816a71ced577902a8d`，未纳入旧工作树 29 项本地实验和试听记录。

**用户决定**　新主机将安装 Codex，独立完成策划、人声和 H3 视频生产，从空工程开始。旧工程、候选、浏览器库、录音与密钥不进入交付。交接入口为 [AGENTS.md](../../AGENTS.md) 与 [Windows 部署手册](../DEPLOYMENT.md)。

## 实现

- [安装入口](../../tools/setup.ps1) 对应 [配置生成器](../../tools/deployment/setup_host.py)，支持独立数据根、现有解释器或项目专属 Python 环境、FFmpeg、端口和 Web 构建。配置保存在忽略目录 `.local/deployment.json`。根目录启动命令使用新机本地构建，按端口和构建 ID 复用服务。
- 旧 D 盘默认回退曾让 Next.js 在一个路由跟踪清单中引用 68,647 个原机运行目录文件，首次默认堆上限构建失败。现改为生产模式显式配置路径，开发测试回退到工作目录内的临时路径。构建限制并发并设置默认 4 GiB Node 堆上限，保留用户明确指定的上限。
- [资源导入](../../tools/deployment/resources.py) 按 [固定清单](../../tools/deployment/resources.json) 逐文件检查路径、大小和 SHA-256。仅补齐缺件，保留不同内容的同名文件并报错。首次音色用 [voice.py](../../tools/deployment/voice.py) 和一条用户已授权的录音初始化。[自检](../../tools/doctor.ps1) 默认只读本地，显式提供地址才查询 ComfyUI 节点。
- 原机交付位置为 `I:/AI/asmr_director/artifacts/production-deployment/`。资源包 `ASMR-Director-Audio-v1.zip` 有 15 项，共 8,120,794,275 字节净内容。归档 8,120,796,685 字节，SHA-256 为 `00efc933eaf9910bf8275b21d908ca9eca71bad8c971c7ee971f75f3c5dcd1b0`。模型与二进制仅作私下迁移。

## 本机验收

1. 源文件与 ZIP 成员逐一核对哈希。在项目数据根的专用临时目录执行全量导入，再由安装入口重新核对全部落盘 SHA-256。定制 CLI 输出预期 Usage，原生命令行的 help 模式退出码为 1。
2. Windows Python 3.11 下 34 项部署测试通过，覆盖 ZIP64、冲突与链接、授权初始化、配置、自检和故障路径。Web 路径、音色和批量视频导出等 5 个测试文件共 71 项通过。变更的 TypeScript 文件定向 ESLint 通过。
3. 新检出目录独立执行 npm ci，再用安装脚本复用已安装的依赖、旧机两个解释器与 FFmpeg。Next.js 生产构建、类型检查及 21 页静态生成通过。最终构建 `dZnEoPIoTtpdvltSP5CZ6`。检测未配置音色时只缺参考项。用测试正弦波初始化后，本地自检无缺项，未接触个人录音。
4. 33171 隔离端口启动、重复启动复用同一进程、获取 VoxCPM2 目录和参考 WAV 均通过。测试实例已停止。原机验证日志和交付回执保存在 `I:/AI/asmr_director/qa/release/2026-12-15-production-deployment/`。

## 新机仍需验收

本机复用已有 Python 环境，未执行全新 GPU 环境的联网安装。未使用真实人声或调用策划 API、H3 和合片。新机需核对驱动、CUDA 11.x 原生运行库、PyTorch、ComfyUI 依赖与模型，按用户授权初始化参考声音，按照部署手册做新工程的短片验收。
