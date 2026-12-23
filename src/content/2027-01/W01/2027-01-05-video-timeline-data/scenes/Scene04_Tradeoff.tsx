import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene04_Tradeoff: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 850], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 450, x: -15, zoom: 1.08}, {atFrame: 959, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>WHEN THIS IS USEFUL</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={70}>Repeatable visuals benefit from declarative structure.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 680, padding: 26, opacity: p}}>
          <Tag color={C.green}>GOOD FIT</Tag>
          <div style={{fontSize: 26, fontWeight: 850, marginTop: 18}}>Diagrams · code reveals · motion graphics · versioned scenes</div>
        </Panel>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 1000, padding: 26}}>
          <Tag color={C.amber}>NOT A UNIVERSAL REPLACEMENT</Tag>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 18}}>Footage-heavy edits and spontaneous storytelling may be easier in a conventional editor.</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1430, fontSize: 23, color: C.muted}}>The full pipeline and trade-offs are explained in J08.</div>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 25, fontWeight: 850, color: C.cyan}}>And what if your video timeline…</div>
        <Footer label="J09 / RELATED VIDEO: J08"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_Tradeoff;
