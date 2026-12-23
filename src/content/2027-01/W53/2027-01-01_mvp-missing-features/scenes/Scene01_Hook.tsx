import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 24], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 65, x: -20, zoom: 1.2}, {atFrame: 119, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 190}}><Kicker>PRODUCT SCOPE / MVP DESIGN</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 370}}><Heading size={90}>Your MVP is defined by what you <span style={{color: C.green}}>refuse to build.</span></Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 1200, padding: 28, opacity: p}}>
          <div style={{fontFamily: "monospace", color: C.green, fontSize: 17}}>SCOPE IS A PRODUCT DECISION</div>
          <div style={{fontSize: 34, fontWeight: 900, marginTop: 15}}>Not now ≠ never.</div>
        </Panel>
        <Footer label="J05 / NATIVE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene01_Hook;
