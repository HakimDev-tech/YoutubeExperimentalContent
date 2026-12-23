import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_Feature from "./scenes/Scene02_Feature";
import Scene03_BrokenWorkflow from "./scenes/Scene03_BrokenWorkflow";
import Scene04_Outcome from "./scenes/Scene04_Outcome";

const baseDurations = [120, 360, 480, 960] as const;
const ids = ["hook", "feature", "broken-workflow", "outcome"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const FeatureIsNotProductShort: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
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
      <Sequence from={get("feature")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_Feature/></Sequence>
      <Sequence from={get("broken-workflow")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_BrokenWorkflow/></Sequence>
      <Sequence from={get("outcome")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_Outcome/></Sequence>
    </AbsoluteFill>
  );
};
