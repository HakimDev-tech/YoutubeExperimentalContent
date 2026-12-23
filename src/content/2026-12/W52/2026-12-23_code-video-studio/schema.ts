import {z} from "zod";
import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {episodeAsset} from "../../../../lib/asset-path";
export const episodeSchema=z.object({aspectRatio:z.enum(["16:9","9:16"]),voiceoverSrc:z.string().nullable().optional()});
export type CodeVideoStudioProps=z.infer<typeof episodeSchema>;
export const episodeMeta={id:"2026-12-23_code-video-studio",title:"Why I Replaced Traditional Video Editing With Code",pillar:"product" as const,fallbackDurationInSeconds:180,fps:60,formats:["16:9"] as const,audio:episodeAsset({month:"2026-12",week:"W52",episodeId:"2026-12-23_code-video-studio"},"voiceover.mp3")};
export const calculateEpisodeMetadata=async({props}:{props:CodeVideoStudioProps})=>{let durationInFrames=10800;let voiceoverSrc:string|null=null;try{const src=staticFile(episodeMeta.audio);const seconds=await getAudioDurationInSeconds(src);if(Number.isFinite(seconds)&&seconds>0){durationInFrames=Math.ceil(seconds*60);voiceoverSrc=src;}}catch{/* Keep the 180-second fallback. */}return {durationInFrames,props:{...props,voiceoverSrc}};};