import type React from "react";
import type {ZodType} from "zod";
import type {AspectRatio, Pillar} from "../design-system/theme/tokens";
export type EpisodeCompositionProps = {aspectRatio: AspectRatio; voiceoverSrc?: string | null};
export type EpisodeDefinition = {
  id: string;
  title: string;
  pillar: Pillar;
  week: string;
  component: React.ComponentType<EpisodeCompositionProps>;
  defaultProps: EpisodeCompositionProps;
  durationInFrames: number;
  fps: number;
  formats: AspectRatio[];
  schema?: ZodType<EpisodeCompositionProps>;
  calculateMetadata?: (args: {props: EpisodeCompositionProps}) => Promise<{durationInFrames: number; props: EpisodeCompositionProps}>;
};
export type MonthRegistry = {month: string; episodes: EpisodeDefinition[]};
