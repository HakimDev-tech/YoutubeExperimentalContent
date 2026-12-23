import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_FeatureOverload from "./scenes/Scene02_FeatureOverload";
import Scene03_CoreWorkflow from "./scenes/Scene03_CoreWorkflow";
import Scene04_MissingList from "./scenes/Scene04_MissingList";

const baseDurations = [120, 480, 600, 960] as const;
const ids = ["hook", "feature-overload", "core-workflow", "missing-list"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const MvpMissingFeaturesShort: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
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
      <Sequence from={get("feature-overload")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_FeatureOverload/></Sequence>
      <Sequence from={get("core-workflow")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_CoreWorkflow/></Sequence>
      <Sequence from={get("missing-list")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_MissingList/></Sequence>
    </AbsoluteFill>
  );
};
