import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 24], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 65, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 200}}><Kicker>PRODUCT ENGINEERING / A HARD TRUTH</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 420}}>
          <Heading size={94}>A feature can work perfectly and still be <span style={{color: C.red}}>useless.</span></Heading>
        </div>
        <Panel accent={C.red} style={{position: "absolute", left: 78, right: 78, top: 1180, padding: 28, opacity: p}}>
          <div style={{fontFamily: "monospace", fontSize: 18, color: C.red}}>FEATURE STATUS</div>
          <div style={{fontSize: 44, fontWeight: 900, marginTop: 14}}>100% FUNCTIONAL</div>
          <div style={{fontSize: 26, color: C.muted, marginTop: 8}}>Still may not solve the user's job.</div>
        </Panel>
        <Footer label="J03 / NATIVE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene01_Hook;
