import type {EpisodeDefinition} from "../../lib/episode-types";
import {mvpMissingFeaturesShort} from "./W53/2027-01-01_mvp-missing-features/episode";
import {timelineNotVideoShort} from "./W53/2027-01-02-timeline-not-video/episode";
import {validateBeforeCodeShort} from "./W53/2027-01-03-validate-before-code/episode";

export const episodes: EpisodeDefinition[] = [mvpMissingFeaturesShort, timelineNotVideoShort, validateBeforeCodeShort];
