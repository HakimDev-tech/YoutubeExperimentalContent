import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2026-12-30_rest-vs-event-driven-apis",title:"REST vs Event-Driven APIs: When to Stop Waiting",pillar:"web" as const,fps:60,fallbackDurationInSeconds:40,formats:["9:16"] as const,audio:audioPath("2026-12-30_rest-vs-event-driven-apis")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
