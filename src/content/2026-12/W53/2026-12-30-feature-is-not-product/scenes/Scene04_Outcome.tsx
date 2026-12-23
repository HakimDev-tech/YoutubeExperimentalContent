import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../2026-12-28_cutscript/scenes/SceneKit";

const Scene04_Outcome: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 700], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.03}, {atFrame: 500, y: -16, zoom: 1.08}, {atFrame: 959, zoom: 1.01}]}>
        <div style={{position: "absolute", left: 78, top: 145}}><Kicker>DESIGN FOR THE USER'S OUTCOME</Kicker></div>
        <div style={{position: "absolute", left: 78, right: 78, top: 260}}><Heading size={66}>A product connects the problem to a usable result.</Heading></div>
        <Panel accent={C.green} style={{position: "absolute", left: 78, right: 78, top: 650, padding: 26}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <Tag color={C.green}>USER WORKFLOW</Tag><span style={{fontFamily: "monospace", color: C.muted}}>OUTCOME &gt; FEATURE COUNT</span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 48, opacity: p}}>
            {["PROBLEM", "WORKFLOW", "OUTCOME"].map((v, i) => <div key={v} style={{width: 225, textAlign: "center"}}>
              <div style={{border: "2px solid " + [C.amber,C.cyan,C.green][i], borderRadius: 16, padding: "26px 10px", fontFamily: "monospace", fontSize: 19, color: [C.amber,C.cyan,C.green][i]}}>{v}</div>
            </div>)}
          </div>
          <div style={{marginTop: 30, fontSize: 25, fontWeight: 800}}>What can the user do now that they couldn't do before?</div>
        </Panel>
        <div style={{position: "absolute", left: 78, right: 78, top: 1370, fontSize: 24, color: C.muted}}>Build around the job. Make every feature earn its place.</div>
        <div style={{position: "absolute", left: 78, right: 78, top: 1450, fontSize: 21, fontWeight: 800, color: C.green}}>COMMENT: What feature shipped without solving the real workflow?</div>
        <div style={{position: "absolute", left: 78, right: 78, bottom: 140, fontSize: 26, fontWeight: 850, color: C.cyan}}>And that's how a feature can work perfectly and still be useless.</div>
        <Footer label="J03 / STANDALONE NATIVE"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene04_Outcome;
