import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_Workflow from "./scenes/Scene02_Workflow";
import Scene03_Formats from "./scenes/Scene03_Formats";
import Scene04_NleHandoff from "./scenes/Scene04_NleHandoff";
import Scene05_Close from "./scenes/Scene05_Close";

const baseDurations = [120, 480, 600, 600, 480] as const;
const ids = ["hook", "workflow", "formats", "nle-handoff", "close"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const TimelineNotVideoShort: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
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
      <Sequence from={get("workflow")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_Workflow/></Sequence>
      <Sequence from={get("formats")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_Formats/></Sequence>
      <Sequence from={get("nle-handoff")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_NleHandoff/></Sequence>
      <Sequence from={get("close")?.startFrame ?? 0} durationInFrames={durations[4]}><Scene05_Close/></Sequence>
    </AbsoluteFill>
  );
};
