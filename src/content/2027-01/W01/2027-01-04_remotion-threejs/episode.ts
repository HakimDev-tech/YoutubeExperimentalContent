import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {RemotionThreeJsEpisode} from "./index";
import {calculateEpisodeMetadata, episodeMeta, episodeSchema} from "./schema";

export const remotionThreeJsEpisode: EpisodeDefinition = {
  id: episodeMeta.id,
  title: episodeMeta.title,
  pillar: episodeMeta.pillar,
  week: "W01",
  component: RemotionThreeJsEpisode,
  defaultProps: {aspectRatio: "16:9", voiceoverSrc: null},
  durationInFrames: episodeMeta.fallbackDurationInSeconds * episodeMeta.fps,
  fps: episodeMeta.fps,
  formats: [...episodeMeta.formats],
  schema: episodeSchema,
  calculateMetadata: calculateEpisodeMetadata,
};
