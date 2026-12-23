import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {DeterministicAiWithZod} from "./index";
import {episodeMeta,calculateEpisodeMetadata,episodeSchema} from "./schema";
export const deterministicAiWithZod:EpisodeDefinition={id:episodeMeta.id,title:episodeMeta.title,pillar:episodeMeta.pillar,week:"W52",component:DeterministicAiWithZod,defaultProps:{aspectRatio:"9:16",voiceoverSrc:null},durationInFrames:40*60,fps:60,formats:[...episodeMeta.formats],schema:episodeSchema,calculateMetadata:calculateEpisodeMetadata};
