import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene05_Close: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 440], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 250, zoom: 1.08}, {atFrame: 479, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 155}}><Kicker>THE PRINCIPLE</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 280}}><Heading size={74}>Automation should accelerate judgment, not replace it.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1050, padding: 24, opacity: p}}>
          <Tag color={C.cyan}>FULL BUILD WALKTHROUGH</Tag>
          <div style={{fontSize: 27, fontWeight: 850, marginTop: 16}}>J01 · How I Designed and Built CutScript</div>
          <div style={{fontSize: 21, color: C.muted, marginTop: 12}}>Open the Related Video to see the complete workflow.</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 27, fontWeight: 850, color: C.amber}}>Because a quiet sound is not always dead air.</div>
        <Footer label="J04 / RELATED VIDEO: J01"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_Close;
