import React from "react";
import {AbsoluteFill} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text}}>
    <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 70, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.02}]}>
      <div style={{position: "absolute", left: 78, top: 185}}><Kicker>REMOTION / TYPESCRIPT</Kicker></div>
      <div style={{position: "absolute", left: 78, right: 78, top: 355}}><Heading size={88}>What if your video timeline was just <span style={{color: C.cyan}}>data?</span></Heading></div>
      <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1200, padding: 26}}>
        <Tag color={C.cyan}>SCENE MANIFEST</Tag>
        <div style={{fontFamily: "monospace", fontSize: 25, marginTop: 22, color: C.green}}>id · startFrame · durationInFrames</div>
      </Panel>
      <Footer label="J09 / SATELLITE SHORT"/>
    </DirectorCamera>
  </AbsoluteFill>
);
export default Scene01_Hook;
