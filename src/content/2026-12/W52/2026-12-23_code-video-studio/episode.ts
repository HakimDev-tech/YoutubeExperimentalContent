import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {CodeVideoStudio} from "./index";
import {episodeMeta,calculateEpisodeMetadata,episodeSchema} from "./schema";
export const codeVideoStudio:EpisodeDefinition={id:episodeMeta.id,title:episodeMeta.title,pillar:episodeMeta.pillar,week:"W52",component:CodeVideoStudio,defaultProps:{aspectRatio:"16:9",voiceoverSrc:null},durationInFrames:10800,fps:60,formats:[...episodeMeta.formats],schema:episodeSchema,calculateMetadata:calculateEpisodeMetadata};