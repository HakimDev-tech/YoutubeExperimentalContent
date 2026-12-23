import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2026-12-29_why-ai-agents-loop-forever",title:"Why AI Agents Loop Forever (And How to Stop Them)",pillar:"ai" as const,fps:60,fallbackDurationInSeconds:40,formats:["9:16"] as const,audio:audioPath("2026-12-29_why-ai-agents-loop-forever")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
