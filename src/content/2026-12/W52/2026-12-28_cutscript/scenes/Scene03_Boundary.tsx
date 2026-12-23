import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "./SceneKit";

const Scene03_Boundary: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 700], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.04}, {atFrame: 900, x: -55, zoom: 1.14}, {atFrame: 1700, x: 70, y: -10, zoom: 1.08}, {atFrame: 2399, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 118, top: 108}}><Kicker>02 / PRODUCT BOUNDARY</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 180}}><Heading size={64}>One job. A deliberate boundary.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 118, top: 360, width: 720, height: 390, padding: 34}}>
          <Tag> CUTSCRIPT DOES </Tag>
          <div style={{fontSize: 39, fontWeight: 850, marginTop: 38, lineHeight: 1.22}}>Detect candidate gaps.<br/>Make cuts reviewable.<br/>Export an edit timeline.</div>
          <div style={{marginTop: 30, fontFamily: "monospace", color: C.green, fontSize: 16}}>DETECT → REVIEW → EXPORT</div>
        </Panel>
        <Panel accent={C.red} style={{position: "absolute", right: 118, top: 360, width: 720, height: 390, padding: 34}}>
          <Tag color={C.red}> CUTSCRIPT DOES NOT </Tag>
          <div style={{fontSize: 35, fontWeight: 850, marginTop: 38, lineHeight: 1.28}}>Replace editorial judgment.<br/>Add B-roll or captions.<br/>Render a finished MP4.</div>
          <div style={{marginTop: 30, fontFamily: "monospace", color: C.red, fontSize: 16}}>NO FULL NLE REPLACEMENT</div>
        </Panel>
        <div style={{position: "absolute", left: 840, top: 520, width: 240, opacity: p}}>
          <VectorTrace width={240} height={100} path="M 10 50 C 90 50 140 50 230 50" pathLength={220} startFrame={40} durationInFrames={600} color={C.cyan} pulseColor="#FFFFFF" strokeWidth={5} pulseLength={28} loopPulse={false}/>
        </div>
        <div style={{position: "absolute", left: 120, bottom: 140, color: C.muted, fontSize: 24}}>A narrow tool can still solve a complete, valuable step in a workflow.</div>
        <Footer label="03 / SCOPE IS A DESIGN DECISION"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_Boundary;
