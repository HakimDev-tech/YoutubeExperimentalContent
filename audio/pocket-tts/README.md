# Pocket TTS narration pipeline

Week 01 voice generation for seven English assets, using Pocket TTS voice alba and timing manifests at 60 FPS.

## Requirements
- Node.js 20.19 or newer
- pnpm 10.34.9 (pinned in package.json)
- Python 3.14 available through the Python launcher / PATH
- uv / uvx
- FFmpeg and FFprobe on PATH
- Network access on first run for package/model resolution

The repository uses pnpm for JavaScript tooling and Remotion. Python is invoked by the production scripts; Pocket TTS itself runs in an isolated uvx Python 3.14 environment.

## Build
From the repository root:
```bash
pnpm run audio:build --all
pnpm run audio:build --asset 2026-12-23_ai-agent-architecture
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
- Week 01 mastering target: -16 LUFS integrated, -2 dBTP.
- FFprobe-measured offsets at 60 FPS. startFrame advances by padded duration; durationFrames represents speech duration.
- No time-stretching. Out-of-range masters fail and require script revision.
- Master replacement is atomic and occurs only after duration validation.

The timing manifest is synchronization metadata; current compositions use it to derive segment boundaries. Always regenerate audio and timing together after changing narration.

## QA
1. Listen to every master, including its first and last seconds.
2. Inspect work/<asset-id>/master.ebur128.txt.
3. Verify duration and 60 FPS timing.
4. Render the full composition and inspect synchronization.
5. Approve narration/captions only after full playback review.

## One-command production (recommended)

From the repository root, the unified builder generates/reuses narration and renders the matching Remotion composition:

```bash
# One asset, draft (720p)
pnpm run content:build --asset 2026-12-23_ai-agent-architecture

# One asset, master (1080p)
pnpm run content:build --asset 2026-12-23_ai-agent-architecture --quality master

# All seven Week 01 assets, master (1080p)
pnpm run content:build:all --quality master

# Regenerate narration even when the WAV/timing pair is current
pnpm run content:build --asset 2026-12-23_ai-agent-architecture --quality master --force-audio

# Inspect planned commands without generating or rendering
pnpm run content:build:all --quality master --dry-run
```

Do not insert an extra standalone `--` before options: pnpm forwards arguments after the script name. The unified builder invokes Remotion through `pnpm exec`, not npm.

The builder reuses a WAV and timing manifest only when both exist, are non-empty, and are newer than the production config and audio builder. Use `--force-audio` to regenerate narration. Shorts target 15–45 seconds; long-form targets 3–6 minutes. Out-of-range narration is rejected rather than time-stretched.

Each config includes `render_formats`; the long episode renders 16:9 and Shorts render 9:16. Output MP4 files are written to `out/`. WAV and MP4 files are ignored by Git.
