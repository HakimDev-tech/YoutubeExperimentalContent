import React from "react";
import { theme } from "../../theme/theme";

export const GlassCard: React.FC<React.PropsWithChildren<{ style?: React.CSSProperties }>> = ({ children, style }) => (
  <div style={{
    background: "linear-gradient(145deg, rgba(39,39,42,0.82), rgba(24,24,27,0.72))",
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 20,
    boxShadow: "0 24px 80px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.045)",
    ...style
  }}>{children}</div>
);
