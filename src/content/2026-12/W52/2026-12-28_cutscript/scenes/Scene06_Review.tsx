import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing, VectorTrace} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Reveal, Tag, Waveform} from "./SceneKit";

const Scene06_Review: React.FC = () => {
  const f = useCurrentFrame();
  const cutProgress = interpolate(f, [180, 1050], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const reviewProgress = interpolate(f, [1150, 2200], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 900, x: 80, zoom: 1.17}, {atFrame: 1900, x: -75, zoom: 1.13}, {atFrame: 2999, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 118, top: 104}}><Kicker>05 / REVIEW IS A FEATURE</Kicker></div>
        <div style={{position: "absolute", left: 118, top: 172}}><Heading size={62}>Automation proposes. You decide.</Heading></div>
        <Panel accent={C.line} style={{position: "absolute", left: 118, top: 350, width: 1680, padding: 28}}>
          <div style={{display: "flex", justifyContent: "space-between", color: C.muted, fontFamily: "monospace", fontSize: 15, marginBottom: 18}}>
            <span>REVIEW MODEL / ILLUSTRATIVE TIMELINE</span><Tag color={C.amber}>CANDIDATE CUTS</Tag>
          </div>
          <Waveform width={1600} height={190} />
          <div style={{display: "flex", gap: 10, marginTop: 20, opacity: cutProgress}}>
            {Array.from({length: 12}, (_, i) => <div key={i} style={{height: 12, flex: 1, borderRadius: 6, background: i === 3 || i === 8 ? C.red : C.green, opacity: i === 3 || i === 8 ? 0.85 : 0.55}}/>)}
          </div>
        </Panel>
        <div style={{position: "absolute", left: 150, top: 735, display: "flex", gap: 18}}>
          {[
            {title: "AUTO-SKIP PREVIEW", note: "Hear the proposed pacing", color: C.cyan},
            {title: "AUDITION SEGMENT", note: "Listen to one region", color: C.green},
            {title: "EXCLUDE SEGMENT", note: "Keep a questionable cut", color: C.amber},
          ].map((item, i) => <Reveal key={item.title} at={i * 30}><Panel accent={item.color} style={{width: 500, padding: 20, opacity: reviewProgress}}>
            <div style={{fontFamily: "monospace", color: item.color, fontSize: 14}}>{item.title}</div>
            <div style={{fontSize: 23, fontWeight: 750, marginTop: 12}}>{item.note}</div>
          </Panel></Reveal>)}
        </div>
        <div style={{position: "absolute", left: 150, bottom: 125, width: 1550}}>
          <VectorTrace width={1500} height={45} path="M 10 22 C 240 22 300 22 500 22 S 900 22 1100 22 S 1300 22 1490 22" pathLength={1480} startFrame={300} durationInFrames={2200} color={C.green} strokeWidth={4} pulseLength={35} loopPulse={false}/>
        </div>
        <Footer label="06 / HUMAN REVIEW"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene06_Review;
