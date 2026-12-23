import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const layers = [
  {name: "src/design-system", detail: "tokens · primitives · audio", color: C.cyan},
  {name: "src/engine", detail: "timeline · camera · code · vector", color: C.violet},
  {name: "src/content", detail: "episode composition · scenes · schema", color: C.green},
  {name: "src/Root.tsx", detail: "composition registration", color: C.amber},
];

const Scene04_EpisodeArchitecture: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1000, x: 80, zoom: 1.15}, {atFrame: 2000, x: -60, zoom: 1.13}, {atFrame: 3119, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>03 / EPISODE ARCHITECTURE</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 165}}><Heading size={58}>Shared primitives. Isolated episodes.</Heading></div>
        <div style={{position: "absolute", left: 110, right: 110, top: 340, display: "flex", flexDirection: "column", gap: 16}}>
          {layers.map((item, i) => {
            const p = interpolate(f, [i * 110, i * 110 + 55], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Panel key={item.name} accent={item.color} style={{padding: 22, opacity: p, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <div><div style={{fontFamily: "monospace", fontSize: 20, color: item.color}}>{item.name}</div><div style={{fontSize: 21, color: C.muted, marginTop: 8}}>{item.detail}</div></div>
              <Tag color={item.color}>LAYER 0{i+1}</Tag>
            </Panel>;
          })}
        </div>
        <div style={{position: "absolute", left: 170, bottom: 155}}>
          <VectorTrace width={1500} height={70} path="M 10 35 L 1490 35" pathLength={1480} startFrame={300} durationInFrames={2400} color={C.cyan} strokeWidth={4} loopPulse={false}/>
        </div>
        <Footer label="J08 / REPOSITORY BOUNDARIES"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_EpisodeArchitecture;
