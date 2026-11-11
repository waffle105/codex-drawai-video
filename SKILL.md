---
name: codex-drawai-video
description: 在 Codex 中使用 DrawAI 的独立视频引擎创建、修改和渲染可编辑的 Remotion 动效视频工程，适用于用户提到 DrawAI、dsh-drawai、codex-drawai-video 或要求使用这套工具制作视频；不提供 DSH 画布侧栏或实时选区。
---

# Codex DrawAI 视频工作台

本技能移植自 fourzkw/dsh-drawai 的 Workbuddy 自包含引擎。无需 DSH，使用 `scripts/codex-wb.mjs`。CLI 原始说明在 `references/commands.md`，场景和时间轴契约在 `references/scene-contract.md`；出错读 `references/troubleshooting.md`。保留随附 LICENSE 与第三方素材声明。

用户给出内容后，以用户的时长、比例、风格、音频和交付要求为准：编写简报、分镜，`create` 建工程，编辑 `scene-N.tsx`，用 `preview` 或 `render --frame` 看关键帧，必要时出样片，按用户意图完成视频。用户要求成片时渲染 MP4 并检查画面、时长与音频。不要将测试帧或未查看的预览说成验收通过。保留 `timeline.json`、场景、素材等可编辑工程；声音文件与来源一并保存。文件优先使用工作区而不是技能目录。

Windows 命令（其他平台应自行检查依赖）：

```powershell
$wb = 'C:\Users\zyiho\.codex\skills\codex-drawai-video\scripts\codex-wb.mjs'
node $wb doctor
node $wb create --dir <工程路径> --spec 1920x1080@30 --duration 12 --segments 3 --prompt '<制作需求>'
node $wb spec scaffold --dir <工程路径>
node $wb preview --dir <工程路径> --at 1,3
node $wb render --dir <工程路径> --wait
node $wb qa --dir <工程路径>
node $wb export --dir <工程路径>
node $wb card search <关键词>
node $wb style list
```

分镜表和 `timeline.json` 保持一致。帧序列从 0 开始，`--range` 末帧不得超出总帧数减一。场景动画使用局部帧，随机动画须可重复。指定镜头卡时读对应 demo 源码；音效及其他外部素材保留来源和许可。相机、画面、配音、剪辑效果按实际任务设计，不强制使用特定模板。

适配边界：原 DSH 侧栏、画布节点、选区和视频回填未移植；CLI 只操作磁盘工程。`.drawai` 与独立工程的互操作应先验证，不能承诺实时同步。现有 `video-shotcraft` 工作台是另一个独立工具，工程格式与这里不同，不能未经适配直接导入。

官方素材包下载失败时，此版本允许缺省系统字体创建工程；`doctor` 会如实显示素材未就绪，工程不含原包字体、素材库，跨机字体可能变化。需要原风格或素材时获取上游素材包再重做视觉核验。渲染依赖自动初始化的视频运行时以及本机 Chrome/Edge；本机适配器会自动查找自带 FFmpeg / ffprobe，也允许用户用 `WORKBUDDY_*` 或 `DRAWAI_*` 覆盖。记录使用的素材、字体、环境与任何缺失，不能把未验证的声音、导出功能称为通过。
