import React from "react";
import {AbsoluteFill,Sequence} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline,useDirectorTimeline} from "../../../../engine";
import {SEGMENTS,AUDIO_DURATION_IN_FRAMES} from "./timing.generated";
import Scene01 from "./scenes/Scene01_Hook";
import Scene02 from "./scenes/Scene02_NaiveArchitecture";
import Scene03 from "./scenes/Scene03_EventDriven";
import Scene04 from "./scenes/Scene04_CriticalCode";
import Scene05 from "./scenes/Scene05_EngineeringRules";
const [hook,naive,architecture,code,rules]=SEGMENTS;
const timeline=createDirectorTimeline().add("hook",naive.startFrame-hook.startFrame).add("naive",architecture.startFrame-naive.startFrame).add("architecture",code.startFrame-architecture.startFrame).add("code",rules.startFrame-code.startFrame).add("rules",AUDIO_DURATION_IN_FRAMES-rules.startFrame);
export const AiAgentArchitecture:React.FC<EpisodeCompositionProps>=({voiceoverSrc})=>{
 const {get}=useDirectorTimeline(timeline);
 return <AbsoluteFill style={{background:"#09090B",overflow:"hidden"}}>
  {voiceoverSrc?<VoiceoverTrack src={voiceoverSrc}/>:null}
  <Sequence from={hook.startFrame} durationInFrames={naive.startFrame-hook.startFrame}><Scene01/></Sequence>
  <Sequence from={naive.startFrame} durationInFrames={architecture.startFrame-naive.startFrame}><Scene02/></Sequence>
  <Sequence from={architecture.startFrame} durationInFrames={code.startFrame-architecture.startFrame}><Scene03/></Sequence>
  <Sequence from={code.startFrame} durationInFrames={rules.startFrame-code.startFrame}><Scene04/></Sequence>
  <Sequence from={rules.startFrame} durationInFrames={AUDIO_DURATION_IN_FRAMES-rules.startFrame}><Scene05/></Sequence>
  <div style={{position:"absolute",right:54,bottom:34,fontFamily:"monospace",fontSize:15,color:"#71717A"}}>HK LABS · {get("rules")?.active?"05 / ENGINEERING RULES":get("code")?.active?"04 / CODE":get("architecture")?.active?"03 / EVENT FLOW":get("naive")?.active?"02 / FAILURE":"01 / HOOK"}</div>
 </AbsoluteFill>;
};
