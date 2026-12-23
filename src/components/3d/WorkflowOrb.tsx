import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const Orb: React.FC<{ color: string; position: [number, number, number]; phase: number }> = ({ color, position, phase }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame + phase) / 13) * 0.055;
  return (
    <group position={position} rotation={[frame * 0.002, frame * 0.004, 0]}>
      <mesh scale={pulse}>
        <icosahedronGeometry args={[0.82, 2]} />
        <meshStandardMaterial color={color} roughness={0.24} metalness={0.62} emissive={color} emissiveIntensity={0.38} />
      </mesh>
      <mesh scale={1.13}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
};

export const WorkflowOrb: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const isPortrait = height > width;
  const cameraX = interpolate(frame, [0, 720], [-0.22, 0.22], { extrapolateRight: "clamp" });
  const positions: [number, number, number][] = isPortrait
    ? [[0, 2.25, 0], [0, 0, -0.2], [0, -2.25, 0]]
    : [[-3.1, 0.2, 0], [0, 0, -0.2], [3.1, 0.2, 0]];

  return (
    <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 8.5], fov: 42 }} style={{ position: "absolute", inset: 0 }}>
      <ambientLight intensity={0.72} />
      <pointLight position={[3, 4, 5]} intensity={34} color="#8B5CF6" />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#FF6D5A" />
      <group position={[cameraX, 0, 0]}>
        <Orb color="#FF6D5A" position={positions[0]} phase={0} />
        <Orb color="#8B5CF6" position={positions[1]} phase={24} />
        <Orb color="#06B6D4" position={positions[2]} phase={48} />
      </group>
    </ThreeCanvas>
  );
};
