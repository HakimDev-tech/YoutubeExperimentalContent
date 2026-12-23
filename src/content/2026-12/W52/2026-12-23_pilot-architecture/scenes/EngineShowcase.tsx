import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {DirectorCamera, CodeStudio, VectorTrace, createDirectorTimeline, useDirectorTimeline, easing} from "@/engine";
import {tokens} from "@/design-system/theme/tokens";

const timeline = createDirectorTimeline()
  .add("hook", 90)
  .add("zoomCode", 150)
  .add("dataFlow", 180);

const code = [
  "type LeadEvent = {",
  "  email: string;",
  "  source: 'webhook';",
  "};",
  "",
  "export async function qualify(event: LeadEvent) {",
  "  const lead = await ai.classify(event);",
  "  return crm.leads.create(lead);",
  "}",
].join("\n");

export const EngineShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const {frame: directorFrame, get} = useDirectorTimeline(timeline);
  const zoomPhase = get("zoomCode")?.progress ?? 0;
  const dataPhase = get("dataFlow")?.progress ?? 0;
  const {width, height} = {width: 1920, height: 1080};
  const portrait = false;

  return (
    <AbsoluteFill style={{background: tokens.color.background, overflow: "hidden", color: "#FAFAFA"}}>
      <DirectorCamera
        keyframes={[
          {atFrame: 0, x: 0, y: 0, zoom: 1, tiltX: 0, tiltY: 0},
          {atFrame: 90, x: 80, y: 30, zoom: 1.12, tiltX: 2, tiltY: -2},
          {atFrame: 240, x: 300, y: 110, zoom: 1.52, tiltX: 8, tiltY: -5},
          {atFrame: 420, x: 140, y: 20, zoom: 1.08, tiltX: 0, tiltY: 0},
        ]}
        easing={easing.smoothCamera}
      >
        <div style={{position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)", backgroundSize: "48px 48px"}}/>
        <div style={{position: "absolute", top: 100, left: 110, fontFamily: "JetBrains Mono", color: tokens.color.brand, letterSpacing: 4, fontSize: 18}}>
          HAKIMDEV ENGINE / FRAME {String(directorFrame).padStart(3, "0")}
        </div>
        <div style={{position: "absolute", top: 160, left: 110, fontSize: 68, fontWeight: 900, letterSpacing: -3}}>
          One timeline. Four primitives.
        </div>
        <div style={{position: "absolute", top: 285, left: 110, width: 900}}>
          <CodeStudio
            code={code}
            mode="typewriter"
            startFrame={90}
            typingDurationInFrames={120}
            highlightLines={[6, 7, 8]}
            fontSize={24}
          />
        </div>
        <div style={{position: "absolute", top: 360, right: 170, width: 330, height: 210, border: "1px solid rgba(6,182,212,.55)", borderRadius: 22, background: "rgba(24,24,27,.92)", boxShadow: "0 0 55px rgba(6,182,212,.15)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14}}>
          <div style={{fontFamily: "JetBrains Mono", color: tokens.color.brand, fontSize: 14}}>DESTINATION / API</div>
          <div style={{fontSize: 32, fontWeight: 800}}>CRM Service</div>
          <div style={{fontSize: 17, color: tokens.color.muted}}>lead.created → 201</div>
        </div>
        <div style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <VectorTrace
            width={1920}
            height={1080}
            path="M 920 610 C 1120 610, 1170 460, 1400 460"
            pathLength={570}
            startFrame={240}
            durationInFrames={150}
            color={tokens.color.web}
            pulseColor="#FFFFFF"
            strokeWidth={5}
            pulseLength={34}
            loopPulse={false}
          />
        </div>
        <div style={{position: "absolute", bottom: 80, left: 110, fontFamily: "JetBrains Mono", fontSize: 17, color: tokens.color.muted}}>
          {get("hook")?.active ? "01 / SEQUENCE" : zoomPhase > 0 && dataPhase === 0 ? "02 / CAMERA + CODE" : "03 / VECTOR DATA FLOW"}
        </div>
      </DirectorCamera>
    </AbsoluteFill>
  );
};

export default EngineShowcase;
