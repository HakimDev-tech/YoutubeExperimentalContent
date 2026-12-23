import React from "react";
import {AbsoluteFill} from "remotion";
import {CodeStudio, DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const source = "const frame = useCurrentFrame();\nconst progress = interpolate(frame, [0, 60], [0, 1]);\nreturn <TechnicalScene progress={progress} />;";

const Scene01_Hook: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text}}>
    <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.06}, {atFrame: 500, x: 60, zoom: 1.14}, {atFrame: 1079, zoom: 1.03}]}>
      <div style={{position: "absolute", left: 110, top: 95}}><Kicker>HK LABS / PRODUCTION ENGINEERING</Kicker></div>
      <div style={{position: "absolute", left: 110, top: 175}}><Heading size={62}>This video is a TypeScript project.</Heading></div>
      <div style={{position: "absolute", left: 110, top: 360, width: 920}}><CodeStudio code={source} mode="focus" highlightLines={[1,2,3]} fontSize={22}/></div>
      <Panel accent={C.cyan} style={{position: "absolute", right: 110, top: 365, width: 590, height: 360, padding: 25}}>
        <Tag color={C.cyan}>FRAME 0180</Tag>
        <div style={{fontSize: 28, fontWeight: 850, marginTop: 30}}>Rendered visual state</div>
        <div style={{height: 170, marginTop: 25, borderRadius: 14, background: "linear-gradient(135deg,#123B4A,#15243A)", display: "grid", placeItems: "center", fontFamily: "monospace", color: C.cyan, fontSize: 20}}>SAME SOURCE → SAME FRAME</div>
      </Panel>
      <div style={{position: "absolute", left: 110, bottom: 150, fontSize: 27, fontWeight: 800}}>Precise. Reusable. Reproducible.</div>
      <Footer label="J08 / COLD OPEN"/>
    </DirectorCamera>
  </AbsoluteFill>
);
export default Scene01_Hook;
