import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_FrameInput from "./scenes/Scene02_FrameInput";
import Scene03_Reproduce from "./scenes/Scene03_Reproduce";
import Scene04_Environment from "./scenes/Scene04_Environment";
import Scene05_CTA from "./scenes/Scene05_CTA";

const baseDurations = [120, 420, 600, 840, 300] as const;
const ids = ["hook", "frame-input", "reproduce", "environment", "cta"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const DeterministicRenderingShort: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
  const {durationInFrames} = useVideoConfig();
  const durations = useMemo(() => {
    const scaled = baseDurations.map((n) => Math.round(n * durationInFrames / total));
    scaled[scaled.length - 1] += durationInFrames - scaled.reduce((sum, n) => sum + n, 0);
    return scaled;
  }, [durationInFrames]);
  const timeline = useMemo(() => {
    const builder = createDirectorTimeline();
    ids.forEach((id, index) => builder.add(id, durations[index]));
    return builder;
  }, [durations]);
  const {get} = useDirectorTimeline(timeline);
  return (
    <AbsoluteFill style={{background: "#080B12", overflow: "hidden"}}>
      {voiceoverSrc ? <VoiceoverTrack src={voiceoverSrc}/> : null}
      <Sequence from={get("hook")?.startFrame ?? 0} durationInFrames={durations[0]}><Scene01_Hook/></Sequence>
      <Sequence from={get("frame-input")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_FrameInput/></Sequence>
      <Sequence from={get("reproduce")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_Reproduce/></Sequence>
      <Sequence from={get("environment")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_Environment/></Sequence>
      <Sequence from={get("cta")?.startFrame ?? 0} durationInFrames={durations[4]}><Scene05_CTA/></Sequence>
    </AbsoluteFill>
  );
};
