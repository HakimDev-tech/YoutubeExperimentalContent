import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {RestVsEventDrivenApis} from "./index";
import {episodeMeta,calculateEpisodeMetadata,episodeSchema} from "./schema";
export const restVsEventDrivenApis:EpisodeDefinition={id:episodeMeta.id,title:episodeMeta.title,pillar:episodeMeta.pillar,week:"W52",component:RestVsEventDrivenApis,defaultProps:{aspectRatio:"9:16",voiceoverSrc:null},durationInFrames:40*60,fps:60,formats:[...episodeMeta.formats],schema:episodeSchema,calculateMetadata:calculateEpisodeMetadata};
