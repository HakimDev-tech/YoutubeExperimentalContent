import {episodePropsSchema,createAudioMetadata,audioPath} from "../episode-utils";
export const episodeSchema=episodePropsSchema;
export const episodeMeta={id:"2027-01-01_n8n-vs-pure-code-automation",title:"n8n vs TypeScript: The Automation Decision Rule",pillar:"n8n" as const,fps:60,fallbackDurationInSeconds:40,formats:["9:16"] as const,audio:audioPath("2027-01-01_n8n-vs-pure-code-automation")};
export const calculateEpisodeMetadata=createAudioMetadata(episodeMeta.id,episodeMeta.fallbackDurationInSeconds);
