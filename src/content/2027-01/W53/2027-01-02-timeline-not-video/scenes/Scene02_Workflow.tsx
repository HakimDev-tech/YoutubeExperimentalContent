import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene02_Workflow: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 420], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 250, x: 18, zoom: 1.09}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 150}}><Kicker>ONE NARROW JOB</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 270}}><Heading size={70}>Automate the repetitive first pass.</Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 730, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: p}}>
          {["DETECT", "REVIEW", "EXPORT"].map((v, i) => <Panel key={v} accent={[C.cyan,C.amber,C.green][i]} style={{width: 245, padding: 25, textAlign: "center"}}>
            <div style={{fontFamily: "monospace", color: [C.cyan,C.amber,C.green][i], fontSize: 17}}>STEP 0{i+1}</div>
            <div style={{fontSize: 29, fontWeight: 900, marginTop: 22}}>{v}</div>
          </Panel>)}
        </div>
        <div style={{position: "absolute", left: 185, top: 850}}>
          <VectorTrace width={650} height={70} path="M 5 35 L 640 35" pathLength={635} startFrame={50} durationInFrames={390} color={C.green} strokeWidth={5} loopPulse={false}/>
        </div>
        <div style={{position: "absolute", left: 78, right: 78, top: 1150, fontSize: 25, color: C.muted}}>The final creative edit stays in your nonlinear editor.</div>
        <Footer label="J06 / DETECT → REVIEW → EXPORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_Workflow;
