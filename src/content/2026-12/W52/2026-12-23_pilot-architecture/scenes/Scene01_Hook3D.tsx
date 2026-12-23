import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {TechCanvas} from "../../../../../design-system/three-d/TechCanvas";
import {GlowingGrid} from "../../../../../design-system/three-d/GlowingGrid";
import {DataParticles} from "../../../../../design-system/three-d/DataParticles";
import {PostFX} from "../../../../../design-system/three-d/PostFX";
import {SpatialGrid} from "../../../../../design-system/primitives/SpatialGrid";
import {tokens} from "../../../../../design-system/theme/tokens";

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const entrance = spring({frame: frame - 10, fps, config: {damping: 20, stiffness: 110}});
  return (
    <AbsoluteFill style={{background: tokens.color.background, overflow: "hidden"}}>
      <TechCanvas width={width} height={height}>
        <GlowingGrid />
        <DataParticles count={70} />
        <PostFX />
      </TechCanvas>
      <SpatialGrid />
      <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: entrance, transform: `translateY(${interpolate(entrance, [0, 1], [35, 0])}px)`, padding: width > height ? 80 : 54}}>
        <div style={{fontFamily: "JetBrains Mono", color: tokens.color.brand, fontSize: width > height ? 18 : 22, letterSpacing: 5}}>HAKIMDEV STUDIO · EPISODE 01</div>
        <div style={{fontSize: height > width ? 72 : 100, fontWeight: 900, letterSpacing: -5, color: "#FAFAFA", marginTop: 26}}>Engineering<br/><span style={{color: tokens.color.web}}>what's next.</span></div>
        <div style={{fontSize: 26, color: "#A1A1AA", marginTop: 22}}>Software · AI · Automation · Products</div>
      </div>
    </AbsoluteFill>
  );
};
export default Scene;
