import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2026-12-23_ai-agent-architecture",title:"How to Architect a Production AI Agent System (Node.js + Zod + Event-Driven)",pillar:"ai" as const,fps:60,fallbackDurationInSeconds:232,formats:["16:9"] as const,audio:audioPath("2026-12-23_ai-agent-architecture")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
