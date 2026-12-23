import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

export const C = {
  bg: "#080B12",
  panel: "#111827",
  panel2: "#151F2E",
  line: "#273449",
  text: "#F4F7FB",
  muted: "#9AA9BC",
  cyan: "#43D9E6",
  green: "#5EE0A0",
  amber: "#F6C66A",
  red: "#FF7885",
  violet: "#A99BFF",
};

export const Kicker: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.cyan}) => (
  <div style={{fontFamily: "monospace", fontSize: 17, fontWeight: 700, letterSpacing: 4, color, textTransform: "uppercase"}}>{children}</div>
);

export const Heading: React.FC<{children: React.ReactNode; size?: number; width?: number}> = ({children, size = 62, width = 1450}) => (
  <div style={{fontSize: size, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2.8, maxWidth: width, color: C.text}}>{children}</div>
);

export const Panel: React.FC<{children: React.ReactNode; style?: React.CSSProperties; accent?: string}> = ({children, style, accent = C.line}) => (
  <div style={{background: "linear-gradient(145deg, " + C.panel2 + ", " + C.panel + ")", border: "1px solid " + accent, borderRadius: 18, boxShadow: "0 24px 70px rgba(0,0,0,.28)", ...style}}>{children}</div>
);

export const Tag: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.cyan}) => (
  <span style={{display: "inline-flex", alignItems: "center", border: "1px solid " + color + "66", borderRadius: 999, padding: "8px 13px", color, fontFamily: "monospace", fontSize: 14, letterSpacing: 1}}>{children}</span>
);

export const Waveform: React.FC<{bars?: number; width?: number; height?: number; color?: string; gap?: number}> = ({bars = 76, width = 1440, height = 190, color = C.cyan, gap = 5}) => {
  const frame = useCurrentFrame();
  const barWidth = (width - (bars - 1) * gap) / bars;
  return (
    <svg width={width} height={height} viewBox={"0 0 " + width + " " + height} role="img" aria-label="Illustrative audio waveform">
      <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="#40516A" strokeWidth="1" />
      {Array.from({length: bars}, (_, i) => {
        const envelope = 0.2 + 0.8 * Math.abs(Math.sin(i * 0.31) * Math.cos(i * 0.073));
        const quiet = (i > 22 && i < 34) || (i > 55 && i < 62);
        const pulse = 0.92 + 0.08 * Math.sin(frame * 0.045 + i * 0.2);
        const h = Math.max(4, height * 0.43 * envelope * (quiet ? 0.09 : pulse));
        return <rect key={i} x={i * (barWidth + gap)} y={(height - h) / 2} width={barWidth} height={h} rx={barWidth / 2} fill={quiet ? C.red : color} opacity={quiet ? 0.58 : 0.88} />;
      })}
    </svg>
  );
};

export const Reveal: React.FC<{at?: number; children: React.ReactNode; distance?: number}> = ({at = 0, children, distance = 24}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <div style={{opacity: p, transform: "translateY(" + ((1 - p) * distance) + "px)"}}>{children}</div>;
};

export const Footer: React.FC<{label: string}> = ({label}) => (
  <div style={{position: "absolute", left: 112, right: 112, bottom: 48, display: "flex", justifyContent: "space-between", color: "#64748B", fontFamily: "monospace", fontSize: 13, letterSpacing: 2}}>
    <span>HK LABS / CUTSCRIPT</span><span>{label}</span>
  </div>
);
