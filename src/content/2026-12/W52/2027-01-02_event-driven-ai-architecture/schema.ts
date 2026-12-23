import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2027-01-02_event-driven-ai-architecture",title:"Event-Driven AI Architecture in 30 Seconds",pillar:"ai" as const,fps:60,fallbackDurationInSeconds:40,formats:["9:16"] as const,audio:audioPath("2027-01-02_event-driven-ai-architecture")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
