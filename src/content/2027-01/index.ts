import type {EpisodeDefinition} from "../../lib/episode-types";
import {mvpMissingFeaturesShort} from "./W53/2027-01-01_mvp-missing-features/episode";
import {timelineNotVideoShort} from "./W53/2027-01-02-timeline-not-video/episode";
import {validateBeforeCodeShort} from "./W53/2027-01-03-validate-before-code/episode";
import {remotionThreeJsEpisode} from "./W01/2027-01-04_remotion-threejs/episode";
import {videoTimelineDataShort} from "./W01/2027-01-05-video-timeline-data/episode";
import {deterministicRenderingShort} from "./W01/2027-01-06-deterministic-rendering/episode";

export const episodes: EpisodeDefinition[] = [mvpMissingFeaturesShort, timelineNotVideoShort, validateBeforeCodeShort, remotionThreeJsEpisode, videoTimelineDataShort, deterministicRenderingShort];
