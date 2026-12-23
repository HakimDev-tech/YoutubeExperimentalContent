import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene02_WhyCode: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 2100], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 900, x: 75, zoom: 1.13}, {atFrame: 1700, x: -70, zoom: 1.17}, {atFrame: 2399, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>01 / WHY MOVE MOTION GRAPHICS INTO CODE?</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 170}}><Heading size={58}>Technical videos repeat the same visual patterns.</Heading></div>
        <Panel accent={C.red} style={{position: "absolute", left: 110, top: 370, width: 760, height: 420, padding: 30}}>
          <Tag color={C.red}>MANUAL REBUILD</Tag>
          <div style={{fontSize: 30, fontWeight: 850, marginTop: 35}}>Change the source</div>
          <div style={{fontSize: 26, color: C.muted, marginTop: 18}}>Rebuild code panels, diagrams and timing by hand.</div>
          <div style={{marginTop: 35, display: "flex", gap: 12}}>{["EDIT", "RE-ALIGN", "RECHECK"].map((v) => <Tag key={v} color={C.red}>{v}</Tag>)}</div>
        </Panel>
        <Panel accent={C.green} style={{position: "absolute", right: 110, top: 370, width: 760, height: 420, padding: 30}}>
          <Tag color={C.green}>REUSABLE SCENE</Tag>
          <div style={{fontSize: 30, fontWeight: 850, marginTop: 35}}>Update the source</div>
          <div style={{fontSize: 26, color: C.muted, marginTop: 18}}>Re-render the scene from its declared state.</div>
          <div style={{marginTop: 35, display: "flex", gap: 12}}>{["COMMIT", "RENDER", "REVIEW"].map((v) => <Tag key={v} color={C.green}>{v}</Tag>)}</div>
        </Panel>
        <div style={{position: "absolute", left: 110, bottom: 155, fontSize: 24, color: C.muted, opacity: p}}>The goal is repeatability for technical visuals—not replacing every editing workflow.</div>
        <Footer label="J08 / THE MOTIVATION"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_WhyCode;
