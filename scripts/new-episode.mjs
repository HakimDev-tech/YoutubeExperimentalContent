import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const options = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const [key, ...rest] = arg.replace(/^--/, "").split("=");
  return [key, rest.join("=")];
}));
const slug = (options.slug ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pillar = options.pillar ?? "web";
const format = options.format ?? "16:9";
if (!slug) throw new Error('Required: --slug="short-topic"');
if (!["web", "n8n", "ai", "product"].includes(pillar)) throw new Error("pillar must be web, n8n, ai or product");
if (!["16:9", "9:16", "both"].includes(format)) throw new Error('format must be "16:9", "9:16" or "both"');

const now = new Date();
const date = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
const month = date.slice(0, 7);
const iso = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
const weekday = iso.getUTCDay() || 7;
iso.setUTCDate(iso.getUTCDate() + 4 - weekday);
const yearStart = new Date(Date.UTC(iso.getUTCFullYear(), 0, 1));
const weekNumber = Math.ceil((((iso.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
const week = `W${String(weekNumber).padStart(2, "0")}`;
const id = `${date}_${slug}`;
const pascalCandidate = slug.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");
const pascal = /^[A-Za-z]/.test(pascalCandidate) ? pascalCandidate : `Episode${pascalCandidate}`;
const source = path.join(root, "src", "content", month, week, id);
const assets = path.join(root, "public", "content", month, week, id);
const formats = format === "both" ? ["16:9", "9:16"] : [format];
const formatLiteral = formats.map((item) => `"${item}"`).join(", ");

await fs.mkdir(path.join(source, "scenes"), {recursive: true});
await fs.mkdir(assets, {recursive: true});
const writeNew = async (file, value) => {
  try { await fs.writeFile(file, value, {flag: "wx"}); }
  catch (error) { if (error.code === "EEXIST") throw new Error(`Refusing to overwrite existing file: ${file}`); throw error; }
};

await writeNew(path.join(source, "schema.ts"), `import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";
export const episodeSchema = z.object({aspectRatio: z.enum(["16:9", "9:16"]), voiceoverSrc: z.string().nullable().optional()});
export type EpisodeProps = z.infer<typeof episodeSchema>;
export const episodeMeta = {
  id: "${id}", title: "${slug.replace(/-/g, " ")}", pillar: "${pillar}" as const,
  fallbackDurationInSeconds: 60, fps: 60, formats: [${formatLiteral}] as const,
  audio: episodeAsset({month: "${month}", week: "${week}", episodeId: "${id}"}, "voiceover.mp3"),
};
export const calculateEpisodeMetadata = async ({props}: {props: EpisodeProps}) => {
  let durationInFrames = episodeMeta.fallbackDurationInSeconds * episodeMeta.fps;
  let voiceoverSrc: string | null = null;
  try {
    const src = staticFile(episodeMeta.audio);
    const seconds = await getAudioDurationInSeconds(src);
    if (Number.isFinite(seconds) && seconds > 0) { durationInFrames = Math.ceil(seconds * episodeMeta.fps); voiceoverSrc = src; }
  } catch { /* Voice-over not recorded: keep fallback duration. */ }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
`);
await writeNew(path.join(source, "index.tsx"), `import React from "react";
import {AbsoluteFill} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {SpatialGrid} from "../../../../design-system/primitives/SpatialGrid";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
export const ${pascal}: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => <AbsoluteFill style={{background:"#09090B",color:"#FAFAFA",alignItems:"center",justifyContent:"center"}}>{voiceoverSrc ? <VoiceoverTrack src={voiceoverSrc}/> : null}<SpatialGrid/><div style={{fontSize:64,fontWeight:800,zIndex:1}}>${slug.replace(/-/g, " ")}</div></AbsoluteFill>;
`);
await writeNew(path.join(source, "episode.ts"), `import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {${pascal}} from "./index";
import {episodeMeta, calculateEpisodeMetadata, episodeSchema} from "./schema";
export const episodeDefinition: EpisodeDefinition = {
  id: "${id}", title: episodeMeta.title, pillar: episodeMeta.pillar, week: "${week}",
  component: ${pascal}, defaultProps: {aspectRatio: "${formats[0]}", voiceoverSrc: null},
  durationInFrames: episodeMeta.fallbackDurationInSeconds * episodeMeta.fps,
  fps: episodeMeta.fps, formats: [...episodeMeta.formats], schema: episodeSchema, calculateMetadata: calculateEpisodeMetadata
};
`);
await writeNew(path.join(source, "script.md"), `# ${id}\n\n- Date: ${date}\n- Pillar: ${pillar}\n- Formats: ${formats.join(", ")}\n- Runtime fallback: 60 seconds\n\n## Scene breakdown\n\n| Timecode | Scene | Voice-over | Visual |\n|---|---|---|---|\n| 00:00 | Hook | [Narration] | [Visual] |\n| 00:10 | Context | [Narration] | [Visual] |\n| 00:35 | Demonstration | [Narration] | [Visual] |\n| 00:55 | Outro | [Narration] | [Visual] |\n`);
await writeNew(path.join(source, "scenes", ".gitkeep"), "");
await writeNew(path.join(assets, "README.md"), "# Episode assets\n\nAdd voiceover.mp3, music.mp3 and captions.json here.\n");
await writeNew(path.join(assets, "captions.json"), "[]\n");
await writeNew(path.join(assets, ".gitkeep"), "");

const monthIndex = path.join(root, "src", "content", month, "index.ts");
let monthSource = "";
try { monthSource = await fs.readFile(monthIndex, "utf8"); } catch {}
if (!monthSource.includes('import type {EpisodeDefinition}')) monthSource = 'import type {EpisodeDefinition} from "../../lib/episode-types";\n' + monthSource;
const importLine = `import {episodeDefinition as ${pascal}} from "./${week}/${id}/episode";`;
if (!monthSource.includes(importLine)) monthSource += `\n${importLine}\n`;
const arrayMatch = monthSource.match(/export const episodes\s*:\s*EpisodeDefinition\[\]\s*=\s*\[([\s\S]*?)\];/);
const existing = arrayMatch ? arrayMatch[1].split(",").map((item) => item.trim()).filter(Boolean) : [];
if (!existing.includes(pascal)) existing.push(pascal);
monthSource = monthSource.replace(/export const episodes\s*:\s*EpisodeDefinition\[\]\s*=\s*\[[\s\S]*?\];/, "");
monthSource += `\nexport const episodes: EpisodeDefinition[] = [${existing.join(", ")}];\n`;
await fs.writeFile(monthIndex, monthSource);

const registryPath = path.join(root, "src", "lib", "registry.ts");
let registry = await fs.readFile(registryPath, "utf8");
const monthKey = month.replace("-", "");
const registryImport = `import {episodes as episodes${monthKey}} from "../content/${month}";`;
if (!registry.includes(`month: "${month}"`) && !registry.includes(registryImport)) registry += `\n${registryImport}\n`;
const registryArray = registry.match(/export const monthRegistries\s*:\s*MonthRegistry\[\]\s*=\s*\[([\s\S]*?)\];/);
const registryEntries = registryArray ? registryArray[1].split(/,(?![^{}]*\})/).map((x) => x.trim()).filter(Boolean) : [];
const entry = `{month: "${month}", episodes: episodes${monthKey}}`;
if (!registryEntries.some((x) => x.includes(`month: "${month}"`))) registryEntries.push(entry);
registry = registry.replace(/export const monthRegistries\s*:\s*MonthRegistry\[\]\s*=\s*\[[\s\S]*?\];/, "");
registry += `\nexport const monthRegistries: MonthRegistry[] = [${registryEntries.join(", ")}];\n`;
await fs.writeFile(registryPath, registry);
console.log(`Created ${id} under src/content/${month}/${week} and mirrored public assets.`);
console.log("Episode and month registries updated. Implement the generated scenes and add voiceover.mp3.");
