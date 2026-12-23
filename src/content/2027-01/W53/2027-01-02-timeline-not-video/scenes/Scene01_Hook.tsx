import React from "react";
import {AbsoluteFill} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text}}>
    <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 70, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.02}]}>
      <div style={{position: "absolute", left: 78, top: 185}}><Kicker>PRODUCT SCOPE / EXPORT DESIGN</Kicker></div>
      <div style={{position: "absolute", left: 78, right: 78, top: 390}}><Heading size={94}>Why build another video editor?</Heading></div>
      <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 1120, padding: 30}}>
        <Tag color={C.green}>CUTSCRIPT DOESN'T</Tag>
        <div style={{fontSize: 44, fontWeight: 900, marginTop: 20}}>It exports the edit decisions.</div>
      </Panel>
      <Footer label="J06 / SATELLITE SHORT"/>
    </DirectorCamera>
  </AbsoluteFill>
);
export default Scene01_Hook;
