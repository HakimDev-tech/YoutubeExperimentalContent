import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const frameCode = "const frame = useCurrentFrame();\nconst x = interpolate(frame, [0, 90], [0, 420]);\nconst opacity = interpolate(frame, [0, 12], [0, 1]);\nconst style = { transform: 'translateX(' + x + 'px)', opacity };";

const Scene03_FrameBased: React.FC = () => {
  const f = useCurrentFrame();
  const marker = interpolate(f, [0, 2850], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1000, x: 90, zoom: 1.16}, {atFrame: 2000, x: -80, zoom: 1.2}, {atFrame: 2999, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>02 / FRAME-BASED RENDERING</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 165}}><Heading size={58}>A video is a sequence of deterministic frame states.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 110, top: 360, width: 1110, padding: 25}}>
          <div style={{display: "flex", justifyContent: "space-between", marginBottom: 18}}><Tag color={C.cyan}>REMOTION / REACT</Tag><span style={{fontFamily: "monospace", color: C.muted}}>FRAME → COMPONENT STATE</span></div>
          <CodeStudio code={frameCode} mode="focus" highlightLines={[1,2,3,4]} fontSize={22}/>
        </Panel>
        <Panel accent={C.green} style={{position: "absolute", right: 110, top: 470, width: 490, height: 250, padding: 24}}>
          <Tag color={C.green}>CURRENT FRAME</Tag>
          <div style={{fontSize: 62, fontWeight: 900, marginTop: 30}}>{Math.round(marker * 2400).toString().padStart(4,"0")}</div>
          <div style={{fontFamily: "monospace", color: C.muted}}>ANIMATION PROGRESS</div>
        </Panel>
        <div style={{position: "absolute", left: 150, bottom: 170}}>
          <VectorTrace width={1500} height={80} path="M 10 40 C 250 40 300 10 520 10 S 820 70 1040 70 S 1280 40 1490 40" pathLength={1520} startFrame={180} durationInFrames={2400} color={C.cyan} strokeWidth={5} loopPulse={false}/>
        </div>
        <Footer label="J08 / FRAME CLOCK"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_FrameBased;
