import React from "react";
import { BrainCircuit, Send, Webhook, type LucideIcon } from "lucide-react";
import { GlassCard } from "../core/GlassCard";

export type WorkflowNodeData = { label: string; detail: string; color: string; icon: "webhook" | "brain" | "send" };
const icons: Record<WorkflowNodeData["icon"], LucideIcon> = {
  webhook: Webhook,
  brain: BrainCircuit,
  send: Send
};

export const WorkflowNode: React.FC<{ node: WorkflowNodeData; active: boolean }> = ({ node, active }) => {
  const Icon = icons[node.icon];
  return (
    <GlassCard style={{
      width: 250, minHeight: 112, padding: "20px 22px",
      borderColor: active ? node.color : "rgba(255,255,255,0.12)",
      boxShadow: active ? `0 0 36px ${node.color}30` : undefined,
      transform: active ? "translateY(-7px)" : "translateY(0)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, display: "grid", placeItems: "center", color: node.color, background: `${node.color}20` }}>
          <Icon size={19} strokeWidth={1.8} />
        </div>
        <div>
          <div style={{ color: "#FAFAFA", fontSize: 17, fontWeight: 700 }}>{node.label}</div>
          <div style={{ color: "#A1A1AA", fontSize: 12, marginTop: 5, fontFamily: "JetBrains Mono, monospace" }}>{node.detail}</div>
        </div>
      </div>
      <div style={{ height: 2, marginTop: 17, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: active ? "100%" : "18%", height: "100%", background: node.color, boxShadow: `0 0 12px ${node.color}` }} />
      </div>
    </GlassCard>
  );
};
