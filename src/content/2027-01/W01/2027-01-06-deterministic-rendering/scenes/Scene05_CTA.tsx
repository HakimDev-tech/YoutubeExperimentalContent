import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene05_CTA: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 500], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 280, zoom: 1.08}, {atFrame: 719, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>BUILD DEBUGGABLE VISUAL SYSTEMS</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={70}>Reproducibility is an engineering property you design for.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1030, padding: 25, opacity: p}}>
          <Tag color={C.cyan}>SAVE THIS</Tag>
          <div style={{fontSize: 25, fontWeight: 850, marginTop: 18}}>Frame input · versioned source · controlled assets · known environment</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 26, fontWeight: 850, color: C.green}}>And that's why a motion graphic…</div>
        <Footer label="J10 / NATIVE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_CTA;
