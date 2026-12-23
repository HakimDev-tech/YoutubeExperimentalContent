import React from "react";
export const SceneTitle: React.FC<{eyebrow:string;title:string;subtitle:string}> = ({eyebrow,title,subtitle}) => (
  <div style={{position:"absolute",left:112,top:88,maxWidth:1450}}>
    <div style={{fontFamily:"monospace",fontSize:22,letterSpacing:4,color:"#8B5CF6",marginBottom:22}}>{eyebrow}</div>
    <div style={{fontSize:76,lineHeight:1.04,fontWeight:800,letterSpacing:-3,color:"#FAFAFA"}}>{title}</div>
    <div style={{fontSize:29,lineHeight:1.4,color:"#A1A1AA",marginTop:24}}>{subtitle}</div>
  </div>
);
export const GridBackground: React.FC = () => <div style={{position:"absolute",inset:0,opacity:.16,backgroundImage:"linear-gradient(rgba(255,255,255,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.10) 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>;
export const ArchitectureNode: React.FC<{x:number;y:number;width?:number;label:string;detail:string;accent?:string}> = ({x,y,width=250,label,detail,accent="#8B5CF6"}) => (
  <div style={{position:"absolute",left:x,top:y,width,padding:"22px 24px",border:`1px solid ${accent}88`,borderRadius:16,background:"#18181B",boxShadow:"0 18px 50px rgba(0,0,0,.3)"}}>
    <div style={{fontSize:23,fontWeight:750,color:"#FAFAFA"}}>{label}</div><div style={{fontSize:17,color:"#A1A1AA",marginTop:9,lineHeight:1.35}}>{detail}</div>
  </div>
);