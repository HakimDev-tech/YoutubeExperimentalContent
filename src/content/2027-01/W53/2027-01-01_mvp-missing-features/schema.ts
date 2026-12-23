import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";

export const episodeSchema = z.object({aspectRatio: z.enum(["16:9", "9:16"]), voiceoverSrc: z.string().nullable().optional()});
export type MvpMissingFeaturesProps = z.infer<typeof episodeSchema>;
export const episodeMeta = {
  id: "2027-01-01_mvp-missing-features",
  title: "Your MVP Needs a Missing-Features List",
  pillar: "product" as const,
  fallbackDurationInSeconds: 36,
  fps: 60,
  formats: ["9:16"] as const,
  audio: episodeAsset({month: "2027-01", week: "W53", episodeId: "2027-01-01_mvp-missing-features"}, "voiceover.mp3"),
};
export const calculateEpisodeMetadata = async ({props}: {props: MvpMissingFeaturesProps}) => {
  let durationInFrames = episodeMeta.fallbackDurationInSeconds * episodeMeta.fps;
  let voiceoverSrc: string | null = null;
  try {
    const src = staticFile(episodeMeta.audio);
    const seconds = await getAudioDurationInSeconds(src);
    if (Number.isFinite(seconds) && seconds > 0) { durationInFrames = Math.ceil(seconds * episodeMeta.fps); voiceoverSrc = src; }
  } catch { /* Keep the 36-second fallback until narration is recorded. */ }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
