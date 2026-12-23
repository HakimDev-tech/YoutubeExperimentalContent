import React from "react";
import {AbsoluteFill} from "remotion";
import {CheckCircle2, GitBranch, PlayCircle} from "lucide-react";
import {AnimatedText} from "../../../../../design-system/primitives/AnimatedText";
import {tokens} from "../../../../../design-system/theme/tokens";

const Scene: React.FC = () => (
  <AbsoluteFill style={{background: tokens.color.background, color: "#FAFAFA", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 48}}>
    <div>
      <AnimatedText delay={4}><CheckCircle2 size={58} color={tokens.color.product}/></AnimatedText>
      <AnimatedText delay={14}><div style={{fontSize: 72, fontWeight: 900, letterSpacing: -3, marginTop: 26}}>Build. Automate. Think.</div></AnimatedText>
      <AnimatedText delay={28}><div style={{fontSize: 26, color: "#A1A1AA", marginTop: 22}}>Engineering ideas into real systems.</div></AnimatedText>
      <AnimatedText delay={42}><div style={{display: "flex", justifyContent: "center", gap: 32, marginTop: 42, color: "#A1A1AA", fontFamily: "JetBrains Mono", fontSize: 17}}><span><GitBranch size={18}/> GitHub</span><span><PlayCircle size={18}/> YouTube</span></div></AnimatedText>
      <AnimatedText delay={56}><div style={{fontSize: 17, color: tokens.color.brand, fontFamily: "JetBrains Mono", marginTop: 28}}>HAKIMDEV · BUILD WITH INTENT</div></AnimatedText>
    </div>
  </AbsoluteFill>
);
export default Scene;
