import React, {type CSSProperties, type ReactNode} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {easing as defaultEasing, type Easing} from "../timeline/useDirectorTimeline";

export interface CameraKeyframe {
  readonly atFrame: number;
  readonly x?: number;
  readonly y?: number;
  readonly zoom?: number;
  readonly tiltX?: number;
  readonly tiltY?: number;
  readonly rotateZ?: number;
  readonly perspective?: number;
}
interface DirectorCameraProps {
  readonly keyframes: readonly CameraKeyframe[];
  readonly children: ReactNode;
  readonly easing?: Easing;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly perspective?: number;
}

const sample = (frames: readonly CameraKeyframe[], frame: number, key: keyof CameraKeyframe, fallback: number, ease: Easing) => {
  if (frames.length === 0) return fallback;
  if (frame <= frames[0].atFrame) return frames[0][key] as number ?? fallback;
  const last = frames[frames.length - 1];
  if (frame >= last.atFrame) return last[key] as number ?? fallback;
  const index = frames.findIndex((item, i) => i < frames.length - 1 && frame >= item.atFrame && frame <= frames[i + 1].atFrame);
  const from = frames[index];
  const to = frames[index + 1];
  const start = from[key] as number ?? fallback;
  const end = to[key] as number ?? start;
  const progress = (frame - from.atFrame) / Math.max(1, to.atFrame - from.atFrame);
  return interpolate(ease(progress), [0, 1], [start, end]);
};

export const DirectorCamera: React.FC<DirectorCameraProps> = ({
  keyframes, children, easing: ease = defaultEasing.smoothCamera, className, style, perspective = 1200,
}) => {
  const frame = useCurrentFrame();
  const x = sample(keyframes, frame, "x", 0, ease);
  const y = sample(keyframes, frame, "y", 0, ease);
  const zoom = sample(keyframes, frame, "zoom", 1, ease);
  const tiltX = sample(keyframes, frame, "tiltX", 0, ease);
  const tiltY = sample(keyframes, frame, "tiltY", 0, ease);
  const rotateZ = sample(keyframes, frame, "rotateZ", 0, ease);
  const depth = sample(keyframes, frame, "perspective", perspective, ease);

  return (
    <div className={className} style={{position: "absolute", inset: 0, overflow: "hidden", perspective: depth, ...style}}>
      <div style={{
        position: "absolute", inset: 0, transformOrigin: "50% 50%",
        transform: `translate3d(${-x}px, ${-y}px, 0) scale(${zoom}) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${rotateZ}deg)`,
        transformStyle: "preserve-3d", willChange: "transform",
      }}>
        {children}
      </div>
    </div>
  );
};
