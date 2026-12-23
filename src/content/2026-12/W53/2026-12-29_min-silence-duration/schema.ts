import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";

export const episodeSchema = z.object({aspectRatio: z.enum(["16:9", "9:16"]), voiceoverSrc: z.string().nullable().optional()});
export type MinSilenceDurationProps = z.infer<typeof episodeSchema>;
export const episodeMeta = {
  id: "2026-12-29_min-silence-duration",
  title: "Stop Cutting Every Tiny Pause",
  pillar: "product" as const,
  fallbackDurationInSeconds: 32,
  fps: 60,
  formats: ["9:16"] as const,
  audio: episodeAsset({month: "2026-12", week: "W53", episodeId: "2026-12-29_min-silence-duration"}, "voiceover.mp3"),
};
export const calculateEpisodeMetadata = async ({props}: {props: MinSilenceDurationProps}) => {
  let durationInFrames = episodeMeta.fallbackDurationInSeconds * episodeMeta.fps;
  let voiceoverSrc: string | null = null;
  try {
    const src = staticFile(episodeMeta.audio);
    const seconds = await getAudioDurationInSeconds(src);
    if (Number.isFinite(seconds) && seconds > 0) { durationInFrames = Math.ceil(seconds * episodeMeta.fps); voiceoverSrc = src; }
  } catch { /* Keep the 32-second fallback until narration is recorded. */ }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
