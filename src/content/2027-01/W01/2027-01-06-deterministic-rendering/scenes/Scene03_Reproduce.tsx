import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene03_Reproduce: React.FC = () => {
  const f = useCurrentFrame();
  const frameNumber = Math.round(interpolate(f, [0, 580], [0, 900], {extrapolateRight: "clamp"}));
  const p = interpolate(f, [0, 580], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 300, x: 18, zoom: 1.1}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>REPRODUCE THE BUG</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={68}>Jump directly to the frame that breaks.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 660, padding: 28}}>
          <div style={{fontFamily: "monospace", color: C.green, fontSize: 17}}>CURRENT FRAME</div>
          <div style={{fontSize: 74, fontWeight: 900, marginTop: 20}}>{frameNumber.toString().padStart(4,"0")}</div>
          <div style={{height: 14, borderRadius: 8, background: "#26364A", marginTop: 25, overflow: "hidden"}}><div style={{width: (p*100)+"%", height: "100%", background: C.green}}/></div>
          <div style={{fontSize: 23, color: C.muted, marginTop: 22}}>Inspect the exact state instead of scrubbing at random.</div>
        </Panel>
        <div style={{position: "absolute", left: 110, bottom: 145}}>
          <VectorTrace width={820} height={55} path="M 5 28 L 810 28" pathLength={805} startFrame={40} durationInFrames={520} color={C.cyan} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J10 / FRAME-LEVEL DEBUGGING"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_Reproduce;
