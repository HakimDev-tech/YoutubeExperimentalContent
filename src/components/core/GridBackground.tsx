import React from "react";
import { theme } from "../../theme/theme";

export const GridBackground: React.FC<{ opacity?: number }> = ({ opacity = 0.42 }) => (
  <div style={{
    position: "absolute", inset: 0, pointerEvents: "none", opacity,
    backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
    backgroundSize: "72px 72px",
    maskImage: "radial-gradient(ellipse at center, black 15%, transparent 78%)"
  }}>
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 45%, transparent 0%, ${theme.colors.background} 78%)` }} />
  </div>
);
