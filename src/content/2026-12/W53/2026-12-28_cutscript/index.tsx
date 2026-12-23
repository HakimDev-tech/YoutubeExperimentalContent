import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_Problem from "./scenes/Scene02_Problem";
import Scene03_Boundary from "./scenes/Scene03_Boundary";
import Scene04_LocalArchitecture from "./scenes/Scene04_LocalArchitecture";
import Scene05_Detection from "./scenes/Scene05_Detection";
import Scene06_Review from "./scenes/Scene06_Review";
import Scene07_Export from "./scenes/Scene07_Export";
import Scene08_ConstraintsClose from "./scenes/Scene08_ConstraintsClose";

const baseDurations = [1080, 2220, 2400, 3000, 3300, 3000, 3600, 4200] as const;
const sceneIds = ["hook", "problem", "boundary", "local-architecture", "detection", "review", "export", "constraints-close"] as const;
const BASE_TOTAL = baseDurations.reduce((sum, value) => sum + value, 0);

export const CutScriptEpisode: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
  const {durationInFrames} = useVideoConfig();
  const durations = useMemo(() => {
    const scale = durationInFrames / BASE_TOTAL;
    const scaled = baseDurations.map((value) => Math.round(value * scale));
    scaled[scaled.length - 1] += durationInFrames - scaled.reduce((sum, value) => sum + value, 0);
    return scaled;
  }, [durationInFrames]);
  const timeline = useMemo(() => {
    const builder = createDirectorTimeline();
    sceneIds.forEach((id, index) => builder.add(id, durations[index]));
    return builder;
  }, [durations]);
  const {get} = useDirectorTimeline(timeline);

  return (
    <AbsoluteFill style={{background: "#080B12", overflow: "hidden"}}>
      {voiceoverSrc ? <VoiceoverTrack src={voiceoverSrc} volume={1}/> : null}
      <Sequence from={get("hook")?.startFrame ?? 0} durationInFrames={durations[0]}><Scene01_Hook/></Sequence>
      <Sequence from={get("problem")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_Problem/></Sequence>
      <Sequence from={get("boundary")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_Boundary/></Sequence>
      <Sequence from={get("local-architecture")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_LocalArchitecture/></Sequence>
      <Sequence from={get("detection")?.startFrame ?? 0} durationInFrames={durations[4]}><Scene05_Detection/></Sequence>
      <Sequence from={get("review")?.startFrame ?? 0} durationInFrames={durations[5]}><Scene06_Review/></Sequence>
      <Sequence from={get("export")?.startFrame ?? 0} durationInFrames={durations[6]}><Scene07_Export/></Sequence>
      <Sequence from={get("constraints-close")?.startFrame ?? 0} durationInFrames={durations[7]}><Scene08_ConstraintsClose/></Sequence>
    </AbsoluteFill>
  );
};
