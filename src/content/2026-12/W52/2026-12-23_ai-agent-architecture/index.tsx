import React from "react";
import {AbsoluteFill,Sequence} from "remotion";
import type {EpisodeCompositionProps} from "../../../../lib/episode-types";
import {VoiceoverTrack} from "../../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline,useDirectorTimeline} from "../../../../engine";
import Scene01 from "./scenes/Scene01_Hook";
import Scene02 from "./scenes/Scene02_NaiveArchitecture";
import Scene03 from "./scenes/Scene03_EventDriven";
import Scene04 from "./scenes/Scene04_CriticalCode";
import Scene05 from "./scenes/Scene05_EngineeringRules";

const timeline=createDirectorTimeline().add("hook",24*60).add("naive",42*60).add("architecture",66*60).add("code",72*60).add("rules",28*60);
export const AiAgentArchitecture:React.FC<EpisodeCompositionProps>=({voiceoverSrc})=>{
 const {get}=useDirectorTimeline(timeline);
 return <AbsoluteFill style={{background:"#09090B",overflow:"hidden"}}>
  {voiceoverSrc?<VoiceoverTrack src={voiceoverSrc}/>:null}
  <Sequence from={0} durationInFrames={24*60}><Scene01/></Sequence>
  <Sequence from={24*60} durationInFrames={42*60}><Scene02/></Sequence>
  <Sequence from={66*60} durationInFrames={66*60}><Scene03/></Sequence>
  <Sequence from={132*60} durationInFrames={72*60}><Scene04/></Sequence>
  <Sequence from={204*60} durationInFrames={28*60}><Scene05/></Sequence>
  <div style={{position:"absolute",right:54,bottom:34,fontFamily:"monospace",fontSize:15,color:"#71717A"}}>HK LABS · {get("rules")?.active?"05 / ENGINEERING RULES":get("code")?.active?"04 / CODE":get("architecture")?.active?"03 / EVENT FLOW":get("naive")?.active?"02 / FAILURE":"01 / HOOK"}</div>
 </AbsoluteFill>;
};
