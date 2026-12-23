import React from "react";
import {DirectorCamera,VectorTrace} from "../../../../../engine";
import {ArchitectureNode,GridBackground,SceneTitle} from "../../SceneKit";
const Scene03:React.FC=()=> <DirectorCamera keyframes={[{atFrame:0,zoom:.94},{atFrame:900,zoom:1.04,x:80},{atFrame:2100,zoom:1.1,x:150},{atFrame:3959,zoom:1.02}]}>
 <GridBackground/><SceneTitle eyebrow="ACT 03 · EVENT-DRIVEN BOUNDARIES" title="SEPARATE ACCEPTANCE FROM EXECUTION." subtitle="The API persists intent. A worker owns the bounded process."/>
 <VectorTrace path="M0 70 L210 70 L210 190 L420 190 L420 70 L640 70 L640 190 L850 190 L850 70 L1080 70" pathLength={1500} width={1120} height={260} startFrame={90} durationInFrames={1500} color="#8B5CF6" style={{position:"absolute",left:120,top:390}}/>
 <ArchitectureNode x={110} y={490} width={210} label="API" detail="Auth + request validation" accent="#06B6D4"/>
 <ArchitectureNode x={360} y={490} width={210} label="Job store" detail="Durable state + ID" accent="#06B6D4"/>
 <ArchitectureNode x={610} y={490} width={210} label="Queue" detail="Backpressure + retry" accent="#8B5CF6"/>
 <ArchitectureNode x={860} y={490} width={210} label="Worker" detail="Bounded agent loop" accent="#8B5CF6"/>
 <ArchitectureNode x={1110} y={490} width={210} label="Tool registry" detail="Typed permissions" accent="#10B981"/>
 <div style={{position:"absolute",left:220,top:790,fontSize:22,color:"#A1A1AA"}}>Transient → retry with backoff</div><div style={{position:"absolute",left:760,top:790,fontSize:22,color:"#F7768E"}}>Invalid / forbidden → fail fast</div><div style={{position:"absolute",left:1120,top:790,fontSize:22,color:"#10B981"}}>Events → audit + observability</div>
</DirectorCamera>;
export default Scene03;
