# 项目说明

这个仓库已经是一个完整的“讲解型网页视频”生产线，不要再把它当一次性 demo。

## 项目定位

这套链路本质上分 6 层：

1. `article`：原始素材与事实底稿。
2. `script`：口播稿，只管节奏和说法。
3. `outline`：章节拆分、step 规划、素材计划。
4. `presentation`：网页化画面实现。
5. `audio`：按 step 批量合成语音。
6. `recording`：自动播放预览、录屏或最终导出。

## 当前主链路

`article.md` → `script.md` → `outline.md` → `presentation/src/chapters/*` → `audio-segments.json` → `AutoDL / IndexTTS2` → `presentation/public/audio/*` → 前端预览 / 成片校对

## 当前状态

- 文稿链路已成型：`article.md`、`script.md`、`outline.md` 都在。
- 前端链路已成型：`presentation/` 下 7 个章节、25 个 step 已落地。
- 云端音频链路已切到 `IndexTTS2`：本地负责打包，AutoDL 负责 zero-shot 合成。
- 运行时事实源已固定：`narrations.ts` + `audio-segments.json`。

## 入口文件

- [RUNBOOK.md](C:/Users/yang/.claude/english-APP/my-next-video/RUNBOOK.md)
- `article.md`
- `script.md`
- `outline.md`
- `presentation/tts.config.json`

## 最常用命令

```bash
cd presentation
npm install
npm run validate-chapters
npm run dev
```

```bash
cd presentation
npm run extract-narrations
npm run prepare-audio-package
```

```bash
cd presentation
npm run validate-chapters:audio
```

## 你真正会改的文件

- `article.md`
- `script.md`
- `outline.md`
- `presentation/src/chapters/*`
- `presentation/scripts/cloud/*`
- `presentation/tts.config.json`
- `presentation/src/styles/tokens.css`

## 基本规则

- `narrations.ts` 是运行时唯一事实源。
- 每个 `step` 对应一条 narration。
- `audio-segments.json`、`audio-package/`、`public/audio/` 都不能手改，必须靠脚本或云端结果重建。
- 先做第 1 章样板，再做后续章节。
- 本地只负责整理和验证，TTS 合成放到 AutoDL 云端做。
