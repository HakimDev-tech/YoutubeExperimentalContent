import React from "react";
import {DirectorCamera,VectorTrace} from "../../../../../engine";
import {ArchitectureNode,GridBackground,SceneTitle} from "../../SceneKit";
const Scene02:React.FC=()=> <DirectorCamera keyframes={[{atFrame:0,zoom:1},{atFrame:600,zoom:1.08,x:80},{atFrame:1800,zoom:1.16,x:150},{atFrame:2519,zoom:1.04}]}>
 <GridBackground/><SceneTitle eyebrow="ACT 02 · THE NAIVE DESIGN" title="ONE REQUEST OWNS EVERYTHING." subtitle="HTTP, model calls, tools, state and retries are trapped in one loop."/>
 <ArchitectureNode x={150} y={500} width={270} label="HTTP handler" detail="User request + open connection" accent="#F7768E"/>
 <ArchitectureNode x={520} y={500} width={270} label="Agent loop" detail="Model → tool → model → tool" accent="#F7768E"/>
 <ArchitectureNode x={890} y={500} width={270} label="External tool" detail="Side effect may repeat" accent="#F7768E"/>
 <VectorTrace path="M420 565 L520 565 M790 565 L890 565 M1025 500 C1025 365 655 365 655 500" pathLength={900} width={1300} height={760} startFrame={100} durationInFrames={800} color="#F7768E" style={{position:"absolute",left:80,top:250}}/>
 <div style={{position:"absolute",left:160,top:790,display:"flex",gap:18}}>{["TIMEOUT","INVALID INPUT","DUPLICATE SIDE EFFECT","LOST STATE"].map(v=><div key={v} style={{padding:"14px 18px",borderRadius:10,background:"#2A171D",color:"#F7768E",fontFamily:"monospace",fontSize:19}}>{v}</div>)}</div>
</DirectorCamera>;
export default Scene02;
