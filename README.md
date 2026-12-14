# ASMR Director

面向中文 ASMR 内容制作的本地优先创作工作台，将文案策划、人声制作、分镜设计和 ComfyUI 视频批量生成串起来。

已配置本机运行环境后，双击根目录的 [启动工作台.cmd](./启动工作台.cmd)，然后在浏览器打开 [ASMR 导演台](http://127.0.0.1:3001/)。启动脚本使用本机数据盘上的正式服务配置。服务在后台运行，重复双击会复用已启动的工作台。

- **文案与分镜**：按主题生成台词和无台词段。预计时长偏离目标时，仍可查看、修改并采用完整草稿。
- **人声制作**：在参考声音旁点「添加」，上传中文或日语录音。切分时默认根据台词判断语言，纯汉字的日语短句可在「更多生成设置 → 台词语言」中指定日语。
- **音频切分**：支持短句和整段。普通切分找不到安全切点时，工作台会自动尝试强制切分，成功后新增候选。
- **试听与选择**：保留原音和多个候选，由用户试听决定采用或重新生成。
- **视频批跑**：导出项目包，在另一台主机连接 ComfyUI；支持每镜多个候选、长时间等待、停止与断点继续，以及可选顺序合片。

当前开发版本位于 [`codex/voxcpm2-product-generation`](https://github.com/128Ghe980/asmr_director/tree/codex/voxcpm2-product-generation)。运行与本地模型配置见[网页应用说明](https://github.com/128Ghe980/asmr_director/blob/codex/voxcpm2-product-generation/apps/web/README.md)，视频批跑器用法见[批跑器说明](https://github.com/128Ghe980/asmr_director/blob/codex/voxcpm2-product-generation/tools/comfy-batch/README.zh.md)。模型、运行环境及音视频素材需另行准备。

项目仍在持续开发，当前进度见[项目路线](https://github.com/128Ghe980/asmr_director/blob/codex/voxcpm2-product-generation/docs/ROADMAP.md)。
