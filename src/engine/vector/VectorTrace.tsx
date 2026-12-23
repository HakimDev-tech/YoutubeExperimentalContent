import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

interface VectorTraceProps {
  readonly path: string;
  readonly pathLength: number;
  readonly width?: number;
  readonly height?: number;
  readonly startFrame?: number;
  readonly durationInFrames?: number;
  readonly color?: string;
  readonly pulseColor?: string;
  readonly strokeWidth?: number;
  readonly pulseLength?: number;
  readonly viewBox?: string;
  readonly loopPulse?: boolean;
  readonly style?: React.CSSProperties;
}

export const VectorTrace: React.FC<VectorTraceProps> = ({
  path, pathLength, width = 600, height = 240, startFrame = 0, durationInFrames = 60,
  color = "#06B6D4", pulseColor = "#FFFFFF", strokeWidth = 4, pulseLength = 28,
  viewBox = `0 0 ${width} ${height}`, loopPulse = true, style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + Math.max(1, durationInFrames)], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const dashOffset = pathLength * (1 - progress);
  const pulseProgress = loopPulse
    ? ((Math.max(0, frame - startFrame) % Math.max(1, durationInFrames)) / Math.max(1, durationInFrames))
    : progress;
  const pulseOffset = pathLength * (1 - pulseProgress);

  return (
    <svg width={width} height={height} viewBox={viewBox} style={{overflow: "visible", ...style}} aria-hidden="true">
      <defs>
        <filter id="vector-trace-glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d={path} pathLength={pathLength} fill="none" stroke={color} strokeOpacity={0.2} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
      <path d={path} pathLength={pathLength} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={pathLength} strokeDashoffset={dashOffset}/>
      {progress > 0 ? <path d={path} pathLength={pathLength} fill="none" stroke={pulseColor} strokeWidth={strokeWidth * 1.8} strokeLinecap="round"
        strokeDasharray={`${pulseLength} ${Math.max(0, pathLength - pulseLength)}`} strokeDashoffset={pulseOffset}
        filter="url(#vector-trace-glow)" opacity={0.95}/> : null}
    </svg>
  );
};
