import path from "node:path";
import {fileURLToPath} from "node:url";
import {Config} from "@remotion/cli/config";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// Default YouTube master profile. Draft CLI flags override CRF and x264 preset.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(16);
Config.setX264Preset("slow");
Config.setAudioBitrate("320k");
Config.setConcurrency("50%");
Config.setChromiumOpenGlRenderer("angle");

// TypeScript paths are not automatically applied by Remotion's Webpack bundler.
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      "@": path.resolve(rootDir, "src"),
    },
  },
}));

// Remotion does not expose an H.264 profile option directly. This pinned
// FFmpeg override forces High profile only on libx264 encoding commands.
// Revalidate this hook whenever the Remotion version is upgraded.
Config.overrideFfmpegCommand(({args}) => {
  if (args.includes("libx264")) {
    args.splice(args.length - 1, 0, "-profile:v", "high");
  }
  return args;
});
