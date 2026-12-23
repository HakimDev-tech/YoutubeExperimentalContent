import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "./SceneKit";

const Scene07_Export: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 2900], [0, 1], {extrapolateRight: "clamp"});
  const formats = [
    {name: "FCPXML", version: "v1.9", target: "DaVinci Resolve / Final Cut workflows", color: C.cyan},
    {name: "XMEML XML", version: "v5", target: "Premiere Pro / CapCut Desktop workflows", color: C.violet},
    {name: "CMX 3600 EDL", version: "DF / NDF", target: "Compatible editing systems", color: C.amber},
  ];
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 900, x: 80, zoom: 1.15}, {atFrame: 2000, x: -70, y: 10, zoom: 1.18}, {atFrame: 3599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 118, top: 100}}><Kicker>06 / THE HANDOFF</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 168}}><Heading size={62}>Export the edit decisions, not an MP4.</Heading></div>
        <div style={{position: "absolute", left: 118, top: 350, display: "flex", gap: 20}}>
          {formats.map((item, i) => <Reveal key={item.name} at={i * 38}><Panel accent={item.color} style={{width: 520, height: 230, padding: 24}}>
            <div style={{display: "flex", justifyContent: "space-between"}}><Tag color={item.color}>{item.version}</Tag><span style={{fontFamily: "monospace", color: item.color, fontSize: 14}}>EXPORT 0{i + 1}</span></div>
            <div style={{fontSize: 35, fontWeight: 900, marginTop: 32}}>{item.name}</div>
            <div style={{fontSize: 18, color: C.muted, marginTop: 16}}>{item.target}</div>
          </Panel></Reveal>)}
        </div>
        <div style={{position: "absolute", left: 220, top: 700, display: "flex", alignItems: "center", gap: 25, opacity: p}}>
          <Panel accent={C.green} style={{padding: 24, width: 400}}><div style={{fontFamily: "monospace", color: C.green}}>CUTSCRIPT</div><div style={{fontSize: 27, fontWeight: 800, marginTop: 12}}>Edit decision list</div></Panel>
          <VectorTrace width={180} height={80} path="M 5 40 L 170 40" pathLength={165} startFrame={180} durationInFrames={1500} color={C.cyan} strokeWidth={5} loopPulse={false}/>
          <Panel accent={C.cyan} style={{padding: 24, width: 400}}><div style={{fontFamily: "monospace", color: C.cyan}}>NLE</div><div style={{fontSize: 27, fontWeight: 800, marginTop: 12}}>Continue the creative edit</div></Panel>
        </div>
        <div style={{position: "absolute", left: 220, bottom: 128, color: C.amber, fontSize: 22, fontWeight: 700}}>Import → verify frame rate + boundaries → relink media if needed.</div>
        <Footer label="07 / EDITABLE TIMELINE HANDOFF"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene07_Export;
