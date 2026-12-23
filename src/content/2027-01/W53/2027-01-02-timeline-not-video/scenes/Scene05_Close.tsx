import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene05_Close: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 420], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 250, zoom: 1.08}, {atFrame: 479, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>THE TRADE-OFF</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={67}>Import. Verify. Relink if needed.</Heading></div>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 700, padding: 25}}>
          <Tag color={C.amber}>AFTER IMPORT</Tag>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 24}}>Check frame rate and clip boundaries.</div>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 14}}>Relink the original media when required.</div>
        </Panel>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 1180, padding: 24, opacity: p}}>
          <Tag color={C.cyan}>FULL BUILD WALKTHROUGH</Tag>
          <div style={{fontSize: 26, fontWeight: 850, marginTop: 15}}>J01 · How I Designed and Built CutScript</div>
          <div style={{fontSize: 20, color: C.muted, marginTop: 12}}>Watch the complete export handoff in the Related Video.</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 25, fontWeight: 850, color: C.green}}>And that's why I didn't build another video editor.</div>
        <Footer label="J06 / RELATED VIDEO: J01"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_Close;
