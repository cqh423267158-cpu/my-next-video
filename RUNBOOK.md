# 项目运行手册

## 1. 项目定位

这不是单次成片工程，而是一条可复用的网页视频生产线。

它拆成 6 层：

1. `article`：原始素材和事实底稿。
2. `script`：口播稿，只负责语言节奏。
3. `outline`：章节、step 和素材计划。
4. `presentation`：网页画面和交互。
5. `audio`：云端批量语音合成。
6. `recording`：自动播放预览、录屏、最终导出。

你以后每一轮都按这条链走，不要反着来。

## 2. 单一事实源

这几个文件是“真相源”，别绕开它们：

- `article.md`：原始素材池
- `script.md`：口播母本
- `outline.md`：章节和 step 规划
- `presentation/src/registry/chapters.ts`：章节注册表
- `presentation/src/chapters/*/narrations.ts`：运行时语音和步进事实源
- `presentation/audio-segments.json`：云端 TTS 输入清单
- `presentation/tts.config.json`：音色和本地输出配置
- `presentation/scripts/cloud/tts-config.json`：AutoDL 端批量合成配置

## 3. 推荐推进顺序

### Phase 1. 内容定稿

顺序固定：

1. 整理 `article.md`
2. 写 `script.md`
3. 写 `outline.md`

检查点：

- 主题是否明确
- 口播是否顺
- 总时长是否合理
- 每章是否只有一个主要意思
- 有无真实素材支撑

### Phase 2. 画面开发

顺序固定：

1. 先做第 1 章样板
2. 样板确认后再铺剩余章节
3. 每章的 `tsx/css/narrations.ts` 一起收口

每章完成后检查：

- 每个 step 是否只有一个清楚意思
- 动画是否跟内容走
- `tsx` 的 step 数是否和 `narrations.ts` 对齐
- 是否有至少一个可视化载体，不是纯字切

### Phase 3. 本地校验与预览

```bash
cd presentation
npm run validate-chapters
npm run dev
```

这一步看：

- 章节注册是否完整
- step 是否对齐
- 页面是否能正常翻页
- 自动/手动模式是否都能跑

### Phase 4. 导出云端 TTS 输入

```bash
cd presentation
npm run extract-narrations
npm run prepare-audio-package
```

`prepare-audio-package` 会生成 `presentation/audio-package/`，里面主要是：

- `audio-segments.json`
- `reference.*`
- `README.txt`

### Phase 5. 云端合成

云端合成用 AutoDL 上的 `IndexTTS2`。

当前项目里，云端批量脚本和配置已经放在：

- `presentation/scripts/cloud/batch_synthesize.py`
- `presentation/scripts/cloud/tts-config.json`

常规做法是：

1. 把 `audio-package/` 上传到 AutoDL 的 `~/index-tts/batch-input/`
2. 把 `batch_synthesize.py` 和 `tts-config.json` 放到 AutoDL 的 `~/index-tts/`
3. 在 AutoDL 终端执行：

```bash
cd ~/index-tts
python batch_synthesize.py batch-input/audio-segments.json batch-input/reference.<ext>
```

输出会落到：

```text
~/index-tts/batch-output/audio/
```

同时会生成 `audio-timeline.csv`，方便你核对每条音频时长。

### Phase 6. 回灌本地

把云端结果下载回本地，放成这个结构：

```text
presentation/public/audio/<chapter>/<step>.mp3
```

不要改命名规则：

- 章节目录名必须和 `src/registry/chapters.ts` 里的 `id` 一致
- 文件名必须是 `1.mp3`、`2.mp3` 这种 1-based step 编号

### Phase 7. 音频完整性校验

```bash
cd presentation
npm run validate-chapters:audio
```

这一步通过后，才说明：

- 音频文件齐了
- 命名齐了
- 前端运行时能正确找到每个 step 的 mp3

### Phase 8. 最终预览与导出

```bash
cd presentation
npm run build
npm run dev
```

最后看：

- 手动翻页是否正常
- 自动播放是否顺畅
- 章节切换时音频是否连续
- 最终构建是否通过

## 4. 日常工作流

你以后每轮最稳的顺序就是：

1. 改 `article/script/outline`
2. 改章节 UI 和 `narrations.ts`
3. 跑 `validate-chapters`
4. 本地预览
5. `extract-narrations`
6. `prepare-audio-package`
7. 上传 AutoDL 云端合成
8. 下载回灌到 `public/audio`
9. `validate-chapters:audio`
10. `build`

## 5. 目录职责

### 根目录

- `article.md`：事实素材池
- `script.md`：口播正文
- `outline.md`：章节和 step 规划
- `README.md`：入口说明

### `presentation/`

- `src/chapters/*`：每章画面和 narration
- `src/registry/chapters.ts`：章节顺序和标题
- `audio-segments.json`：云端合成输入
- `audio-package/`：上传包
- `public/audio/`：最终 mp3 回灌目录
- `scripts/cloud/*`：AutoDL 端批量合成脚本和配置

## 6. 当前已知事实

- `validate-chapters` 已通
- `build` 已通
- `lint` 还留有历史问题，暂时不作为当前放行条件
- 当前音频链路已经改成云端 `IndexTTS2`

## 7. 最小启动命令

```bash
cd presentation
npm run validate-chapters
npm run dev
```

## 8. 最小音频闭环命令

```bash
cd presentation
npm run extract-narrations
npm run prepare-audio-package
npm run validate-chapters:audio
```
