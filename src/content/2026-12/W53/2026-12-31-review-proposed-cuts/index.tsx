import React, {useMemo} from "react";
import {AbsoluteFill, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline, useDirectorTimeline} from "@/engine";
import Scene01_Hook from "./scenes/Scene01_Hook";
import Scene02_QuietSpeech from "./scenes/Scene02_QuietSpeech";
import Scene03_AutoSkip from "./scenes/Scene03_AutoSkip";
import Scene04_ManualReview from "./scenes/Scene04_ManualReview";
import Scene05_Close from "./scenes/Scene05_Close";

const baseDurations = [120, 420, 480, 600, 480] as const;
const ids = ["hook", "quiet-speech", "auto-skip", "manual-review", "close"] as const;
const total = baseDurations.reduce((sum, n) => sum + n, 0);

export const ReviewProposedCutsShort: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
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
      <Sequence from={get("quiet-speech")?.startFrame ?? 0} durationInFrames={durations[1]}><Scene02_QuietSpeech/></Sequence>
      <Sequence from={get("auto-skip")?.startFrame ?? 0} durationInFrames={durations[2]}><Scene03_AutoSkip/></Sequence>
      <Sequence from={get("manual-review")?.startFrame ?? 0} durationInFrames={durations[3]}><Scene04_ManualReview/></Sequence>
      <Sequence from={get("close")?.startFrame ?? 0} durationInFrames={durations[4]}><Scene05_Close/></Sequence>
    </AbsoluteFill>
  );
};
