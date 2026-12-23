import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Required for reliable local WebGL rendering with Remotion 4.x + React Three Fiber.
Config.setChromiumOpenGlRenderer("angle");
