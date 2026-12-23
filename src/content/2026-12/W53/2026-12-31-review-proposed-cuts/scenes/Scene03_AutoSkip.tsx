import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene03_AutoSkip: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 450], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 250, x: 20, zoom: 1.1}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 155}}><Kicker>PREVIEW THE PACING</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 275}}><Heading size={72}>Auto-Skip is a preview, not a verdict.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 690, padding: 28}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}><Tag color={C.cyan}>ILLUSTRATIVE PLAYBACK FLOW</Tag><span style={{fontFamily: "monospace", color: C.muted}}>REVIEW MODE</span></div>
          <div style={{display: "flex", alignItems: "center", gap: 18, marginTop: 45}}>
            <div style={{width: 150, height: 110, border: "2px solid " + C.green, borderRadius: 16, display: "grid", placeItems: "center", fontFamily: "monospace", color: C.green}}>KEEP</div>
            <VectorTrace width={120} height={60} path="M 5 30 L 115 30" pathLength={110} startFrame={20} durationInFrames={420} color={C.cyan} strokeWidth={5} loopPulse={false}/>
            <div style={{width: 150, height: 110, border: "2px dashed " + C.red, borderRadius: 16, display: "grid", placeItems: "center", fontFamily: "monospace", color: C.red}}>SKIP</div>
            <VectorTrace width={120} height={60} path="M 5 30 L 115 30" pathLength={110} startFrame={80} durationInFrames={420} color={C.cyan} strokeWidth={5} loopPulse={false}/>
            <div style={{width: 150, height: 110, border: "2px solid " + C.green, borderRadius: 16, display: "grid", placeItems: "center", fontFamily: "monospace", color: C.green}}>KEEP</div>
          </div>
          <div style={{fontSize: 23, color: C.muted, marginTop: 35, opacity: p}}>Listen to the rhythm before you export the timeline.</div>
        </Panel>
        <Footer label="J04 / PREVIEW THE RESULT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_AutoSkip;
