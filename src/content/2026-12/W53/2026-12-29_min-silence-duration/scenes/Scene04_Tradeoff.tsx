import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene04_Tradeoff: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 260], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 480, x: -20, zoom: 1.08}, {atFrame: 959, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 170}}><Kicker>THERE IS NO UNIVERSAL VALUE</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 275}}><Heading size={70}>Tune it against your actual recording.</Heading></div>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 24}}>
          <div style={{fontSize: 28, fontWeight: 850, color: C.amber}}>Lower the duration</div>
          <div style={{fontSize: 23, marginTop: 12}}>More short gaps can become cut candidates.</div>
        </Panel>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 900, padding: 24}}>
          <div style={{fontSize: 28, fontWeight: 850, color: C.green}}>Raise the duration</div>
          <div style={{fontSize: 23, marginTop: 12}}>More short pauses are preserved — but some long pauses may remain.</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1210, opacity: p}}>
          <div style={{fontSize: 29, fontWeight: 900}}>Preview every proposed cut.</div>
          <div style={{fontSize: 24, color: C.muted, marginTop: 14}}>Threshold, minimum duration and the recording itself work together.</div>
        </div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1510, padding: 22}}>
          <Tag color={C.cyan}>FULL BUILD WALKTHROUGH</Tag>
          <div style={{fontSize: 25, fontWeight: 800, marginTop: 14}}>Watch J01 · How I Designed and Built CutScript</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 25, fontWeight: 800, color: C.cyan}}>And that's why your silence detector is probably cutting too much.</div>
        <Footer label="J02 / RELATED VIDEO: J01"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_Tradeoff;
