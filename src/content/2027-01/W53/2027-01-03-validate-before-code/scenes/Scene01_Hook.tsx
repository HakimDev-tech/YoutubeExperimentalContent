import React from "react";
import {AbsoluteFill} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text}}>
    <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 70, x: -16, zoom: 1.19}, {atFrame: 119, zoom: 1.02}]}>
      <div style={{position: "absolute", left: 78, top: 190}}><Kicker>STARTUP / PROBLEM VALIDATION</Kicker></div>
      <div style={{position: "absolute", left: 78, right: 78, top: 360}}><Heading size={86}>Before you build your SaaS, find someone already doing the <span style={{color: C.green}}>workaround.</span></Heading></div>
      <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 1260, padding: 26}}>
        <Tag color={C.green}>OBSERVE EXISTING BEHAVIOUR</Tag>
        <div style={{fontSize: 28, fontWeight: 850, marginTop: 18}}>Don't start with a feature request.</div>
      </Panel>
      <Footer label="J07 / NATIVE SHORT"/>
    </DirectorCamera>
  </AbsoluteFill>
);
export default Scene01_Hook;
