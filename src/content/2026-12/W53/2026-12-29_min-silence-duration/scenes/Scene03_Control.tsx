import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene03_Control: React.FC = () => {
  const f = useCurrentFrame();
  const knob = interpolate(f, [0, 440], [0.12, 250 / 1850], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 240, x: 24, zoom: 1.1}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 175}}><Kicker>IN THE CUTSCRIPT SOURCE</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 290}}><Heading size={72}>400 ms is the current default.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 30}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{fontFamily: "monospace", fontSize: 19, color: C.muted}}>MIN SILENCE DURATION</div>
            <Tag color={C.cyan}>400 ms</Tag>
          </div>
          <div style={{position: "relative", marginTop: 60, height: 14, borderRadius: 8, background: "#2B3A50"}}>
            <div style={{position: "absolute", left: 0, top: 0, width: (knob * 100) + "%", height: "100%", borderRadius: 8, background: C.cyan}}/>
            <div style={{position: "absolute", left: (knob * 100) + "%", top: "50%", width: 34, height: 34, borderRadius: 20, background: C.text, border: "5px solid " + C.cyan, transform: "translate(-50%,-50%)"}}/>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", marginTop: 28, fontFamily: "monospace", fontSize: 17, color: C.muted}}><span>150 ms</span><span>2,000 ms</span></div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 44}}>The app's current default state is 400 ms. The slider range is 150–2,000 ms.</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1280, fontSize: 25, fontWeight: 800}}>Presets are different starting points:</div>
        <div style={{position: "absolute", left: 78, right: 78, top: 1360, display: "flex", flexDirection: "column", gap: 16}}>
          {["Course / OBS — 450 ms", "YouTube — 250 ms", "Podcast — 500 ms"].map((v, i) => <div key={v} style={{padding: 18, borderLeft: "5px solid " + [C.green,C.cyan,C.violet][i], background: C.panel, fontFamily: "monospace", fontSize: 20}}>{v}</div>)}
        </div>
        <Footer label="J02 / DEFAULTS ≠ UNIVERSAL SETTINGS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_Control;
