import {Config} from "@remotion/cli/config";

// Shared defaults. Resolution, CRF and audio bitrate are selected by
// scripts/render-episode.mjs so draft and master profiles stay explicit.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setConcurrency("50%");
Config.setChromiumOpenGlRenderer("angle");
