import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene03_CoreWorkflow: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 650], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 320, y: -16, zoom: 1.09}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 150}}><Kicker>WHAT MUST EXIST IN V1?</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={68}>The smallest workflow that delivers the promise.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 700, padding: 26}}>
          <Tag color={C.green}>CORE USER OUTCOME</Tag>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 55, opacity: p}}>
            {["PROBLEM", "ONE JOB", "USEFUL RESULT"].map((v, i) => <div key={v} style={{width: 230, border: "2px solid " + [C.amber,C.cyan,C.green][i], borderRadius: 16, padding: "28px 10px", textAlign: "center", fontFamily: "monospace", fontSize: 18, color: [C.amber,C.cyan,C.green][i]}}>{v}</div>)}
          </div>
          <div style={{marginTop: 45, fontSize: 24, fontWeight: 800}}>Everything else has to justify its cost.</div>
        </Panel>
        <div style={{position: "absolute", left: 110, top: 1240}}>
          <VectorTrace width={800} height={70} path="M 10 35 L 790 35" pathLength={780} startFrame={40} durationInFrames={500} color={C.green} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J05 / OUTCOME BEFORE FEATURES"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_CoreWorkflow;
