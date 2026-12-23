import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {WhyAiAgentsLoopForever} from "./index";
import {episodeMeta,calculateEpisodeMetadata,episodeSchema} from "./schema";
export const whyAiAgentsLoopForever:EpisodeDefinition={id:episodeMeta.id,title:episodeMeta.title,pillar:episodeMeta.pillar,week:"W52",component:WhyAiAgentsLoopForever,defaultProps:{aspectRatio:"9:16",voiceoverSrc:null},durationInFrames:40*60,fps:60,formats:[...episodeMeta.formats],schema:episodeSchema,calculateMetadata:calculateEpisodeMetadata};
