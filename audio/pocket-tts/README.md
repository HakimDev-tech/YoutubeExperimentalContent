# Pocket TTS narration pipeline

Week 01 voice generation for seven English assets, using Pocket TTS voice alba and timing manifests at 60 FPS.

## Requirements
- Python 3.10+
- uv / uvx
- FFmpeg and FFprobe on PATH
- Network access on first run for package/model resolution

Historical generation command: `uvx --python 3.14 pocket-tts generate --text ... --voice alba --quantize --output-path output.wav`. The exact package version was not pinned historically; this implementation does not invent one. Record the resolved package and model revisions after the first successful run.

## Build
From the repository root:
```bash
python3 audio/pocket-tts/build_audio.py --all
python3 audio/pocket-tts/build_audio.py --asset 2026-12-23_ai-agent-architecture
```

Each JSON config contains segment text and pause durations. The build independently generates segments, converts to 48 kHz mono PCM16, trims excessive trailing near-silence while retaining 450 ms, inserts pauses, concatenates and masters.

## Outputs
- Master: public/content/2026-12/W52/<asset-id>/voice.wav
- Timing: src/content/2026-12/W52/<asset-id>/timing.generated.ts
- Intermediate WAVs and EBU R128 report: audio/pocket-tts/work/<asset-id>/ (Git-ignored)

Keep configs, scripts and timing manifests versioned. Do not commit generated WAVs or work files.

## Audio/timing policy
- Voice: Pocket TTS alba, quantized generation.
- Format: 48 kHz mono signed 16-bit PCM WAV.
- Week 01 mastering target: -16 LUFS integrated, -2 dBTP. This is the selected target for this batch, not a claim that all previous batches used the same setting.
- FFprobe-measured offsets at 60 FPS. startFrame advances by padded duration; durationFrames represents speech duration.
- No time-stretching. Out-of-range masters fail and require script revision.
- Master replacement is atomic and occurs only after duration validation.

The timing manifest is synchronization metadata; current compositions still own their visual layout. Importing manifests into scene boundaries/captions is a separate composition-level change.

## QA
1. Listen to every master, including its first and last seconds.
2. Inspect work/<asset-id>/master.ebur128.txt.
3. Verify duration and 60 FPS timing.
4. Render the full composition and inspect synchronization.
5. Approve narration/captions only after full playback review.

## One-command production (recommended)

From the repository root, use the content builder to generate/reuse the narration and render the matching Remotion composition:

```bash
npm run content:build -- --asset 2026-12-23_ai-agent-architecture
npm run content:build -- --asset 2026-12-23_ai-agent-architecture --quality master
npm run content:build:all -- --quality master
```

The first command defaults to a fast 720p draft. Master defaults to 1080p; add `--resolution=4k` for 4K. The builder reuses a WAV and timing manifest when both are present and newer than the production config and audio builder. Use `--force-audio` to regenerate narration. Use `--dry-run` to inspect the planned commands.

Each config now includes `render_formats`; the long episode renders 16:9 and Shorts render 9:16. Output MP4 files are written to `out/`. WAV and MP4 files are ignored by Git.

