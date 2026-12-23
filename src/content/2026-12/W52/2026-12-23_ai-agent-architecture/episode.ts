import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {AiAgentArchitecture} from "./index";
import {episodeMeta,calculateEpisodeMetadata,episodeSchema} from "./schema";
export const aiAgentArchitecture:EpisodeDefinition={id:episodeMeta.id,title:episodeMeta.title,pillar:episodeMeta.pillar,week:"W52",component:AiAgentArchitecture,defaultProps:{aspectRatio:"16:9",voiceoverSrc:null},durationInFrames:episodeMeta.fallbackDurationInSeconds*60,fps:60,formats:[...episodeMeta.formats],schema:episodeSchema,calculateMetadata:calculateEpisodeMetadata};
