import React from "react";
import {AbsoluteFill} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text}}>
    <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 70, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.02}]}>
      <div style={{position: "absolute", left: 78, top: 185}}><Kicker>DEBUGGING / CREATIVE CODE</Kicker></div>
      <div style={{position: "absolute", left: 78, right: 78, top: 350}}><Heading size={88}>A motion graphic should be <span style={{color: C.green}}>debuggable.</span></Heading></div>
      <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1200, padding: 26}}>
        <Tag color={C.cyan}>REPRODUCIBLE FRAME</Tag>
        <div style={{fontSize: 58, fontWeight: 900, marginTop: 18}}>FRAME 0472</div>
      </Panel>
      <Footer label="J10 / NATIVE SHORT"/>
    </DirectorCamera>
  </AbsoluteFill>
);
export default Scene01_Hook;
