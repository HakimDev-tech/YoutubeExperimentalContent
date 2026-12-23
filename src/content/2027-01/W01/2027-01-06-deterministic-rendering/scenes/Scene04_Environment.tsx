import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene04_Environment: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 720], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 350, x: -18, zoom: 1.08}, {atFrame: 839, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>DETERMINISM HAS BOUNDARIES</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={68}>Same scene logic does not control every input.</Heading></div>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 700, padding: 26, opacity: p}}>
          <Tag color={C.amber}>CONTROL THESE TOO</Tag>
          <div style={{display: "flex", flexDirection: "column", gap: 18, marginTop: 28}}>
            {["Fonts and font loading", "Images, audio and external assets", "Rendering environment and GPU", "External data and random inputs"].map((v) => <div key={v} style={{fontSize: 24, fontWeight: 750, display: "flex", justifyContent: "space-between"}}><span>{v}</span><span style={{fontFamily: "monospace", color: C.amber}}>CHECK</span></div>)}
          </div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 22, color: C.muted}}>Reproduce in the same build and environment; do not promise pixel-identical output everywhere.</div>
        <Footer label="J10 / ASSET + ENVIRONMENT CONTROL"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_Environment;
