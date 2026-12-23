import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WorkflowOrb } from "../../components/3d/WorkflowOrb";
import { GridBackground } from "../../components/core/GridBackground";
import { WorkflowNode, WorkflowNodeData } from "../../components/workflow/WorkflowNode";
import { theme } from "../../theme/theme";

const nodes: WorkflowNodeData[] = [
  { label: "TRIGGER", detail: "webhook.event", color: theme.colors.automation, icon: "webhook" },
  { label: "AI AGENT", detail: "reasoning.core", color: theme.colors.ai, icon: "brain" },
  { label: "OUTPUT", detail: "action.complete", color: theme.colors.web, icon: "send" }
];

export const ChannelIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: frame - 18, fps, config: { damping: 22, stiffness: 115, mass: 0.8 } });
  const subtitleIn = spring({ frame: frame - 38, fps, config: { damping: 24, stiffness: 100 } });
  const nodesIn = spring({ frame: frame - 68, fps, config: { damping: 20, stiffness: 85 } });
  const titleY = interpolate(titleIn, [0, 1], [46, 0]);
  const subtitleY = interpolate(subtitleIn, [0, 1], [18, 0]);
  const activeIndex = Math.min(2, Math.floor(Math.max(0, frame - 110) / 105));
  const fadeOut = interpolate(frame, [690, 720], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background, color: theme.colors.text, overflow: "hidden", opacity: fadeOut }}>
      <WorkflowOrb />
      <GridBackground opacity={0.5} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(139,92,246,0.12), transparent 48%)" }} />
      <div style={{ position: "absolute", top: 72, left: 96, right: 96, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: theme.typography.mono, fontSize: 15, letterSpacing: 2.5, color: "#A1A1AA" }}>H / EXPERIMENTAL CONTENT</div>
        <div style={{ fontFamily: theme.typography.mono, fontSize: 13, color: theme.colors.ai, letterSpacing: 2 }}>SYSTEM ONLINE <span style={{ color: theme.colors.product }}>●</span></div>
      </div>

      <div style={{ position: "absolute", top: 245, width: "100%", textAlign: "center", transform: `translateY(${titleY}px)`, opacity: titleIn }}>
        <div style={{ fontFamily: theme.typography.mono, fontSize: 15, letterSpacing: 5, color: theme.colors.web, marginBottom: 24 }}>BUILD / AUTOMATE / THINK</div>
        <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -5, fontWeight: 800 }}>Ideas into <span style={{ color: theme.colors.web }}>systems.</span></div>
      </div>

      <div style={{ position: "absolute", top: 385, width: "100%", textAlign: "center", opacity: subtitleIn, transform: `translateY(${subtitleY}px)` }}>
        <div style={{ fontSize: 24, color: "#A1A1AA", letterSpacing: 0.2 }}>Engineering, automation & product thinking.</div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "flex", justifyContent: "center", alignItems: "center", gap: 42, opacity: nodesIn, transform: `translateY(${interpolate(nodesIn, [0, 1], [35, 0])}px)` }}>
        {nodes.map((node, index) => (
          <React.Fragment key={node.label}>
            <WorkflowNode node={node} active={activeIndex === index && frame > 110} />
            {index < nodes.length - 1 && <div style={{ width: 66, height: 1, background: `linear-gradient(90deg, ${node.color}, ${nodes[index + 1].color})`, boxShadow: "0 0 14px rgba(139,92,246,0.45)" }} />}
          </React.Fragment>
        ))}
      </div>

      <div style={{ position: "absolute", bottom: 72, left: 96, right: 96, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: theme.typography.mono, fontSize: 13, color: "#71717A" }}>
        <span>TECHNICAL STORYTELLING / VOL. 001</span>
        <span>DESIGNED WITH CODE · 60 FPS</span>
      </div>
    </AbsoluteFill>
  );
};
