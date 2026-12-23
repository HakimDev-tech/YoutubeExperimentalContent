import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {MinSilenceDurationShort} from "./index";
import {calculateEpisodeMetadata, episodeMeta, episodeSchema} from "./schema";

export const minSilenceDurationShort: EpisodeDefinition = {
  id: episodeMeta.id,
  title: episodeMeta.title,
  pillar: episodeMeta.pillar,
  week: "W53",
  component: MinSilenceDurationShort,
  defaultProps: {aspectRatio: "9:16", voiceoverSrc: null},
  durationInFrames: episodeMeta.fallbackDurationInSeconds * episodeMeta.fps,
  fps: episodeMeta.fps,
  formats: [...episodeMeta.formats],
  schema: episodeSchema,
  calculateMetadata: calculateEpisodeMetadata,
};
