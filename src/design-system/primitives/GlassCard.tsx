import React from "react";
import {clsx} from "clsx";
import {twMerge} from "tailwind-merge";

export const GlassCard: React.FC<React.PropsWithChildren<{className?: string; style?: React.CSSProperties}>> = ({children, className, style}) => (
  <div className={twMerge(clsx("rounded-2xl border border-white/10 bg-zinc-900/75 shadow-2xl backdrop-blur-xl", className))} style={style}>
    {children}
  </div>
);
