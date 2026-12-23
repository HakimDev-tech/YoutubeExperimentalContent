import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene02_QuietSpeech: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 350], [0, 1], {extrapolateRight: "clamp"});
  const items = [
    {title: "A BREATH", detail: "May be part of the performance", color: C.green},
    {title: "A SOFT CONSONANT", detail: "Can sit close to the noise floor", color: C.amber},
    {title: "A WORD ENDING", detail: "Can be quiet but still meaningful", color: C.cyan},
  ];
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 220, x: 20, zoom: 1.09}, {atFrame: 419, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>LOW AMPLITUDE ≠ NO MEANING</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={68}>Listen for what the waveform can't tell you.</Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 650, display: "flex", flexDirection: "column", gap: 18}}>
          {items.map((item) => <Panel key={item.title} accent={item.color} style={{padding: 24, opacity: p}}>
            <Tag color={item.color}>{item.title}</Tag>
            <div style={{fontSize: 25, fontWeight: 800, marginTop: 14}}>{item.detail}</div>
          </Panel>)}
        </div>
        <Footer label="J04 / SPEECH IS NOT JUST LOUDNESS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_QuietSpeech;
