import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag, Waveform} from "./SceneKit";

const Scene01_Hook: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [24, 68], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text, overflow: "hidden"}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.08, x: 28}, {atFrame: 360, zoom: 1.18, x: -55, y: -20}, {atFrame: 720, zoom: 1.08, y: 18}, {atFrame: 1079, zoom: 1.02}]}>
        <div style={{position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(67,217,230,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(67,217,230,.055) 1px, transparent 1px)", backgroundSize: "72px 72px"}} />
        <div style={{position: "absolute", left: 118, top: 112}}><Kicker>THE EDITING BOTTLENECK</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 210}}>
          <Heading size={78}>The first edit is<br/><span style={{color: C.cyan}}>mostly waiting.</span></Heading>
        </div>
        <div style={{position: "absolute", left: 118, right: 118, top: 500}}>
          <Panel accent="#35546A" style={{padding: 26}}>
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: 18, fontFamily: "monospace", fontSize: 15, color: C.muted}}>
              <span>RAW TUTORIAL RECORDING / ILLUSTRATIVE WAVEFORM</span><Tag color={C.red}>PAUSES + RETAKES</Tag>
            </div>
            <Waveform width={1650} height={180} />
          </Panel>
        </div>
        <div style={{position: "absolute", left: 120, bottom: 142, opacity: reveal, transform: "translateY(" + ((1 - reveal) * 18) + "px)"}}>
          <div style={{fontSize: 29, fontWeight: 800}}>Automate the first pass.</div>
          <div style={{fontSize: 29, fontWeight: 800, color: C.green}}>Keep every cut under your control.</div>
        </div>
        <Footer label="01 / PROBLEM FIRST"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene01_Hook;
