# J02 — Remotion Satellite Short

Composition ID: \`2026-12-29-min-silence-duration-9x16\`  
Related Video: J01 — \`2026-12-28-cutscript-16x9\`  
Narration asset: \`public/content/2026-12/W53/2026-12-29_min-silence-duration/voiceover.mp3\`

Add the human-recorded narration file before rendering the final audio version. Without it, Remotion uses the 32-second visual fallback and renders silently.

Run:

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2026-12-29-min-silence-duration-9x16 out/j02-draft.mp4 --codec=h264 --crf=20
\`\`\`

All waveforms and slider graphics are explanatory illustrations, not captured product UI.
