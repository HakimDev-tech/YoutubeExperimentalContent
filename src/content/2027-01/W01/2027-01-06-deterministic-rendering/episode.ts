import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {DeterministicRenderingShort} from "./index";
import {calculateEpisodeMetadata, episodeMeta, episodeSchema} from "./schema";

export const deterministicRenderingShort: EpisodeDefinition = {
  id: episodeMeta.id,
  title: episodeMeta.title,
  pillar: episodeMeta.pillar,
  week: "W01",
  component: DeterministicRenderingShort,
  defaultProps: {aspectRatio: "9:16", voiceoverSrc: null},
  durationInFrames: episodeMeta.fallbackDurationInSeconds * episodeMeta.fps,
  fps: episodeMeta.fps,
  formats: [...episodeMeta.formats],
  schema: episodeSchema,
  calculateMetadata: calculateEpisodeMetadata,
};
