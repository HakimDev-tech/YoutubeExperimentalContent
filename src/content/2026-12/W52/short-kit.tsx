import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame} from "remotion";
import type {EpisodeCompositionProps} from "../../../lib/episode-types";
import {VoiceoverTrack} from "../../../design-system/audio/VoiceoverTrack";
import {createDirectorTimeline,useDirectorTimeline,DirectorCamera,CodeStudio,VectorTrace} from "../../../engine";
export type ShortCreative={hook:string;first:string;body:string;code:string;proof:string;loop:string;ending:string;color:string};
export const createShortComposition=(creative:ShortCreative):React.FC<EpisodeCompositionProps>=>{
 const timeline=createDirectorTimeline().add("hook",2*60).add("mechanism",10*60).add("proof",18*60).add("loop",10*60);
 const ShortComposition:React.FC<EpisodeCompositionProps>=({voiceoverSrc})=>{
  const frame=useCurrentFrame();const {get}=useDirectorTimeline(timeline);
  const hookOpacity=interpolate(frame,[0,8,112,130],[0,1,1,0],{extrapolateRight:"clamp"});
  const hook=get("hook")?.active??false;const mechanism=get("mechanism")?.active??false;const proof=get("proof")?.active??false;const loop=get("loop")?.active??false;
  return <AbsoluteFill style={{background:"#09090B",color:"#FAFAFA",overflow:"hidden"}}>
   {voiceoverSrc?<VoiceoverTrack src={voiceoverSrc}/>:null}
   <DirectorCamera keyframes={[{atFrame:0,zoom:1.02},{atFrame:120,zoom:1.12,y:24},{atFrame:660,zoom:1.04,x:-14},{atFrame:1440,zoom:1.14,x:14},{atFrame:2399,zoom:1.02}]}>
    <div style={{position:"absolute",inset:0,opacity:.16,backgroundImage:"linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)",backgroundSize:"64px 64px"}}/>
    <div style={{position:"absolute",left:72,top:120,fontFamily:"monospace",fontSize:22,letterSpacing:4,color:creative.color}}>HK LABS / SYSTEMS ENGINEERING</div>
    <div style={{position:"absolute",left:72,right:72,top:330,fontSize:72,lineHeight:1.02,fontWeight:850,letterSpacing:-3,opacity:hook?hookOpacity:0}}>{creative.hook}</div>
    <div style={{position:"absolute",left:72,right:72,top:360,opacity:mechanism?1:0,fontSize:44,lineHeight:1.15,fontWeight:760}}>{creative.first} <span style={{color:creative.color}}>{creative.body}</span></div>
    <div style={{position:"absolute",left:56,right:56,top:680,opacity:mechanism||proof?1:0}}><CodeStudio code={creative.code} mode="focus" highlightLines={creative.code.split("\n").map((_,i)=>i+1)} fontSize={23}/></div>
    <VectorTrace path="M10 80 L170 80 L170 150 L340 150 L340 80 L510 80 L510 150 L690 150" pathLength={900} width={720} height={190} startFrame={120} durationInFrames={1500} color={creative.color} style={{position:"absolute",left:150,top:920,opacity:proof?1:0}}/>
    <div style={{position:"absolute",left:72,right:72,bottom:330,fontSize:37,lineHeight:1.2,fontWeight:700,opacity:proof?1:0}}>{creative.proof}</div>
    <div style={{position:"absolute",left:72,right:72,bottom:250,fontSize:42,fontWeight:850,color:creative.color,opacity:loop?1:0}}>{creative.loop}</div>
    <div style={{position:"absolute",left:72,right:72,bottom:145,fontSize:35,color:"#FAFAFA",opacity:loop?1:0}}>{creative.ending}</div>
   </DirectorCamera>
  </AbsoluteFill>;
 };
 ShortComposition.displayName="HKLabsShortComposition";return ShortComposition;
};
