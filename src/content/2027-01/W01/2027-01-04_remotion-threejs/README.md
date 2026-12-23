# J08 — Remotion long-form composition

Composition ID: \`2027-01-04-remotion-threejs-16x9\`  
Format: 1920×1080 · 60 FPS · 395-second storyboard fallback  
Narration asset: \`public/content/2027-01/W01/2027-01-04_remotion-threejs/voiceover.mp3\`

The composition contains nine scenes, a Remotion voice-over track, source-code visuals, deterministic frame-based motion, a DirectorCamera walkthrough, CodeStudio and VectorTrace examples, and an actual React Three Fiber / Three.js scene.

Add the human-recorded narration before the final master render. Without it, the composition uses the 6m35s visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2027-01-04-remotion-threejs-16x9 out/j08-draft.mp4 --codec=h264 --crf=20
\`\`\`

The rendered code and repository diagrams should be checked against the exact commit used for final capture. Do not imply that all video editing has been replaced by this pipeline.
