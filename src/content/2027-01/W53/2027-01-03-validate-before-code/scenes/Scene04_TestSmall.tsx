import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene04_TestSmall: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 500], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 270, x: 20, zoom: 1.09}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>TEST ONE PAINFUL STEP</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={70}>Hypothesis → smallest test → observed behaviour.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 700, padding: 28, opacity: p}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            {["HYPOTHESIS", "SMALL TEST", "EVIDENCE"].map((v, i) => <div key={v} style={{width: 220, border: "1px solid " + [C.amber,C.cyan,C.green][i], borderRadius: 15, padding: 20, textAlign: "center", fontFamily: "monospace", fontSize: 17, color: [C.amber,C.cyan,C.green][i]}}>{v}</div>)}
          </div>
          <div style={{marginTop: 42, fontSize: 24, fontWeight: 800}}>Watch whether someone changes what they do.</div>
        </Panel>
        <div style={{position: "absolute", left: 110, top: 1230}}>
          <VectorTrace width={800} height={70} path="M 5 35 L 790 35" pathLength={785} startFrame={40} durationInFrames={500} color={C.green} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J07 / BEHAVIOUR IS EVIDENCE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_TestSmall;
