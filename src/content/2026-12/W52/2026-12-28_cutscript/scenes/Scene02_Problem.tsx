import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag, Waveform} from "./SceneKit";

const Scene02_Problem: React.FC = () => {
  const f = useCurrentFrame();
  const cursor = interpolate(f, [0, 2100], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 700, x: 65, zoom: 1.12}, {atFrame: 1450, x: -80, y: 20, zoom: 1.2}, {atFrame: 2219, zoom: 1.04}]}>
        <div style={{position: "absolute", left: 118, top: 100}}><Kicker>01 / THE ACTUAL PROBLEM</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 170}}><Heading size={60}>Quiet does not always mean empty.</Heading></div>
        <Panel style={{position: "absolute", left: 118, top: 330, width: 1680, padding: 28}}>
          <div style={{display: "flex", justifyContent: "space-between", color: C.muted, fontFamily: "monospace", fontSize: 15, marginBottom: 20}}>
            <span>ILLUSTRATIVE SPEECH PROFILE</span><span>LOW-LEVEL AUDIO IS STILL AUDIO</span>
          </div>
          <Waveform width={1600} height={180} color={C.green}/>
          <div style={{display: "flex", gap: 14, marginTop: 18}}>
            <Tag color={C.green}>SPEECH</Tag><Tag color={C.amber}>BREATH / PAUSE</Tag><Tag color={C.red}>CANDIDATE GAP</Tag>
          </div>
        </Panel>
        <div style={{position: "absolute", left: 118, top: 720, display: "flex", gap: 22}}>
          {[
            {title: "QUIET CONSONANT", sub: "Can resemble silence", color: C.amber},
            {title: "BREATH", sub: "Can be part of delivery", color: C.green},
            {title: "LONG PAUSE", sub: "May be safe to shorten", color: C.red},
          ].map((item, i) => <Reveal key={item.title} at={i * 22}><Panel accent={item.color} style={{width: 510, padding: 22}}><div style={{fontFamily: "monospace", color: item.color, fontSize: 14}}>{item.title}</div><div style={{fontSize: 24, fontWeight: 750, marginTop: 13}}>{item.sub}</div></Panel></Reveal>)}
        </div>
        <div style={{position: "absolute", left: 120, bottom: 115, width: 1620, opacity: cursor}}>
          <VectorTrace width={1550} height={60} path="M 10 30 C 250 30 300 30 520 30 S 900 30 1120 30 S 1350 30 1530 30" pathLength={1520} startFrame={60} durationInFrames={1600} color={C.cyan} pulseColor="#FFFFFF" strokeWidth={3} pulseLength={36} loopPulse={false}/>
        </div>
        <Footer label="02 / CANDIDATE GAPS, NOT BLIND CUTS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_Problem;
