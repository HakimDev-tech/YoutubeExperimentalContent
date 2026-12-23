import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Waveform} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 24], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.13}, {atFrame: 60, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 78, top: 185}}><Kicker>EDITORIAL JUDGMENT</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 330}}><Heading size={88}>A quiet sound is not always <span style={{color: C.red}}>dead air.</span></Heading></div>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 1030, padding: 22, opacity: p}}>
          <div style={{fontFamily: "monospace", color: C.muted, fontSize: 16, marginBottom: 14}}>ILLUSTRATIVE AUDIO PROFILE / LISTEN BEFORE CUTTING</div>
          <Waveform width={850} height={170} bars={48} color={C.green}/>
        </Panel>
        <Footer label="J04 / SATELLITE SHORT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene01_Hook;
