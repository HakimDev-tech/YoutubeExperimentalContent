import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {SpatialGrid} from "../../../../../design-system/primitives/SpatialGrid";
import {N8nWorkflowNode} from "../../../../../design-system/tech-blocks/N8nWorkflowNode";
import {TerminalWindow} from "../../../../../design-system/tech-blocks/TerminalWindow";
import {DataFlowLink} from "../../../../../design-system/tech-blocks/DataFlowLink";
import {tokens} from "../../../../../design-system/theme/tokens";

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const stageDuration = Math.max(1, Math.floor(durationInFrames * 0.2));
  const stage = Math.min(2, Math.floor(frame / stageDuration));
  const terminalStart = Math.floor(durationInFrames / 6);
  const portrait = height > width;
  const nodes = [
    {kind: "webhook" as const, title: "Webhook", detail: "event.received"},
    {kind: "agent" as const, title: "AI Agent", detail: "context + reasoning"},
    {kind: "action" as const, title: "API Action", detail: "result.delivered"},
  ];
  const flow: React.CSSProperties = portrait
    ? {position: "absolute", top: 350, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14}
    : {position: "absolute", top: 310, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22};
  return (
    <AbsoluteFill style={{background: tokens.color.background, color: "#FAFAFA", overflow: "hidden"}}>
      <SpatialGrid/>
      <div style={{position: "absolute", top: 100, left: 40, right: 40, textAlign: "center"}}>
        <div style={{fontFamily: "JetBrains Mono", color: tokens.color.n8n, letterSpacing: 4, fontSize: 16}}>HAKIMDEV STUDIO / SYSTEMS IN PRACTICE</div>
        <div style={{fontSize: portrait ? 48 : 64, fontWeight: 800, marginTop: 18}}>From event to action</div>
      </div>
      <div style={flow}>
        {nodes.map((node, index) => (
          <React.Fragment key={node.title}>
            <N8nWorkflowNode {...node} active={stage === index}/>
            {index < 2 && <DataFlowLink vertical={portrait} active={stage >= index} color={index === 0 ? tokens.color.ai : tokens.color.web}/>}
          </React.Fragment>
        ))}
      </div>
      <div style={{position: "absolute", top: portrait ? 1250 : 590, left: portrait ? 35 : "50%", transform: portrait ? "none" : "translateX(-50%)", width: portrait ? width - 70 : 570, opacity: interpolate(frame, [terminalStart, terminalStart + 30], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>
        <TerminalWindow startFrame={terminalStart} lines={["webhook received: lead.created", "agent context loaded (3 records)", "classification: qualified", "POST /crm/leads → 201 Created"]}/>
      </div>
    </AbsoluteFill>
  );
};
export default Scene;
