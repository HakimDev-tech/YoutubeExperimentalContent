import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const resolveCode = "const localFrame = Math.max(\n  0,\n  Math.min(durationInFrames, frame - startFrame)\n);\nconst progress = localFrame / durationInFrames;";

const Scene03_CurrentFrame: React.FC = () => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [0, 580], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 300, x: 20, zoom: 1.1}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>THE RENDERER ASKS: WHAT FRAME IS THIS?</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={66}>The current frame determines the visual state.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 24}}>
          <Tag color={C.cyan}>FRAME RESOLUTION</Tag>
          <CodeStudio code={resolveCode} mode="focus" highlightLines={[1,2,3,4,5]} fontSize={19}/>
        </Panel>
        <div style={{position: "absolute", left: 100, top: 1280, fontFamily: "monospace", fontSize: 20, color: C.green}}>FRAME {Math.round(progress * 2400).toString().padStart(4,"0")} / SCENE PROGRESS {Math.round(progress*100)}%</div>
        <div style={{position: "absolute", left: 110, bottom: 145}}>
          <VectorTrace width={820} height={55} path="M 5 28 L 810 28" pathLength={805} startFrame={40} durationInFrames={520} color={C.cyan} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J09 / FRAME → LOCAL STATE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_CurrentFrame;
