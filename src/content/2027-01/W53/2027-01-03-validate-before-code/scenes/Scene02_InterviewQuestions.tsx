import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const questions = [
  {n: "01", title: "What do you do today?", color: C.cyan},
  {n: "02", title: "How often does it happen?", color: C.green},
  {n: "03", title: "What does it cost you?", color: C.amber},
  {n: "04", title: "What have you tried already?", color: C.violet},
];

const Scene02_InterviewQuestions: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 250, x: 16, zoom: 1.09}, {atFrame: 479, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>FOUR QUESTIONS</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 255}}><Heading size={74}>Ask about the current behaviour.</Heading></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 650, display: "flex", flexDirection: "column", gap: 18}}>
          {questions.map((q, i) => {
            const p = interpolate(f, [i * 55, i * 55 + 35], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return <Panel key={q.n} accent={q.color} style={{padding: 22, display: "flex", alignItems: "center", gap: 20, opacity: p, transform: "translateX(" + ((1 - p) * 30) + "px)"}}>
              <div style={{fontFamily: "monospace", color: q.color, fontSize: 20}}>{q.n}</div>
              <div style={{fontSize: 25, fontWeight: 800}}>{q.title}</div>
            </Panel>;
          })}
        </div>
        <Footer label="J07 / USER INTERVIEW PROMPTS"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene02_InterviewQuestions;
