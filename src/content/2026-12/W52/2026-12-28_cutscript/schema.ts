import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";

export const episodeSchema = z.object({
  aspectRatio: z.enum(["16:9", "9:16"]),
  voiceoverSrc: z.string().nullable().optional(),
});
export type CutScriptEpisodeProps = z.infer<typeof episodeSchema>;

export const episodeMeta = {
  id: "2026-12-28_cutscript",
  title: "How I Designed and Built CutScript",
  pillar: "product" as const,
  fallbackDurationInSeconds: 380,
  fps: 60,
  formats: ["16:9"] as const,
  audio: episodeAsset({month: "2026-12", week: "W52", episodeId: "2026-12-28_cutscript"}, "voiceover.mp3"),
};

export const calculateEpisodeMetadata = async ({props}: {props: CutScriptEpisodeProps}) => {
  let durationInFrames = episodeMeta.fallbackDurationInSeconds * episodeMeta.fps;
  let voiceoverSrc: string | null = null;
  try {
    const src = staticFile(episodeMeta.audio);
    const seconds = await getAudioDurationInSeconds(src);
    if (Number.isFinite(seconds) && seconds > 0) {
      durationInFrames = Math.ceil(seconds * episodeMeta.fps);
      voiceoverSrc = src;
    }
  } catch {
    // Keep the storyboard's 6m20s fallback when the narration asset is not present.
  }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
