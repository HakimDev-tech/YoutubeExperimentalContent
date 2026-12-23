import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const Scene09_Close: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 1400], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 800, x: 35, zoom: 1.1}, {atFrame: 1499, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>THE PRACTICAL CONCLUSION</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 190}}><Heading size={64}>Use code where code makes the work easier to maintain.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 110, top: 650, width: 1680, padding: 32, opacity: p}}>
          <Tag color={C.cyan}>PRODUCTION REPOSITORY</Tag>
          <div style={{fontSize: 32, fontWeight: 850, marginTop: 22}}>github.com/HakimDev-tech/YoutubeExperimentalContent</div>
          <div style={{fontSize: 23, color: C.muted, marginTop: 18}}>Inspect the compositions, reusable primitives and rendering workflow.</div>
        </Panel>
        <div style={{position: "absolute", left: 110, bottom: 150, fontSize: 24, color: C.green}}>The question isn't whether you can make video with code. It's whether you should.</div>
        <Footer label="J08 / REPOSITORY LINK IN DESCRIPTION"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene09_Close;
