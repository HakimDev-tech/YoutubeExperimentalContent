import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const tradeoffs = [
  {title: "RENDER TIME", detail: "A small change can trigger a new render.", color: C.amber},
  {title: "ASSET PREP", detail: "Fonts, images, audio and licensing need care.", color: C.cyan},
  {title: "MAINTENANCE", detail: "Components and timing become code to own.", color: C.violet},
  {title: "FOOTAGE-HEAVY EDITS", detail: "A conventional editor may be faster.", color: C.red},
];

const Scene07_Tradeoffs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1000, x: 75, zoom: 1.14}, {atFrame: 2000, x: -65, zoom: 1.13}, {atFrame: 3599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>06 / THE ENGINEERING COST</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 165}}><Heading size={58}>Code-driven video has real overhead.</Heading></div>
        <div style={{position: "absolute", left: 110, right: 110, top: 360, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20}}>
          {tradeoffs.map((item, i) => {
            const p = interpolate(f, [i * 180, i * 180 + 70], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Panel key={item.title} accent={item.color} style={{padding: 26, minHeight: 220, opacity: p, transform: "translateY(" + ((1-p)*20) + "px)"}}>
              <Tag color={item.color}>{item.title}</Tag>
              <div style={{fontSize: 25, fontWeight: 800, marginTop: 24}}>{item.detail}</div>
            </Panel>;
          })}
        </div>
        <div style={{position: "absolute", left: 110, bottom: 155, fontSize: 23, color: C.muted}}>Best fit: repeatable code, diagrams and motion graphics. Weaker fit: spontaneous, footage-heavy stories.</div>
        <Footer label="J08 / TRADE-OFFS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene07_Tradeoffs;
