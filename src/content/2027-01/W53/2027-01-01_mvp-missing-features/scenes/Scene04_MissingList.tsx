import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene04_MissingList: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 700], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 470, x: -18, zoom: 1.08}, {atFrame: 959, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>WRITE THE EXCLUSIONS DOWN</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={68}>A deliberate “not now” list protects the product.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 680, padding: 28, opacity: p}}>
          <Tag color={C.green}>OUT OF SCOPE / V1</Tag>
          <div style={{display: "flex", flexDirection: "column", gap: 15, marginTop: 28}}>
            {["Collaboration", "Marketplace", "Advanced templates", "AI assistant"].map((v) => <div key={v} style={{display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 750}}><span>{v}</span><span style={{fontFamily: "monospace", color: C.green}}>DEFERRED</span></div>)}
          </div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1320, fontSize: 22, color: C.muted}}>Comment with one feature you're deliberately excluding from your MVP.</div>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 26, fontWeight: 850, color: C.cyan}}>And your MVP is defined by what you refuse to build.</div>
        <Footer label="J05 / NATIVE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_MissingList;
