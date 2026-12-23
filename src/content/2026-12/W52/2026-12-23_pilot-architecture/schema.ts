import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";

export const episodeSchema = z.object({
  aspectRatio: z.enum(["16:9", "9:16"]),
  voiceoverSrc: z.string().nullable().optional(),
});
export type PilotProps = z.infer<typeof episodeSchema>;

export const episodeMeta = {
  id: "2026-12-23_pilot-architecture",
  title: "Inside the Architecture",
  pillar: "web" as const,
  fallbackDurationInSeconds: 15,
  fps: 60,
  formats: ["16:9", "9:16"] as const,
  audio: episodeAsset({month: "2026-12", week: "W52", episodeId: "2026-12-23_pilot-architecture"}, "voiceover.mp3"),
};

export const calculateEpisodeMetadata = async ({props}: {props: PilotProps}) => {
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
    // Voice-over is optional during pre-production; preserve fallback duration and mute track.
  }
  return {durationInFrames, props: {...props, voiceoverSrc}};
};
