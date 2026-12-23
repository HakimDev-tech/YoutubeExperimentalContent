import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene04_ManualReview: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 500], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 300, x: -18, zoom: 1.09}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>KEEP THE EDITOR IN CONTROL</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 265}}><Heading size={72}>Inspect the segment. Then decide.</Heading></div>
        <Panel accent={C.amber} style={{position: "absolute", left: 78, right: 78, top: 640, padding: 26}}>
          <div style={{fontFamily: "monospace", color: C.muted, fontSize: 16}}>ILLUSTRATIVE REVIEW DECISION</div>
          <div style={{fontSize: 34, fontWeight: 900, marginTop: 25}}>Segment 04 · 00:12.40–00:13.10</div>
          <div style={{display: "flex", gap: 18, marginTop: 32, opacity: p}}>
            <div style={{flex: 1, border: "1px solid " + C.green, borderRadius: 14, padding: 20}}><Tag color={C.green}>AUDITION</Tag><div style={{fontSize: 22, marginTop: 14}}>Listen to this region</div></div>
            <div style={{flex: 1, border: "1px solid " + C.red, borderRadius: 14, padding: 20}}><Tag color={C.red}>EXCLUDE</Tag><div style={{fontSize: 22, marginTop: 14}}>Keep it in the edit</div></div>
          </div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1260, fontSize: 28, fontWeight: 850}}>The detector speeds up the first pass.</div>
        <div style={{position: "absolute", left: 78, right: 78, top: 1335, fontSize: 28, fontWeight: 850, color: C.green}}>You still own the final rhythm.</div>
        <Footer label="J04 / HUMAN-IN-THE-LOOP"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_ManualReview;
