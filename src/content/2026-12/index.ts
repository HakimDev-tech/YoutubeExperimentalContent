import type {EpisodeDefinition} from "../../lib/episode-types";
import {pilotArchitecture} from "./W52/2026-12-23_pilot-architecture/episode";
import {codeVideoStudio} from "./W52/2026-12-23_code-video-studio/episode";
import {cutScriptEpisode} from "./W53/2026-12-28_cutscript/episode";
import {minSilenceDurationShort} from "./W53/2026-12-29_min-silence-duration/episode";
import {featureIsNotProductShort} from "./W53/2026-12-30-feature-is-not-product/episode";
import {reviewProposedCutsShort} from "./W53/2026-12-31-review-proposed-cuts/episode";

export const episodes: EpisodeDefinition[] = [pilotArchitecture, codeVideoStudio, cutScriptEpisode, minSilenceDurationShort, featureIsNotProductShort, reviewProposedCutsShort];
