import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const features = ["Full timeline editor", "Cloud rendering farm", "Team collaboration", "Template marketplace", "AI assistant"];

const Scene02_FeatureOverload: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 220, x: 18, zoom: 1.09}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 155}}><Kicker>THE FEATURE TRAP</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={70}>A small promise doesn't need a giant roadmap.</Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 690, display: "flex", flexDirection: "column", gap: 15}}>
          {features.map((feature, i) => {
            const p = interpolate(f, [i * 45, i * 45 + 28], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Panel key={feature} accent={C.red} style={{padding: 18, opacity: p, transform: "translateX(" + ((1 - p) * 35) + "px)", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <span style={{fontSize: 23, fontWeight: 750, textDecoration: "line-through", textDecorationColor: C.red}}>{feature}</span>
              <Tag color={C.red}>NOT V1</Tag>
            </Panel>;
          })}
        </div>
        <Footer label="J05 / HYPOTHETICAL SCOPE EXAMPLE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_FeatureOverload;
