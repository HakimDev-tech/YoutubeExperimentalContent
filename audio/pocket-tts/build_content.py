#!/usr/bin/env python3
"""Build one complete content asset: Pocket TTS narration + Remotion video render."""
import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONFIG_DIR = ROOT / "audio/pocket-tts/configs"
AUDIO_BUILDER = ROOT / "audio/pocket-tts/build_audio.py"
OUT_DIR = ROOT / "out"


def execute(command, dry_run=False):
    print("+ " + " ".join(str(x) for x in command), flush=True)
    if dry_run:
        return
    subprocess.run(command, cwd=ROOT, check=True)


def load_configs(asset, all_assets):
    if bool(asset) == bool(all_assets):
        raise ValueError("Choose exactly one of --asset ID or --all.")
    configs = sorted(CONFIG_DIR.glob("*.json")) if all_assets else [CONFIG_DIR / f"{asset}.json"]
    if not configs or any(not p.is_file() for p in configs):
        raise FileNotFoundError(f"No production config found for {asset or '--all'}.")
    return configs


def validate_config(path):
    config = json.loads(path.read_text(encoding="utf-8"))
    required = ("id", "format", "public_audio", "timing_output", "segments")
    missing = [key for key in required if key not in config]
    if missing:
        raise ValueError(f"{path.name}: missing keys: {', '.join(missing)}")
    if config["format"] not in ("long", "short"):
        raise ValueError(f"{path.name}: format must be long or short.")
    if not config["segments"]:
        raise ValueError(f"{path.name}: no narration segments.")
    formats = config.get("render_formats", ["16x9" if config["format"] == "long" else "9x16"])
    if not formats or any(x not in ("16x9", "9x16") for x in formats):
        raise ValueError(f"{path.name}: render_formats must contain 16x9 and/or 9x16.")
    config["render_formats"] = formats
    return config


def audio_is_current(config):
    wav = ROOT / config["public_audio"]
    timing = ROOT / config["timing_output"]
    if not wav.is_file() or not timing.is_file():
        return False
    newest_input = max(CONFIG_DIR / f"{config['id']}.json", AUDIO_BUILDER, key=lambda p: p.stat().st_mtime)
    return wav.stat().st_mtime >= newest_input.stat().st_mtime and timing.stat().st_mtime >= newest_input.stat().st_mtime


def build_asset(path, quality, resolution, force_audio, dry_run):
    config = validate_config(path)
    asset = config["id"]
    print(f"\n=== {asset}: audio + video ===", flush=True)

    if force_audio or not audio_is_current(config):
        execute([sys.executable, str(AUDIO_BUILDER), "--asset", asset], dry_run)
    else:
        print(f"= Reusing current narration: {config['public_audio']}", flush=True)

    if not dry_run and not (ROOT / config["public_audio"]).is_file():
        raise FileNotFoundError(f"Audio master missing after generation: {config['public_audio']}")

    if quality == "draft":
        scale, crf, preset = "0.666667", "30", "ultrafast"
    else:
        scale, crf, preset = ("2" if resolution == "4k" else "1"), "16", "slow"

    if not dry_run:
        OUT_DIR.mkdir(parents=True, exist_ok=True)

    for aspect in config["render_formats"]:
        composition_id = f"{asset.replace('_', '-')}-{aspect}"
        output = OUT_DIR / f"{asset}_{aspect}_{quality.upper()}.mp4"
        command = [
            "npm", "exec", "--", "remotion", "render", "src/index.ts",
            composition_id, str(output), "--codec=h264", "--pixel-format=yuv420p",
            f"--scale={scale}", f"--crf={crf}", f"--x264-preset={preset}",
        ]
        if quality == "master":
            command.append("--audio-bitrate=320k")
        execute(command, dry_run)
        if not dry_run and (not output.is_file() or output.stat().st_size == 0):
            raise RuntimeError(f"Remotion did not produce a valid output: {output}")
        print(f"= Video output: {output.relative_to(ROOT)}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    selection = parser.add_mutually_exclusive_group(required=True)
    selection.add_argument("--asset", help="Exact ID from audio/pocket-tts/configs.")
    selection.add_argument("--all", action="store_true", help="Build every configured asset.")
    parser.add_argument("--quality", choices=("draft", "master"), default="draft")
    parser.add_argument("--resolution", choices=("1080p", "4k"), default="1080p")
    parser.add_argument("--force-audio", action="store_true", help="Regenerate narration even when its WAV and timing are current.")
    parser.add_argument("--dry-run", action="store_true", help="Print the planned commands without generating or rendering.")
    args = parser.parse_args()
    if args.quality == "draft" and args.resolution != "1080p":
        parser.error("Draft is fixed at 720p; use --resolution=1080p or choose --quality=master.")
    configs = load_configs(args.asset, args.all)
    if not args.dry_run and not (ROOT / "node_modules/remotion").exists():
        raise RuntimeError("Remotion is not installed. Run npm ci before building content.")
    for path in configs:
        build_asset(path, args.quality, args.resolution, args.force_audio, args.dry_run)


if __name__ == "__main__":
    main()
