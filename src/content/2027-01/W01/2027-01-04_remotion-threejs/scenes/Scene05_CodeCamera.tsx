import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const timelineCode = "const timeline = createDirectorTimeline()\n  .add('hook', 1080)\n  .add('problem', 2400)\n  .add('architecture', 3000);\nconst { get } = useDirectorTimeline(timeline);";

const Scene05_CodeCamera: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 2800], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1000, x: 90, zoom: 1.2, tiltY: -2}, {atFrame: 2100, x: -80, y: 20, zoom: 1.25}, {atFrame: 3299, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 110, top: 95}}><Kicker>04 / CODE + CAMERA</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 160}}><Heading size={58}>Motion should explain the structure.</Heading></div>
        <Panel accent={C.violet} style={{position: "absolute", left: 110, top: 340, width: 1100, padding: 24}}>
          <div style={{display: "flex", justifyContent: "space-between", marginBottom: 16}}><Tag color={C.violet}>REAL TIMELINE API</Tag><span style={{fontFamily: "monospace", color: C.muted}}>src/engine/timeline</span></div>
          <CodeStudio code={timelineCode} mode="focus" highlightLines={[1,2,3,4,5]} fontSize={21}/>
        </Panel>
        <Panel accent={C.cyan} style={{position: "absolute", right: 110, top: 450, width: 480, height: 270, padding: 22, opacity: p}}>
          <Tag color={C.cyan}>DIRECTOR CAMERA</Tag>
          <div style={{fontSize: 26, fontWeight: 850, marginTop: 22}}>Push in → reframe → reveal</div>
          <div style={{fontSize: 19, color: C.muted, marginTop: 14}}>Camera movement directs attention to the relevant code.</div>
        </Panel>
        <div style={{position: "absolute", left: 150, bottom: 150}}>
          <VectorTrace width={1500} height={70} path="M 10 55 C 260 55 330 10 550 10 S 900 60 1120 60 S 1320 25 1490 25" pathLength={1520} startFrame={220} durationInFrames={2700} color={C.cyan} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J08 / CODESTUDIO · DIRECTORCAMERA · VECTORTRACE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_CodeCamera;
