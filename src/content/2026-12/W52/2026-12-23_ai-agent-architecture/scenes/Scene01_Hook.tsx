import React from "react";
import {interpolate,useCurrentFrame} from "remotion";
import {DirectorCamera} from "../../../../../engine";
import {GridBackground,SceneTitle} from "../../SceneKit";
const Scene01:React.FC=()=>{
 const frame=useCurrentFrame();
 const pulse=interpolate(frame,[0,12,30,48],[.5,1,.7,1],{extrapolateRight:"clamp"});
 return <DirectorCamera keyframes={[{atFrame:0,zoom:1.04},{atFrame:180,zoom:1.14,x:24},{atFrame:900,zoom:1.04,x:-10},{atFrame:1439,zoom:1.1}]}>
  <GridBackground/><SceneTitle eyebrow="AI SYSTEMS · PRODUCTION FAILURE" title="THE AGENT NEVER STOPPED." subtitle="A malformed tool result. A repeated action. One request stuck forever."/>
  <div style={{position:"absolute",left:150,top:570,width:1280,display:"flex",alignItems:"center",gap:28}}>
   {["MODEL","TOOL","ERROR","RETRY"].map((v,i)=><React.Fragment key={v}><div style={{padding:"26px 34px",borderRadius:14,border:"1px solid #F7768E",background:"#24171D",color:"#FAFAFA",fontSize:28,fontWeight:800,opacity:i===3?pulse:1}}>{v}</div>{i<3?<div style={{fontSize:32,color:"#F7768E"}}>→</div>:null}</React.Fragment>)}
  </div><div style={{position:"absolute",left:530,top:720,fontFamily:"monospace",color:"#F7768E",fontSize:24}}>↺ SAME TOOL · SAME FAILURE · NO TERMINAL STATE</div>
 </DirectorCamera>;
};
export default Scene01;
