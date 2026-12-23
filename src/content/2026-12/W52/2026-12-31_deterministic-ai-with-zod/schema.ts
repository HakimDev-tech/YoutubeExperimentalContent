import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2026-12-31_deterministic-ai-with-zod",title:"Make AI Output Deterministic with Zod",pillar:"ai" as const,fps:60,fallbackDurationInSeconds:40,formats:["9:16"] as const,audio:audioPath("2026-12-31_deterministic-ai-with-zod")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
