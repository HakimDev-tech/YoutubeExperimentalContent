import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {Canvas, useFrame} from "@react-three/fiber";
import type * as THREE from "three";
import {DirectorCamera, easing} from "@/engine";
import {C, Footer, Heading, Kicker, Panel, Tag} from "../../../../2026-12/W53/2026-12-28_cutscript/scenes/SceneKit";

const SpatialObject: React.FC = () => {
  const ref = React.useRef<THREE.Mesh>(null);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFrame(() => {
    if (ref.current) {
      const seconds = frame / fps;
      ref.current.rotation.x = seconds * 0.18;
      ref.current.rotation.y = seconds * 0.32;
    }
  });
  return <mesh ref={ref}><icosahedronGeometry args={[1.25, 1]}/><meshStandardMaterial color="#43D9E6" wireframe emissive="#43D9E6" emissiveIntensity={0.45}/></mesh>;
};

const Scene06_ThreeJs: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 3000], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text}}>
      <DirectorCamera easing={easing.smoothCamera} keyframes={[{atFrame: 0, zoom: 1.02}, {atFrame: 1200, x: 65, zoom: 1.15}, {atFrame: 2200, x: -65, zoom: 1.12}, {atFrame: 3299, zoom: 1.02}]}>
        <div style={{position: "absolute", left: 110, top: 100}}><Kicker>05 / WHERE THREE.JS HELPS</Kicker></div>
        <div style={{position: "absolute", left: 110, top: 165}}><Heading size={58}>Use 3D when spatial relationships matter.</Heading></div>
        <Panel accent={C.cyan} style={{position: "absolute", left: 110, top: 350, width: 780, height: 500, padding: 24}}>
          <Tag color={C.cyan}>THREE.JS VIA REACT THREE FIBER</Tag>
          <div style={{position: "absolute", left: 20, right: 20, top: 80, bottom: 15}}>
            <Canvas camera={{position: [0,0,4.5], fov: 42}}>
              <ambientLight intensity={1.2}/><pointLight position={[3,3,4]} intensity={2.5}/>
              <SpatialObject/>
            </Canvas>
          </div>
        </Panel>
        <Panel accent={C.green} style={{position: "absolute", right: 110, top: 430, width: 650, padding: 28, opacity: p}}>
          <Tag color={C.green}>WHEN 3D EARNS ITS COST</Tag>
          <div style={{fontSize: 26, fontWeight: 850, marginTop: 24}}>Depth, layers, objects and multiple viewpoints.</div>
          <div style={{fontSize: 21, color: C.muted, marginTop: 18}}>A flat diagram is still better when it communicates the same idea more clearly.</div>
        </Panel>
        <div style={{position: "absolute", left: 110, bottom: 155, fontSize: 23, color: C.amber}}>3D adds asset work, rendering complexity and more failure modes.</div>
        <Footer label="J08 / 3D IS AN OPTION, NOT A DEFAULT"/>
      </DirectorCamera>
    </AbsoluteFill>
  );
};
export default Scene06_ThreeJs;
