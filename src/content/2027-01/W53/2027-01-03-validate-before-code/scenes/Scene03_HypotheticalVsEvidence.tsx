import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene03_HypotheticalVsEvidence: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 360], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 230, x: -20, zoom: 1.09}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>DON'T ASK FOR HYPOTHETICAL APPROVAL</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={70}>“Would you use my idea?”</Heading></div>
        <Panel accent={C.red} style={{position: "absolute", left: 78, right: 78, top: 600, padding: 26}}>
          <Tag color={C.red}>WEAK SIGNAL</Tag>
          <div style={{fontSize: 28, fontWeight: 850, marginTop: 18, textDecoration: "line-through", textDecorationColor: C.red}}>Hypothetical enthusiasm</div>
        </Panel>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 940, padding: 26, opacity: p}}>
          <Tag color={C.green}>STRONGER EVIDENCE</Tag>
          <div style={{fontSize: 28, fontWeight: 850, marginTop: 18}}>Show me how you solve it today.</div>
          <div style={{fontSize: 21, color: C.muted, marginTop: 12}}>Observe the workaround, friction and repeated behaviour.</div>
        </Panel>
        <Footer label="J07 / OBSERVE, DON'T LEAD"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_HypotheticalVsEvidence;
