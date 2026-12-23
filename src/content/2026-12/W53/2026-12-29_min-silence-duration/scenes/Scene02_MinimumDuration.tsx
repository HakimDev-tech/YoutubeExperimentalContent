import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene02_MinimumDuration: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 300], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 180, y: -20, zoom: 1.1}, {atFrame: 359, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 175}}><Kicker>THE CONTROL THAT MATTERS</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 290}}><Heading size={72}>Minimum silence duration.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 560, padding: 26}}>
          <Tag color={C.green}>SHORT GAP / BRIDGED</Tag>
          <div style={{fontSize: 48, fontWeight: 900, marginTop: 20}}>180 ms</div>
          <div style={{height: 16, borderRadius: 8, background: "#233247", marginTop: 20, overflow: "hidden"}}><div style={{width: "23%", height: "100%", background: C.green}}/></div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 16}}>Below the 400 ms default: the short gap is bridged.</div>
        </Panel>
        <Panel accent={C.red} style={{position: "absolute", left: 78, right: 78, top: 970, padding: 26}}>
          <Tag color={C.red}>LONGER GAP / CANDIDATE</Tag>
          <div style={{fontSize: 48, fontWeight: 900, marginTop: 20}}>820 ms</div>
          <div style={{height: 16, borderRadius: 8, background: "#233247", marginTop: 20, overflow: "hidden"}}><div style={{width: "100%", height: "100%", background: C.red}}/></div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 16}}>Above the 400 ms default: it can become a silence region.</div>
        </Panel>
        <div style={{position: "absolute", left: 100, top: 1510, opacity: p}}>
          <VectorTrace width={820} height={80} path="M 10 40 C 180 40 220 40 400 40 S 650 40 810 40" pathLength={800} startFrame={35} durationInFrames={260} color={C.cyan} strokeWidth={5} loopPulse={false}/>
        </div>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 170, fontSize: 24, color: C.amber}}>Illustrative examples — the threshold and audio signal also affect detection.</div>
        <Footer label="J02 / MINIMUM DURATION"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_MinimumDuration;
