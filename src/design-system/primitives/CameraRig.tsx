import type React from "react";
import {useFrame} from "@react-three/fiber";
import {useCurrentFrame} from "remotion";
import type {PerspectiveCamera} from "three";

export const CameraRig: React.FC<{drift?: number}> = ({drift = 0.15}) => {
  const frame = useCurrentFrame();
  useFrame(({camera}) => {
    const perspectiveCamera = camera as PerspectiveCamera;
    perspectiveCamera.position.x = Math.sin(frame * 0.005) * drift;
    perspectiveCamera.lookAt(0, 0, 0);
  });
  return null;
};
