# ASMR Director · Windows 新机部署

适用分支为 `codex/production-deployment`，制作功能基于 `d341cac`。[部署验证记录](records/2026-12-15-production-deployment.md)列出了实际验证范围。新机建立空工作台，旧工程、草稿、已生成的音频、个人音色及 API 密钥均不转移。

## 1. 核对输入和主机

1. 从 [项目仓库](https://github.com/128Ghe980/asmr_director) 检出部署分支。在已有工作区先确认改动和分支，不覆盖同名目录。首次交接可对照随包说明中的提交号。由 Codex 执行时先读根目录 [AGENTS.md](../AGENTS.md)。
2. 使用 Windows x64、支持所需 CUDA 功能的 NVIDIA 显卡和驱动。核对显存、可用磁盘、已有 Python 和 ComfyUI，确认 H3 流程能在此机器运行。原机为 Node.js 24.13.0，安装脚本默认使用 `py -3.11`。后文独立 Python 命令也须改用 `py -3.12` 或对应解释器。源码、node_modules 和 .next 放本机 NTFS 盘，避开 exFAT 对 Next 文件跟踪的影响。数据根可使用单独数据盘。不要用盘符根、共享的 AI 目录或公共临时目录作为项目数据根。
3. 需要 Git、Node.js 与 npm、Python 3.11 x64 和 FFmpeg。若只装了 Python 3.12，可在两个 PowerShell 脚本指定 `-Python` 解释器路径。无需安装旧机的 GPT-SoVITS 服务即可使用本流程的 VoxCPM2。
4. 定制人声 CLI 依赖 Windows x64 的 CUDA 11.x 运行库、cuBLAS、NVIDIA 驱动和 VC++ x64 运行库。旧机使用 CUDA 11.6。自检查找 cudart64_110.dll、cublas64_11.dll、cublasLt64_11.dll、nvcuda.dll、msvcp140.dll、vcruntime140.dll 和 vcomp140.dll。按缺项从官方安装对应运行库，确认新进程 PATH 可见。PyTorch 的 CUDA 环境单独配置，无需降级现有 ComfyUI。
5. 资源文件 `ASMR-Director-Audio-v1.zip` 为 ZIP64，共 **8,120,796,685 字节**。使用 NTFS 或 exFAT 传输，FAT32 装不下。另留约 7.56 GiB 给解包文件，并预留 Web 构建、虚拟环境、H3 模型和成片空间。无需手动解压。

资源包 SHA-256 为 `00efc933eaf9910bf8275b21d908ca9eca71bad8c971c7ee971f75f3c5dcd1b0`。在仓库根开启 PowerShell，按新机位置修改这些示例变量。

```powershell
$root = 'E:\AI\asmr_director'
$zip = 'F:\production-deployment\ASMR-Director-Audio-v1.zip'
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne '00efc933eaf9910bf8275b21d908ca9eca71bad8c971c7ee971f75f3c5dcd1b0') { throw 'ZIP SHA-256 mismatch' }
```

[文件清单](../tools/deployment/resources.json) 只包括定制 VoxCPM2 CLI、两份 GGUF、Whisper large-v3、中文强制对齐和 Viking HRTF。保留原许可与署名，供用户自有主机部署。参见 [第三方运行环境](THIRD_PARTY_RUNTIMES.md) 和 [原生补丁说明](../tools/voxcpm2-runtime/README.zh.md)。HRTF 为 [Viking Dataset v2](https://doi.org/10.5281/zenodo.4160401)，Spagnol、Miccini 与 Unnthorsson，CC BY 4.0。勿将包发布到 Git 或公开下载地址。

## 2. 安装

先确认 3001 空闲，已被占用时在首次部署命令追加 `-Port 其他端口`。选定端口后保持固定，浏览器工程按访问地址隔离。命令中路径含空格时保留引号。

**方式 A · 新建独立 Python 环境。** 在目标机核对 Torch 2.8.0 的 CUDA 构建与显卡驱动是否兼容。下例采用原机的 cu129，按实际选择兼容的官方索引。使用 `-InstallPython` 才会在数据根的 `runtime/python` 下分别安装分析与空间音频环境。保留 ComfyUI 的现有环境。

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\setup.ps1 -DataRoot $root -Archive $zip -InstallPython -TorchIndexUrl https://download.pytorch.org/whl/cu129
```

**方式 B · 复用环境。** 指定两个已有解释器。识别与中文强切共用分析环境，需要启用了 CUDA 的 PyTorch。空间音频环境使用另一组依赖。参见 [分析依赖](../tools/deployment/requirements-analysis.txt) 和 [空间依赖](../tools/deployment/requirements-spatial.txt)。

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\setup.ps1 -DataRoot $root -Archive $zip -AnalysisPython 'E:\envs\analysis\Scripts\python.exe' -SpatialPython 'E:\envs\spatial\Scripts\python.exe'
```

- 如 FFmpeg 不在 PATH，加 `-FFmpeg '实际的ffmpeg.exe完整路径'`。安装脚本支持只指定一个现有解释器，使用 `-InstallPython` 补装另一个。未安装 Python 依赖时仍可先部署 Web，后续用 doctor 核对缺项。
- 安装程序校验文件清单、大小和 SHA-256。仅补齐缺件。发现不一致会中止，保留已有文件。中断后可用相同命令续装。完整导入后可省略 `-Archive`，此时只校验落盘资源。单独校验命令为 `py -3.11 -B tools/deployment/resources.py --data-root $root`。
- 默认执行 npm ci 和 Next.js Webpack 生产构建。安装脚本会在仓库重建 Web 依赖，请使用独立检出目录，避免对运行中的服务更新。工作台已停止且锁文件和已安装依赖一致时可加 `-SkipNpmCi`。只准备资源和本机配置可加 `-SkipWeb`，首次启动前仍须完成构建。
- 自动生成的 `.local/deployment.json` 用于绑定本仓库、端口、资源路径和解释器，包含运行配置，不含密钥。更新时复用原路径。使用本地 API 时在 `apps/web/.env.local` 设置服务配置。无需复制旧机的目录联接、虚拟环境或启动脚本。

## 3. 初始化一条音色与策划服务

当前版本网页添加音色前会先读取已有的 profile。只在用户指定一条有权用于合成人声的录音并确认授权后，执行以下命令。可以用新录音，建议 3 至 8 秒，支持 1 至 30 秒、32 MiB 以内的 WAV/MP3。日语使用 ja，中文使用 zh。原文可选，提供时追加 `--transcript '原文.txt'`，文件须为 UTF-8。

```powershell
$cfg = Get-Content -LiteralPath .\.local\deployment.json -Raw -Encoding UTF8 | ConvertFrom-Json
py -3.11 -X utf8 -B tools/deployment/voice.py --data-root $cfg.dataRoot --ffmpeg $cfg.env.ASMR_VOICE_REFERENCE_FFMPEG --audio '已确认授权的录音.wav' --language zh --confirm-consent
```

工具保留输入原件，将转换后的音频放到 `runtime/voice-references`，新建 `runtime/voxcpm2/profile.json`。已有配置会被保留。后续在工作台添加其他声音。未提供录音时 doctor 会报告缺项并返回非零。可继续启动和验证其他模块，列明人声功能尚未就绪。

文案和分镜使用本地 Ollama 或用户指定的兼容 API。参照 [配置示例](../apps/web/.env.example) 设置提供方、地址和模型。API 密钥只由用户在本机填写，勿放进聊天、Git 和交付包。修改后重启工作台。Codex 登录和工作台策划服务分别配置。

## 4. 自检、启动与验收

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\doctor.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\doctor.ps1 -ComfyUrl http://127.0.0.1:8188
.\启动工作台.cmd
```

自检默认不联网。给出 ComfyUI 地址才读取该服务的节点清单。可以在安装工作台后、安装音频节点前各运行一次。自检只检查文件大小、配置、解释器、模块和可见节点，未运行真实模型。重复启动会复用对应构建的服务。默认访问 [本地工作台](http://127.0.0.1:3001/)，自定义端口以本机配置为准。启动日志在数据根 `service` 中。

1. 用新工程生成短文案，制作一句人声，检查试听、采用、切分、空间处理和 WAV。刷新并重新启动后确认新工程能重新打开。
2. 准备无台词动作和接续台词两镜，补齐 ASMR 声音设计，从「批量下载 → 视频包」导出。H3 模型、文本编码器和 VAE 不含在音频资源包里，对照 [工作流](../tools/comfy-batch/workflow_api.json) 检查 ComfyUI 实例。动作接续还需要支持多路音频输入。
3. 增强合片用导出包的完整 `custom_nodes/asmr_director_audio`，其中有引擎和 HRTF。仓库内同名目录为适配文件。核对已有节点后按 [节点说明](../tools/comfy-batch/custom_nodes/asmr_director_audio/README.zh.md) 补缺项，在无任务时安排重启。不要盲目替换共享环境。
4. 解压视频包，双击 `run.bat`，选择角色图和实际服务地址，先检查项目，再取消只检查并勾选「合并顺序预览」。真实短片需要 GPU 时间。检查口型、动作与声音、合片文件。保留整个 `outputs/`，以相同参数验证断点继续不重复提交。详见 [批跑器说明](../tools/comfy-batch/README.zh.md)。
5. 报告本机启动入口、数据与成片路径、已通过和未实测项目。检测不到 H3 或缺少授权录音时如实列出，避免把首页可访问当作完整制作验证。

## 5. 更新与维护

仅在确认停止对应实例后更新源码和运行安装脚本。先查看本地改动、上游版本与资源清单变化，保留本机配置和数据。不要拷贝或清空浏览器配置。单独重建时可用 `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\setup.ps1 -DataRoot $root`。本机资源仍会重新校验，不重复导入 ZIP 或替换首条声音。
