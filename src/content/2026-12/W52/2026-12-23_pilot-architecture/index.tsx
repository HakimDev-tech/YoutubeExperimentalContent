import React from "react";
import {AbsoluteFill, Audio, Sequence, useVideoConfig} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import Scene01 from "./scenes/Scene01_Hook3D";
import Scene02 from "./scenes/Scene02_N8nPipeline";
import Scene03 from "./scenes/Scene03_Outro";

export const PilotArchitecture: React.FC<EpisodeCompositionProps> = ({voiceoverSrc}) => {
  const {durationInFrames} = useVideoConfig();
  const hookDuration = Math.round(durationInFrames * (4 / 15));
  const outroDuration = Math.round(durationInFrames * (2 / 15));
  const pipelineDuration = Math.max(1, durationInFrames - hookDuration - outroDuration);
  return (
    <AbsoluteFill style={{background: "#09090B"}}>
      {voiceoverSrc ? <VoiceoverTrack src={voiceoverSrc}/> : null}
      <Sequence from={0} durationInFrames={hookDuration}><Scene01/></Sequence>
      <Sequence from={hookDuration} durationInFrames={pipelineDuration}><Scene02/></Sequence>
      <Sequence from={hookDuration + pipelineDuration} durationInFrames={outroDuration}><Scene03/></Sequence>
    </AbsoluteFill>
  );
};
