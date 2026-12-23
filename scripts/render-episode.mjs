import {spawnSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const separator = arg.indexOf("=");
  if (!arg.startsWith("--") || separator === -1) throw new Error(`Invalid argument: ${arg}. Expected --key=value.`);
  return [arg.slice(2, separator), arg.slice(separator + 1)];
}));

const episodePath = args.path;
if (!episodePath) throw new Error('Missing --path="YYYY-MM/WXX/YYYY-MM-DD_slug".');
if (episodePath.includes("..") || path.isAbsolute(episodePath) || episodePath.includes("\\")) throw new Error("Episode path must be a safe repository-relative path.");
const normalized = episodePath.replace(/^\/+|\/+$/g, "");
const match = normalized.match(/^(\d{4}-\d{2})\/(W\d{2})\/(\d{4}-\d{2}-\d{2})_([a-z0-9-]+)$/);
if (!match) throw new Error("Invalid episode path. Expected YYYY-MM/WXX/YYYY-MM-DD_slug.");
const date = match[3];
const slug = match[4];
const quality = args.quality ?? "master";
const resolution = args.resolution ?? "1080p";
if (!["draft", "master"].includes(quality)) throw new Error("quality must be draft or master.");
if (!["1080p", "4k"].includes(resolution)) throw new Error("resolution must be 1080p or 4k.");
if (quality === "draft" && resolution !== "1080p") throw new Error("Draft exports are fixed at 720p; omit --resolution or use 1080p.");
const episodeId = `${date}-${slug}`;
const compositionId = `${episodeId}-16x9`;
const outputDirectory = path.resolve("out");
fs.mkdirSync(outputDirectory, {recursive: true});
const suffix = quality === "draft" ? "DRAFT" : "FINAL";
const outputPath = path.join(outputDirectory, `${date}_${slug}_${suffix}.mp4`);
const common = ["render", "src/index.ts", compositionId, outputPath, "--codec=h264", "--pixel-format=yuv420p"];
const profile = quality === "draft"
  ? ["--scale=0.666667", "--crf=30", "--x264-preset=ultrafast"]
  : ["--scale=" + (resolution === "4k" ? "2" : "1"), "--crf=16", "--audio-bitrate=320k", "--x264-preset=slow"];
const executable = process.platform === "win32" ? path.resolve("node_modules/.bin/remotion.cmd") : path.resolve("node_modules/.bin/remotion");
console.log(`Rendering ${compositionId} — ${quality} / ${resolution}`);
console.log(`Output: ${outputPath}`);
const result = spawnSync(executable, [...common, ...profile], {stdio: "inherit", shell: process.platform === "win32"});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
