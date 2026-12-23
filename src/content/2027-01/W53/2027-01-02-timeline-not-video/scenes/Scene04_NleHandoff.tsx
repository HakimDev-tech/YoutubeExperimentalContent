import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene04_NleHandoff: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 540], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 320, x: -20, zoom: 1.1}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>THE HANDOFF</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 270}}><Heading size={70}>A timeline file is not the video.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 680, padding: 26}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", opacity: p}}>
            <div><Tag color={C.cyan}>CUTSCRIPT</Tag><div style={{fontSize: 27, fontWeight: 850, marginTop: 15}}>Edit decisions</div></div>
            <VectorTrace width={170} height={60} path="M 5 30 L 160 30" pathLength={155} startFrame={50} durationInFrames={480} color={C.green} strokeWidth={5} loopPulse={false}/>
            <div><Tag color={C.green}>YOUR NLE</Tag><div style={{fontSize: 27, fontWeight: 850, marginTop: 15}}>Creative edit</div></div>
          </div>
          <div style={{display: "flex", gap: 12, marginTop: 45, flexWrap: "wrap"}}>
            {["B-roll", "Captions", "Sound design", "Final render"].map((v) => <Tag key={v} color={C.muted}>{v}</Tag>)}
          </div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1250, fontSize: 24, color: C.muted}}>Keep the creative decisions in the tool you already use.</div>
        <Footer label="J06 / EDITABLE HANDOFF"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_NleHandoff;
