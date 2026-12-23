import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";

export const episodeSchema = z.object({aspectRatio: z.enum(["16:9", "9:16"]), voiceoverSrc: z.string().nullable().optional()});
export type RemotionThreeJsProps = z.infer<typeof episodeSchema>;
export const episodeMeta = {
  id: "2027-01-04_remotion-threejs",
  title: "Why I Replaced Video Editors With TypeScript (Remotion + Three.js)",
  pillar: "product" as const,
  fallbackDurationInSeconds: 395,
  fps: 60,
  formats: ["16:9"] as const,
  audio: episodeAsset({month: "2027-01", week: "W01", episodeId: "2027-01-04_remotion-threejs"}, "voiceover.mp3"),
};
export const calculateEpisodeMetadata = async ({props}: {props: RemotionThreeJsProps}) => {
  let durationInFrames = episodeMeta.fallbackDurationInSeconds * episodeMeta.fps;
  let voiceoverSrc: string | null = null;
  try {
    const src = staticFile(episodeMeta.audio);
    const seconds = await getAudioDurationInSeconds(src);
    if (Number.isFinite(seconds) && seconds > 0) { durationInFrames = Math.ceil(seconds * episodeMeta.fps); voiceoverSrc = src; }
  } catch { /* Keep the 6m35s storyboard fallback until narration is recorded. */ }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
