import type {EpisodeDefinition} from "../../../../lib/episode-types";
import {PilotArchitecture} from "./index";
import {episodeMeta, calculateEpisodeMetadata, episodeSchema} from "./schema";

export const pilotArchitecture: EpisodeDefinition = {
  id: "2026-12-23_pilot-architecture",
  title: episodeMeta.title,
  pillar: episodeMeta.pillar,
  week: "W52",
  component: PilotArchitecture,
  defaultProps: {aspectRatio: "16:9", voiceoverSrc: null},
  durationInFrames: episodeMeta.fallbackDurationInSeconds * episodeMeta.fps,
  fps: episodeMeta.fps,
  formats: [...episodeMeta.formats],
  schema: episodeSchema,
  calculateMetadata: calculateEpisodeMetadata,
};
