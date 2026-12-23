import React from "react";
import Prism, {type Grammar, type Token} from "prismjs";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-javascript";
import {interpolate, useCurrentFrame} from "remotion";

export type CodeStudioMode = "typewriter" | "focus" | "diff";
interface CodeStudioProps {
  readonly code?: string;
  readonly mode?: CodeStudioMode;
  readonly startFrame?: number;
  readonly typingDurationInFrames?: number;
  readonly highlightLines?: readonly number[];
  readonly fromCode?: string;
  readonly toCode?: string;
  readonly transitionStartFrame?: number;
  readonly language?: "typescript" | "javascript";
  readonly fontSize?: number;
  readonly className?: string;
}

const palette: Record<string, string> = {
  keyword: "#bb9af7", string: "#9ece6a", function: "#7aa2f7",
  number: "#ff9e64", operator: "#89ddff", punctuation: "#a9b1d6",
  comment: "#565f89", className: "#2ac3de", plain: "#c0caf5",
};

const TokenLine: React.FC<{code: string; language: "typescript" | "javascript"}> = ({code, language}) => {
  const grammar = (Prism.languages[language] ?? Prism.languages.typescript ?? Prism.languages.javascript) as Grammar;
  const tokens = Prism.tokenize(code, grammar);
  const render = (items: (string | Token)[], keyPrefix: string): React.ReactNode =>
    items.map((token, index) => {
      if (typeof token === "string") return <React.Fragment key={keyPrefix + index}>{token}</React.Fragment>;
      const tokenType = Array.isArray(token.type) ? token.type[0] : token.type;
      const color = palette[tokenType] ?? (tokenType === "operator" ? palette.operator : palette.plain);
      const content = typeof token.content === "string" ? token.content : render(Array.isArray(token.content) ? token.content as (string | Token)[] : [token.content as Token], keyPrefix + index + "-");
      return <span key={keyPrefix + index} style={{color}}>{content}</span>;
    });
  return <>{render(tokens, "t")}</>;
};

const CodeRow: React.FC<{line: string; index: number; focused: boolean; dimmed: boolean; language: "typescript" | "javascript"}> =
  ({line, index, focused, dimmed, language}) => (
    <div style={{
      display: "flex", minHeight: "1.55em", whiteSpace: "pre", opacity: dimmed ? 0.24 : focused ? 1 : 0.78,
      filter: dimmed ? "blur(1px)" : "none", transition: "none",
    }}>
      <span style={{display: "inline-block", width: 34, paddingRight: 14, textAlign: "right", color: "#565f89", userSelect: "none"}}>{index + 1}</span>
      <code><TokenLine code={line || " "} language={language}/></code>
    </div>
  );

export const CodeStudio: React.FC<CodeStudioProps> = ({
  code = "", mode = "focus", startFrame = 0, typingDurationInFrames = 90,
  highlightLines = [], fromCode = "", toCode = code, transitionStartFrame = 0,
  language = "typescript", fontSize = 22, className,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);
  const source = mode === "typewriter" ? code : mode === "diff" ? toCode : code;
  const visibleChars = mode === "typewriter"
    ? Math.floor(interpolate(localFrame, [0, Math.max(1, typingDurationInFrames)], [0, code.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))
    : source.length;
  const visibleCode = source.slice(0, visibleChars);
  const rows = mode === "diff"
    ? toCode.split("\n").map((line, index) => ({line, index, added: !fromCode.split("\n").includes(line)}))
    : visibleCode.split("\n").map((line, index) => ({line, index, added: false}));
  const diffProgress = interpolate(frame, [transitionStartFrame, transitionStartFrame + 24], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const cursorVisible = mode === "typewriter" && visibleChars < code.length && Math.floor(frame / 30) % 2 === 0;

  return (
    <div className={className} style={{
      background: "#1a1b26", border: "1px solid #414868", borderRadius: 14, overflow: "hidden",
      color: "#c0caf5", fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace", fontSize,
      lineHeight: 1.55, boxShadow: "0 22px 70px rgba(0,0,0,.38)",
    }}>
      <div style={{height: 42, display: "flex", alignItems: "center", gap: 8, padding: "0 16px", background: "#24283b", color: "#a9b1d6", fontSize: 13}}>
        <span style={{width: 9, height: 9, borderRadius: 9, background: "#f7768e"}}/>
        <span style={{width: 9, height: 9, borderRadius: 9, background: "#e0af68"}}/>
        <span style={{width: 9, height: 9, borderRadius: 9, background: "#9ece6a"}}/>
        <span style={{marginLeft: 10}}>workflow.ts</span>
        <span style={{marginLeft: "auto", opacity: 0.65}}>TypeScript · Tokyo Night</span>
      </div>
      <div style={{padding: "18px 18px 20px", minHeight: 110}}>
        {rows.map(({line, index, added}) => {
          const highlighted = highlightLines.includes(index + 1);
          const diffOpacity = mode === "diff" && added ? diffProgress : 1;
          return (
            <div key={index} style={{opacity: diffOpacity, maxHeight: mode === "diff" && added ? `${diffProgress * 1.55}em` : undefined, overflow: "hidden", transform: mode === "diff" && added ? `translateY(${(1 - diffProgress) * 8}px)` : "none"}}>
              <CodeRow line={line} index={index} focused={highlighted} dimmed={highlightLines.length > 0 && !highlighted} language={language}/>
            </div>
          );
        })}
        {mode === "diff" && fromCode.split("\n").filter((line) => !toCode.split("\n").includes(line)).map((line, index) => (
          <div key={`removed-${index}`} style={{opacity: 1 - diffProgress, maxHeight: `${(1 - diffProgress) * 1.55}em`, overflow: "hidden", color: "#f7768e", textDecoration: "line-through", paddingLeft: 34, minHeight: "1.55em"}}>- {line}</div>
        ))}
        {cursorVisible ? <span style={{display: "inline-block", marginLeft: 34, width: 2, height: "1.1em", verticalAlign: "middle", background: "#7aa2f7"}}/> : null}
      </div>
    </div>
  );
};
