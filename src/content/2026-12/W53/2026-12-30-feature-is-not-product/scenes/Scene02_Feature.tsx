import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene02_Feature: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 260], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 180, x: 24, zoom: 1.1}, {atFrame: 359, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 180}}><Kicker>THE FEATURE</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 300}}><Heading size={76}>Detect silence.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 640, padding: 34}}>
          <Tag color={C.cyan}>CAPABILITY WORKS</Tag>
          <div style={{fontSize: 42, fontWeight: 900, marginTop: 38}}>Audio analysed.</div>
          <div style={{fontSize: 42, fontWeight: 900, color: C.green}}>Silence detected.</div>
          <div style={{height: 14, borderRadius: 8, background: "#27384C", marginTop: 34, overflow: "hidden"}}><div style={{width: (p * 100) + "%", height: "100%", background: C.green}}/></div>
          <div style={{fontFamily: "monospace", color: C.muted, marginTop: 18, fontSize: 16}}>HYPOTHETICAL FEATURE DEMO — NOT A PRODUCT SCREENSHOT</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1300, fontSize: 28, color: C.amber, fontWeight: 800}}>But what happens after detection?</div>
        <Footer label="J03 / FEATURE ≠ PRODUCT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_Feature;
