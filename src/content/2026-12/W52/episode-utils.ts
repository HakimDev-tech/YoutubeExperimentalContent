import {getAudioDurationInSeconds} from "@remotion/media-utils";
import {staticFile} from "remotion";
import {z} from "zod";
import type {EpisodeCompositionProps} from "../../../lib/episode-types";
import {episodeAsset} from "../../../lib/asset-path";

export const episodePropsSchema=z.object({aspectRatio:z.enum(["16:9","9:16"]),voiceoverSrc:z.string().nullable().optional()});
export const audioPath=(episodeId:string)=>episodeAsset({month:"2026-12",week:"W52",episodeId},"voiceover.mp3");
export const createAudioMetadata=(episodeId:string,fallbackSeconds:number)=>async({props}:{props:EpisodeCompositionProps})=>{
  let durationInFrames=fallbackSeconds*60;
  let voiceoverSrc:string|null=null;
  try {
    const src=staticFile(audioPath(episodeId));
    const seconds=await getAudioDurationInSeconds(src);
    if(Number.isFinite(seconds)&&seconds>0){durationInFrames=Math.ceil(seconds*60);voiceoverSrc=src;}
  } catch {
    // Narration is absent during pre-production; retain the documented fallback duration.
  }
  return {durationInFrames,props:{...props,voiceoverSrc}};
};
