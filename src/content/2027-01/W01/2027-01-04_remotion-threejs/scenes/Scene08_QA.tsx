import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const checks = ["Watch at normal speed", "Check narration sync", "Inspect mobile readability", "Remove distracting motion", "Verify assets and source"];

const Scene08_QA: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 2600], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1300, x: 55, zoom: 1.13}, {atFrame: 2699, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>07 / RENDER IS NOT APPROVAL</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 165}}><Heading size={58}>A successful render can still be a bad video.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 110, top: 360, width: 1680, padding: 28}}>
          <Tag color={C.green}>DIRECTOR QA</Tag>
          <div style={{display: "flex", flexDirection: "column", gap: 18, marginTop: 30}}>
            {checks.map((item, i) => {
              const q = interpolate(f, [i * 300, i * 300 + 100], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
              return <div key={item} style={{display: "flex", alignItems: "center", gap: 18, opacity: q}}>
                <div style={{width: 26, height: 26, border: "2px solid " + C.green, borderRadius: 6, display: "grid", placeItems: "center", color: C.green, fontWeight: 900}}>✓</div>
                <div style={{fontSize: 25, fontWeight: 750}}>{item}</div>
              </div>;
            })}
          </div>
        </Panel>
        <div style={{position: "absolute", left: 110, bottom: 145, fontSize: 22, color: C.muted, opacity: p}}>Reproducibility improves control. It does not replace editorial review.</div>
        <Footer label="J08 / QUALITY CONTROL"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene08_QA;
