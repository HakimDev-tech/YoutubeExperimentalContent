import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const formats = [
  {name: "FCPXML", version: "v1.9", target: "Resolve / Final Cut workflows", color: C.cyan},
  {name: "XMEML XML", version: "v5", target: "Premiere / CapCut Desktop workflows", color: C.violet},
  {name: "CMX 3600 EDL", version: "DF / NDF", target: "Compatible editing systems", color: C.amber},
];

const Scene03_Formats: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 300, x: 20, zoom: 1.09}, {atFrame: 599, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>THREE EDIT-DECISION FORMATS</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={68}>Choose the timeline format your editor supports.</Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 660, display: "flex", flexDirection: "column", gap: 18}}>
          {formats.map((item, i) => {
            const p = interpolate(f, [i * 70, i * 70 + 40], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Panel key={item.name} accent={item.color} style={{padding: 22, opacity: p, transform: "translateX(" + ((1 - p) * 24) + "px)"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <div style={{fontSize: 29, fontWeight: 900}}>{item.name}</div><Tag color={item.color}>{item.version}</Tag>
              </div>
              <div style={{fontSize: 20, color: C.muted, marginTop: 12}}>{item.target}</div>
            </Panel>;
          })}
        </div>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 145, fontSize: 21, color: C.amber}}>Compatibility depends on the target editor and version.</div>
        <Footer label="J06 / EXPORT FORMATS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene03_Formats;
