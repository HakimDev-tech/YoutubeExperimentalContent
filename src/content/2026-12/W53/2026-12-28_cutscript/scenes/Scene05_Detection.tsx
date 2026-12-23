import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CodeStudio, DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "./SceneKit";

const detectionCode = [
  "const attackDb = state.thresholdDb;",
  "const releaseDb = Math.max(-90, attackDb - 4);",
  "const minSilenceBins = Math.max(1,",
  "  Math.round((state.minSilenceMs / 1000) / state.binDuration));",
  "const minSpeechSec = state.minSpeechMs / 1000;",
  "const paddingSec = state.paddingMs / 1000;",
].join("\n");

const Scene05_Detection: React.FC = () => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [0, 2700], [0, 100], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1000, x: 80, zoom: 1.14}, {atFrame: 2050, x: -90, y: 10, zoom: 1.18}, {atFrame: 3299, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 118, top: 92}}><Kicker>04 / DETECTION CONTROLS</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 155}}><Heading size={57}>The detector is a small state machine.</Heading></div>
        <Panel accent={C.violet} style={{position: "absolute", left: 118, top: 315, width: 1000, padding: 24}}>
          <div style={{display: "flex", justifyContent: "space-between", marginBottom: 15}}><Tag color={C.violet}>SOURCE-VERIFIED LOGIC</Tag><span style={{fontFamily: "monospace", color: C.muted, fontSize: 14}}>computeSegmentsForItem()</span></div>
          <CodeStudio code={detectionCode} mode="focus" highlightLines={[1, 2, 3, 4, 5, 6]} fontSize={21}/>
        </Panel>
        <div style={{position: "absolute", right: 118, top: 315, width: 560, display: "flex", flexDirection: "column", gap: 16}}>
          {[
            {label: "ATTACK THRESHOLD", value: "-34 dB", note: "Default state", color: C.cyan},
            {label: "RELEASE THRESHOLD", value: "-38 dB", note: "4 dB below attack", color: C.violet},
            {label: "MINIMUM SILENCE", value: "400 ms", note: "Short gaps are bridged", color: C.amber},
            {label: "MIN SPEECH / ANTI-CLICK", value: "120 ms", note: "Filters tiny speech regions", color: C.green},
            {label: "BREATHING PADDING", value: "120 ms", note: "Preserves boundary room", color: C.green},
          ].map((item, i) => <Reveal key={item.label} at={i * 20}><Panel accent={item.color} style={{padding: 17, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div><div style={{fontFamily: "monospace", fontSize: 13, color: item.color}}>{item.label}</div><div style={{fontSize: 14, color: C.muted, marginTop: 6}}>{item.note}</div></div>
            <div style={{fontSize: 28, fontWeight: 850}}>{item.value}</div>
          </Panel></Reveal>)}
        </div>
        <div style={{position: "absolute", left: 120, bottom: 132, fontFamily: "monospace", color: C.muted, fontSize: 16}}>ILLUSTRATIVE DEFAULT STATE · PRESETS OVERRIDE THESE VALUES</div>
        <div style={{position: "absolute", right: 120, bottom: 126, width: 420, height: 6, borderRadius: 10, background: "#243244"}}><div style={{width: progress + "%", height: "100%", background: C.cyan, borderRadius: 10}}/></div>
        <Footer label="05 / THRESHOLD · HYSTERESIS · MIN SPEECH · PADDING"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene05_Detection;
