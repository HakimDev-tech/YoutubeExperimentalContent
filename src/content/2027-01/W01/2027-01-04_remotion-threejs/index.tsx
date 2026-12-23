import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_WhyCode from "./scenes/Scene02_WhyCode";
import Scene03_FrameBased from "./scenes/Scene03_FrameBased";
import Scene04_EpisodeArchitecture from "./scenes/Scene04_EpisodeArchitecture";
import Scene05_CodeCamera from "./scenes/Scene05_CodeCamera";
import Scene06_ThreeJs from "./scenes/Scene06_ThreeJs";
import Scene07_Tradeoffs from "./scenes/Scene07_Tradeoffs";
import Scene08_QA from "./scenes/Scene08_QA";
import Scene09_Close from "./scenes/Scene09_Close";

const baseDurations = [1080, 2400, 3000, 3120, 3300, 3000, 3600, 2700, 1500] as const;
const ids = ["hook", "why-code", "frame-based", "episode-architecture", "code-camera", "three-js", "tradeoffs", "qa", "close"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const RemotionThreeJsEpisode: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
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
      <Sequence from={get("why-code")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_WhyCode/></Sequence>
      <Sequence from={get("frame-based")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_FrameBased/></Sequence>
      <Sequence from={get("episode-architecture")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_EpisodeArchitecture/></Sequence>
      <Sequence from={get("code-camera")?.startFrame ?? 0} durationInFrames={durations[4]}><Scene05_CodeCamera/></Sequence>
      <Sequence from={get("three-js")?.startFrame ?? 0} durationInFrames={durations[5]}><Scene06_ThreeJs/></Sequence>
      <Sequence from={get("tradeoffs")?.startFrame ?? 0} durationInFrames={durations[6]}><Scene07_Tradeoffs/></Sequence>
      <Sequence from={get("qa")?.startFrame ?? 0} durationInFrames={durations[7]}><Scene08_QA/></Sequence>
      <Sequence from={get("close")?.startFrame ?? 0} durationInFrames={durations[8]}><Scene09_Close/></Sequence>
    </AbsoluteFill>
  );
};
