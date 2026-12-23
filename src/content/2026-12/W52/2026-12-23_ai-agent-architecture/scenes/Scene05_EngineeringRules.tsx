import React from "react";
import {DirectorCamera,VectorTrace} from "../../../../../engine";
import {GridBackground,SceneTitle} from "../../SceneKit";
const rules=["Durable state","Runtime validation","Bounded execution","Idempotent tools","Classified errors","Observable transitions","Human approval"];
const Scene05:React.FC=()=> <DirectorCamera keyframes={[{atFrame:0,zoom:1.06},{atFrame:480,zoom:1.14,x:60},{atFrame:1679,zoom:1}]}>
 <GridBackground/><SceneTitle eyebrow="ACT 05 · ENGINEERING RULES" title="USE THE MODEL FOR AMBIGUITY." subtitle="Use your system for control. Build systems that fail predictably."/>
 <VectorTrace path="M0 60 L150 60 L300 60 L450 60 L600 60 L750 60 L900 60" pathLength={900} width={1000} height={120} startFrame={30} durationInFrames={900} color="#10B981" style={{position:"absolute",left:180,top:520}}/>
 <div style={{position:"absolute",left:150,top:670,width:1500,display:"flex",flexWrap:"wrap",gap:16}}>{rules.map(v=><div key={v} style={{padding:"18px 24px",border:"1px solid #10B98166",borderRadius:12,background:"#10221C",color:"#D1FAE5",fontSize:24,fontWeight:650}}>{v}</div>)}</div>
 <div style={{position:"absolute",left:150,bottom:70,color:"#FAFAFA",fontSize:27,fontWeight:800,letterSpacing:5}}>HK LABS</div>
</DirectorCamera>;
export default Scene05;
