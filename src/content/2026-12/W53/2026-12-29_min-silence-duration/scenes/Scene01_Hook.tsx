import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag, Waveform} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene01_Hook: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 28], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text, overflow: "hidden"}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.12}, {atFrame: 60, x: -18, zoom: 1.2}, {atFrame: 119, zoom: 1.04}]}>
        <div style={{position: "absolute", left: 78, top: 190}}><Kicker>EDITING AUTOMATION / 01</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 340}}>
          <Heading size={86}>Your silence detector is <span style={{color: C.red}}>cutting too much.</span></Heading>
        </div>
        <Panel accent={C.red} style={{position: "absolute", left: 78, right: 78, top: 900, padding: 22, opacity: p}}>
          <div style={{fontFamily: "monospace", color: C.muted, fontSize: 17, marginBottom: 16}}>ILLUSTRATIVE WAVEFORM / SHORT GAPS ARE NOT AUTOMATICALLY DEAD AIR</div>
          <Waveform width={850} height={180} bars={48} color={C.green}/>
        </Panel>
        <div style={{position: "absolute", left: 80, right: 80, top: 1320, fontSize: 36, fontWeight: 800, color: C.amber}}>The problem may not be your volume threshold.</div>
        <Footer label="J02 / 9:16"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene01_Hook;
