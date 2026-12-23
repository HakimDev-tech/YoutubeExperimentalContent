import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WorkflowOrb } from "../../components/3d/WorkflowOrb";
import { GridBackground } from "../../components/core/GridBackground";
import { WorkflowNode, WorkflowNodeData } from "../../components/workflow/WorkflowNode";
import { theme } from "../../theme/theme";

const steps: WorkflowNodeData[] = [
  { label: "WEBHOOK", detail: "event.received", color: theme.colors.automation, icon: "webhook" },
  { label: "AI AGENT", detail: "context + reasoning", color: theme.colors.ai, icon: "brain" },
  { label: "ACTION", detail: "result.delivered", color: theme.colors.web, icon: "send" }
];

export const ShortWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame: frame - 8, fps, config: { damping: 22, stiffness: 100 } });
  const active = Math.min(2, Math.floor(Math.max(0, frame - 55) / 420));
  const headline = frame < 900 ? "FROM EVENT" : frame < 2100 ? "TO INTELLIGENCE" : "TO ACTION";
  const caption = frame < 900 ? "A webhook starts the workflow." : frame < 2100 ? "An agent interprets the context." : "An automated action closes the loop.";
  const outro = interpolate(frame, [3450, 3600], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: theme.colors.background, color: theme.colors.text, overflow: "hidden", opacity: outro }}>
      <WorkflowOrb />
      <GridBackground opacity={0.42} />
      <div style={{ position: "absolute", top: 88, left: 64, right: 64, display: "flex", justifyContent: "space-between", fontFamily: theme.typography.mono, fontSize: 17, color: "#A1A1AA", letterSpacing: 2 }}>
        <span>H / EXPERIMENTAL</span><span style={{ color: theme.colors.ai }}>AI SYSTEMS · 001</span>
      </div>
      <div style={{ position: "absolute", top: 235, left: 60, right: 60, textAlign: "center", opacity: intro }}>
        <div style={{ color: theme.colors.web, fontFamily: theme.typography.mono, fontSize: 17, letterSpacing: 4, marginBottom: 22 }}>AUTOMATION, REIMAGINED</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3 }}>{headline}</div>
        <div style={{ fontSize: 25, color: "#A1A1AA", marginTop: 24 }}>{caption}</div>
      </div>
      <div style={{ position: "absolute", top: 790, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        {steps.map((node, index) => (
          <React.Fragment key={node.label}>
            <div style={{ transform: `translateY(${interpolate(intro, [0, 1], [30, 0])}px)`, opacity: intro }}>
              <WorkflowNode node={node} active={active === index && frame > 55} />
            </div>
            {index < steps.length - 1 && <div style={{ height: 32, width: 2, background: `linear-gradient(180deg, ${node.color}, ${steps[index + 1].color})`, boxShadow: "0 0 12px rgba(139,92,246,0.5)" }} />}
          </React.Fragment>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 88, left: 64, right: 64, display: "flex", justifyContent: "space-between", fontFamily: theme.typography.mono, fontSize: 14, color: "#71717A" }}>
        <span>BUILD / AUTOMATE / THINK</span><span>60 SEC EXPERIMENT</span>
      </div>
    </AbsoluteFill>
  );
};
