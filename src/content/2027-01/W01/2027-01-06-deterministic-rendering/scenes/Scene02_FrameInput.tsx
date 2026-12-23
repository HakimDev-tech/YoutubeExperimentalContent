import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const code = "const frame = useCurrentFrame();\nconst sceneState = timeline.resolve(frame);\nreturn <Scene state={sceneState} />;";

const Scene02_FrameInput: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 340], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 220, x: 18, zoom: 1.09}, {atFrame: 419, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>THE FRAME IS AN EXPLICIT INPUT</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={70}>Inspect the scene at a known frame.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 24, opacity: p}}>
          <Tag color={C.cyan}>REMOTION / TIMELINE</Tag>
          <CodeStudio code={code} mode="focus" highlightLines={[1,2,3]} fontSize={19}/>
        </Panel>
        <Footer label="J10 / FRAME INPUT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_FrameInput;
