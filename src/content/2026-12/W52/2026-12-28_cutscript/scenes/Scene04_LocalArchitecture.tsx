import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag} from "./SceneKit";

const nodes = [
  {x: 120, label: "MEDIA FILE", detail: "audio / video", color: C.green},
  {x: 550, label: "BROWSER", detail: "Web Audio APIs", color: C.cyan},
  {x: 980, label: "ANALYSIS", detail: "RMS bins + segments", color: C.violet},
  {x: 1410, label: "REVIEW", detail: "human decision", color: C.amber},
];

const Scene04_LocalArchitecture: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 900, x: 90, zoom: 1.16}, {atFrame: 1800, x: -70, y: 10, zoom: 1.2}, {atFrame: 2999, zoom: 1.03}]}>
        <div style={{position: "absolute", left: 118, top: 100}}><Kicker>03 / LOCAL-FIRST ARCHITECTURE</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 165}}><Heading size={58}>The media analysis stays in the browser.</Heading></div>
        <div style={{position: "absolute", left: 120, top: 390, display: "flex", gap: 0}}>
          {nodes.map((n, i) => {
            const p = interpolate(f, [i * 150, i * 150 + 60], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Reveal key={n.label} at={i * 150}><Panel accent={n.color} style={{width: 340, height: 220, padding: 25, opacity: p}}>
              <div style={{fontFamily: "monospace", color: n.color, fontSize: 14}}>STAGE 0{i + 1}</div>
              <div style={{fontSize: 29, fontWeight: 850, marginTop: 30}}>{n.label}</div>
              <div style={{fontFamily: "monospace", color: C.muted, fontSize: 17, marginTop: 18}}>{n.detail}</div>
            </Panel></Reveal>;
          })}
        </div>
        <svg width="1920" height="1080" style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <VectorTrace width={1920} height={1080} path="M 460 500 L 550 500" pathLength={90} startFrame={80} durationInFrames={550} color={C.cyan} strokeWidth={5} loopPulse={false}/>
          <VectorTrace width={1920} height={1080} path="M 890 500 L 980 500" pathLength={90} startFrame={230} durationInFrames={550} color={C.violet} strokeWidth={5} loopPulse={false}/>
          <VectorTrace width={1920} height={1080} path="M 1320 500 L 1410 500" pathLength={90} startFrame={380} durationInFrames={550} color={C.amber} strokeWidth={5} loopPulse={false}/>
        </svg>
        <Panel accent={C.green} style={{position: "absolute", left: 220, top: 710, width: 1480, padding: 24, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
          <div><div style={{fontFamily: "monospace", color: C.green, fontSize: 14}}>PROCESSING BOUNDARY</div><div style={{fontSize: 26, fontWeight: 800, marginTop: 10}}>No CutScript media-upload processing path in this workflow.</div></div>
          <Tag color={C.green}>LOCAL ANALYSIS</Tag>
        </Panel>
        <div style={{position: "absolute", left: 220, bottom: 130, color: C.muted, fontSize: 21}}>Local does not mean unlimited: browser memory, codecs and device performance still matter.</div>
        <Footer label="04 / DATA FLOW"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_LocalArchitecture;
