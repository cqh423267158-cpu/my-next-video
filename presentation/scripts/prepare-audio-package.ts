/**
 * prepare-audio-package.ts — 为云端 IndexTTS 合成准备上传包
 *
 * 用法:
 *   npm run prepare-audio-package
 *
 * 读取 audio-segments.json 和参考音频，打包到 audio-package/ 目录，
 * 方便上传到 AutoDL 执行批量合成。
 */
import { readFile, copyFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const PACKAGE_DIR = resolve(ROOT, "audio-package");

interface TtsConfig {
  voice?: {
    refAudioPath?: string;
    promptText?: string;
    promptLang?: string;
    textLang?: string;
  };
}

async function loadTtsConfig(): Promise<TtsConfig> {
  const configPath = resolve(ROOT, "tts.config.json");
  if (!existsSync(configPath)) return {};
  const raw = JSON.parse(await readFile(configPath, "utf8"));
  return raw;
}

async function main() {
  // 1. 确保 audio-segments.json 存在
  const segmentsPath = resolve(ROOT, "audio-segments.json");
  if (!existsSync(segmentsPath)) {
    console.error("audio-segments.json 不存在，先运行: npm run extract-narrations");
    process.exit(1);
  }

  // 2. 读取参考音频路径
  const config = await loadTtsConfig();
  const refAudioPath = config.voice?.refAudioPath;

  if (!refAudioPath || !existsSync(refAudioPath)) {
    console.error("参考音频未配置或不存在。请在 tts.config.json 里设置 voice.refAudioPath");
    process.exit(1);
  }

  // 3. 创建打包目录
  await mkdir(PACKAGE_DIR, { recursive: true });

  // 4. 复制文件
  await copyFile(segmentsPath, resolve(PACKAGE_DIR, "audio-segments.json"));

  const refExt = basename(refAudioPath).replace(/^.*\./, "");
  const refDest = resolve(PACKAGE_DIR, `reference.${refExt}`);
  await copyFile(refAudioPath, refDest);

  // 5. 生成 README
  const readme = `IndexTTS 云端合成上传包
======================

上传步骤:
1. 把整个 audio-package/ 目录上传到 AutoDL 的 ~/index-tts/batch-input/
   (或直接拖拽到 JupyterLab 文件栏)

2. 在 AutoDL Terminal 里执行:
   cd ~/index-tts
   python batch_synthesize.py batch-input/audio-segments.json batch-input/reference.${refExt}

3. 合成完成后，下载 ~/index-tts/batch-output/audio/ 目录到本地:
   本地路径: presentation/public/audio/

4. 可选：下载 audio-timeline.csv 校对时长。

参考音频: ${basename(refAudioPath)}
提示文本: ${config.voice?.promptText || "(无)"}
`;

  await writeFile(resolve(PACKAGE_DIR, "README.txt"), readme, "utf8");

  console.log(`✓ 打包完成: ${PACKAGE_DIR}`);
  console.log(`  - audio-segments.json (${((await readFile(segmentsPath)).length / 1024).toFixed(1)} KB)`);
  console.log(`  - reference.${refExt} (${((await readFile(refAudioPath)).length / 1024 / 1024).toFixed(1)} MB)`);
  console.log(`  - README.txt`);
  console.log();
  console.log("下一步: 把 audio-package/ 目录里的文件上传到 AutoDL ~/index-tts/batch-input/");
}

main().catch((err) => {
  console.error(`✗ ${err.message ?? err}`);
  process.exit(1);
});
