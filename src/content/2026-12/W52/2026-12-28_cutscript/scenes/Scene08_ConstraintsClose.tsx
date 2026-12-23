import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "./SceneKit";

const Scene08_ConstraintsClose: React.FC = () => {
  const f = useCurrentFrame();
  const outro = interpolate(f, [3300, 4100], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.04}, {atFrame: 1500, x: 45, y: -12, zoom: 1.12}, {atFrame: 3000, x: -30, zoom: 1.06}, {atFrame: 4199, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 118, top: 100}}><Kicker>07 / CONSTRAINTS ARE PART OF THE PRODUCT</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 170}}><Heading size={62}>Local-first is a trade-off, not magic.</Heading></div>
        <div style={{position: "absolute", left: 118, top: 355, display: "flex", gap: 20}}>
          <Panel accent={C.green} style={{width: 760, padding: 30}}>
            <Tag color={C.green}>FREE TIER / CURRENT PRODUCT LABEL</Tag>
            <div style={{fontSize: 46, fontWeight: 900, marginTop: 26}}>1 clip</div>
            <div style={{fontSize: 25, color: C.muted, marginTop: 8}}>Up to 5 minutes</div>
          </Panel>
          <Panel accent={C.violet} style={{width: 760, padding: 30}}>
            <Tag color={C.violet}>PRO / CURRENT PRODUCT LABEL</Tag>
            <div style={{fontSize: 46, fontWeight: 900, marginTop: 26}}>$39 once</div>
            <div style={{fontSize: 25, color: C.muted, marginTop: 8}}>Longer clips + batch ZIP export</div>
          </Panel>
        </div>
        <div style={{position: "absolute", left: 118, top: 680, fontSize: 22, color: C.amber}}>Device memory, codecs and browser limits still apply. Verify current pricing before recording.</div>
        <div style={{position: "absolute", left: 118, top: 790, opacity: outro, transform: "translateY(" + ((1 - outro) * 18) + "px)"}}>
          <div style={{fontSize: 45, fontWeight: 900}}>Automate the repetitive first pass.</div>
          <div style={{fontSize: 45, fontWeight: 900, color: C.cyan}}>Keep the edit in your hands.</div>
          <div style={{marginTop: 24, display: "flex", gap: 14}}><Tag>cutscript.vercel.app</Tag><Tag color={C.green}>SOURCE CODE LINKED BELOW</Tag></div>
        </div>
        <Footer label="08 / TRY IT ON A SHORT SAMPLE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene08_ConstraintsClose;
