import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene03_BrokenWorkflow: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 390], [0, 1], {extrapolateRight: "clamp"});
  const cards = [
    {title: "REVIEW", detail: "No way to inspect the result", color: C.red},
    {title: "ADJUST", detail: "No way to correct a bad cut", color: C.amber},
    {title: "CONTINUE", detail: "No usable handoff to the next tool", color: C.red},
  ];
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 220, x: 25, zoom: 1.09}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 150}}><Kicker>THE WORKFLOW BREAKS HERE</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={66}>The detection works.<br/><span style={{color: C.red}}>The product doesn't.</span></Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 690, display: "flex", flexDirection: "column", gap: 18}}>
          {cards.map((card, i) => <Panel key={card.title} accent={card.color} style={{padding: 23, opacity: p, transform: "translateX(" + ((1 - p) * 28) + "px)"}}>
            <div style={{fontFamily: "monospace", color: card.color, fontSize: 16}}>{card.title}</div>
            <div style={{fontSize: 25, fontWeight: 800, marginTop: 9}}>{card.detail}</div>
          </Panel>)}
        </div>
        <div style={{position: "absolute", left: 80, top: 1510}}>
          <VectorTrace width={850} height={60} path="M 10 30 L 840 30" pathLength={830} startFrame={80} durationInFrames={350} color={C.red} strokeWidth={4} loopPulse={false}/>
        </div>
        <Footer label="J03 / HYPOTHETICAL FAILURE MODE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_BrokenWorkflow;
