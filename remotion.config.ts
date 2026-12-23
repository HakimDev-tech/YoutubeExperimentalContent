import {Config} from "@remotion/cli/config";

// Default YouTube master profile. The draft CLI profile overrides CRF and preset.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(16);
Config.setX264Preset("slow");
Config.setAudioBitrate("320k");
Config.setConcurrency("50%");
Config.setChromiumOpenGlRenderer("angle");
