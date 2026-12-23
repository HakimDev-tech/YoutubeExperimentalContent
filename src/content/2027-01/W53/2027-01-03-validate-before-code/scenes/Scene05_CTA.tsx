import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene05_CTA: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 440], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 250, zoom: 1.08}, {atFrame: 479, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>YOUR NEXT INTERVIEW</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 270}}><Heading size={73}>Ask these four questions before you write code.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1030, padding: 25, opacity: p}}>
          <Tag color={C.cyan}>SAVE THIS FRAME</Tag>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 18}}>What do you do today?</div>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 10}}>How often does it happen?</div>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 10}}>What does it cost you?</div>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 10}}>What have you tried already?</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 25, fontWeight: 850, color: C.green}}>And before you build your SaaS…</div>
        <Footer label="J07 / NATIVE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_CTA;
