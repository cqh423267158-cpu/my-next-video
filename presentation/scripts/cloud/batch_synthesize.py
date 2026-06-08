#!/usr/bin/env python3
"""
IndexTTS 2.0 批量合成脚本 (AutoDL 云端)
读取 audio-segments.json，逐条合成音频，输出到结构化目录。

用法:
  cd ~/index-tts
  python batch_synthesize.py ../batch-input/audio-segments.json

依赖:
  - IndexTTS 已安装且模型在 ./checkpoints/
  - ffmpeg (用于获取音频时长和格式转换)
  - 参考音频已配置在 tts-config.json 或命令行参数中
"""

import json
import os
import sys
import subprocess
import time
from pathlib import Path

try:
    from indextts.infer_v2 import IndexTTS2
except ImportError:
    print("ERROR: IndexTTS not found. Make sure you're in the index-tts directory.")
    sys.exit(1)


def load_config(config_path="./tts-config.json"):
    """加载云端 TTS 配置。"""
    if os.path.exists(config_path):
        with open(config_path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def get_audio_duration(path):
    """用 ffprobe 获取音频时长（秒）。"""
    try:
        result = subprocess.run(
            [
                "ffprobe",
                "-v", "error",
                "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1",
                path,
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        return float(result.stdout.strip())
    except Exception:
        return 0.0


def convert_wav_to_mp3(wav_path, mp3_path):
    """wav → mp3，质量 192k。"""
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", wav_path,
            "-codec:a", "libmp3lame", "-q:a", "2",
            mp3_path,
        ],
        check=True,
        capture_output=True,
    )


def main():
    cfg = load_config()

    # 输入参数
    segments_path = sys.argv[1] if len(sys.argv) > 1 else "./batch-input/audio-segments.json"
    ref_audio = sys.argv[2] if len(sys.argv) > 2 else cfg.get("refAudioPath", "./reference/崔医生.wav")
    output_dir = cfg.get("outputDir", "./batch-output/audio")
    checkpoints_dir = cfg.get("checkpointsDir", "./checkpoints")
    use_fp16 = cfg.get("useFp16", True)

    if not os.path.exists(segments_path):
        print(f"ERROR: segments file not found: {segments_path}")
        print("Usage: python batch_synthesize.py <audio-segments.json> [ref_audio.wav]")
        sys.exit(1)

    if not os.path.exists(ref_audio):
        print(f"ERROR: reference audio not found: {ref_audio}")
        print("Please upload your reference audio or set refAudioPath in tts-config.json")
        sys.exit(1)

    # 读取 segments
    with open(segments_path, "r", encoding="utf-8") as f:
        segments = json.load(f)

    print(f"Loaded {len(segments)} segments from {segments_path}")
    print(f"Reference audio: {ref_audio}")
    print(f"Output dir: {output_dir}")
    print()

    # 初始化 IndexTTS
    print("Loading IndexTTS model...")
    tts = IndexTTS2(
        cfg_path=os.path.join(checkpoints_dir, "config.yaml"),
        model_dir=checkpoints_dir,
        use_fp16=use_fp16,
        use_cuda_kernel=False,
        use_deepspeed=False,
    )
    print("Model loaded.\n")

    os.makedirs(output_dir, exist_ok=True)

    timeline = []
    total = len(segments)
    ok_count = 0
    err_count = 0

    for idx, seg in enumerate(segments, 1):
        chapter = seg["chapter"]
        step = seg["step"]
        text = seg["text"]
        audio_rel = seg["audio"]  # e.g. "coldopen/1.mp3"

        out_mp3 = os.path.join(output_dir, audio_rel)
        os.makedirs(os.path.dirname(out_mp3), exist_ok=True)

        if os.path.exists(out_mp3):
            print(f"[{idx}/{total}] SKIP (exists): {chapter}/{step}.mp3")
            ok_count += 1
            timeline.append({
                "chapter": chapter, "step": step, "text": text,
                "audio": audio_rel, "duration": get_audio_duration(out_mp3),
                "status": "skipped",
            })
            continue

        print(f"[{idx}/{total}] {chapter}/{step}: {text[:50]}...")

        try:
            # IndexTTS 输出 wav，先写到临时路径
            tmp_wav = out_mp3.replace(".mp3", ".tmp.wav")
            tts.infer(
                spk_audio_prompt=ref_audio,
                text=text,
                output_path=tmp_wav,
                verbose=False,
            )

            # wav → mp3
            convert_wav_to_mp3(tmp_wav, out_mp3)
            os.remove(tmp_wav)

            duration = get_audio_duration(out_mp3)
            timeline.append({
                "chapter": chapter, "step": step, "text": text,
                "audio": audio_rel, "duration": duration,
                "status": "ok",
            })
            ok_count += 1
            print(f"  → {duration:.2f}s")

        except Exception as e:
            err_msg = str(e)
            timeline.append({
                "chapter": chapter, "step": step, "text": text,
                "audio": audio_rel, "duration": 0,
                "status": f"error: {err_msg}",
            })
            err_count += 1
            print(f"  ERROR: {err_msg}")

        # 防过热小睡
        time.sleep(0.2)

    # 生成 timeline CSV
    csv_path = os.path.join(output_dir, "../audio-timeline.csv")
    with open(csv_path, "w", encoding="utf-8") as f:
        f.write("chapter,step,text,audio,duration,status\n")
        for t in timeline:
            safe_text = t["text"].replace('"', '""')
            f.write(
                f"{t['chapter']},{t['step']},\"{safe_text}\","
                f"{t['audio']},{t['duration']:.3f},{t['status']}\n"
            )

    print(f"\n{'='*50}")
    print(f"Done: {ok_count} ok, {err_count} error, {total - ok_count - err_count} skipped")
    print(f"Output:  {output_dir}")
    print(f"Timeline: {csv_path}")

    if err_count > 0:
        print("\nFailed items (check above for details):")
        for t in timeline:
            if t["status"].startswith("error"):
                print(f"  - {t['chapter']}/{t['step']}: {t['text'][:40]}")
        sys.exit(1)


if __name__ == "__main__":
    main()
