import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const code = "const timeline = createDirectorTimeline()\n  .add('hook', 1080)\n  .add('problem', 2400)\n  .add('architecture', 3000);\n\nconst steps = timeline.resolve(frame);";

const Scene02_TimelineData: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 430], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 230, x: 20, zoom: 1.1}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>DESCRIBE THE SCENES</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={70}>A scene has an ID and a duration.</Heading></div>
        <Panel accent={C.violet} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 24, opacity: p}}>
          <div style={{display: "flex", justifyContent: "space-between", marginBottom: 16}}><Tag color={C.violet}>DIRECTOR TIMELINE API</Tag><span style={{fontFamily: "monospace", color: C.muted}}>src/engine/timeline</span></div>
          <CodeStudio code={code} mode="focus" highlightLines={[1,2,3,4,6]} fontSize={19}/>
        </Panel>
        <Footer label="J09 / TIMELINE AS DATA"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_TimelineData;
