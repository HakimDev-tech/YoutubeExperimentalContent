import React from "react";
import {useCurrentFrame} from "remotion";

export const DataFlowLink: React.FC<{
  vertical: boolean;
  active: boolean;
  color: string;
}> = ({vertical, active, color}) => {
  const frame = useCurrentFrame();
  const progress = (frame % 42) / 42;
  const width = vertical ? 2 : 46;
  const height = vertical ? 28 : 2;
  return (
    <div style={{position: "relative", width, height, flexShrink: 0, background: active ? color : "rgba(255,255,255,.12)", boxShadow: active ? `0 0 12px ${color}80` : "none"}}>
      <div style={{
        position: "absolute",
        width: 7,
        height: 7,
        borderRadius: 8,
        background: "#FFFFFF",
        opacity: active ? 1 : 0,
        boxShadow: `0 0 12px 3px ${color}`,
        left: vertical ? -2.5 : progress * (width - 7),
        top: vertical ? progress * (height - 7) : -2.5,
      }}/>
    </div>
  );
};
