# J10 — Remotion Native Short

Composition ID: 2027-01-06-deterministic-rendering-9x16  
Narration asset: public/content/2027-01/W01/2027-01-06_deterministic-rendering/voiceover.mp3

Add the human-recorded narration before the final render. Without it, the composition uses a 38-second visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2027-01-06-deterministic-rendering-9x16 out/j10-draft.mp4 --codec=h264 --crf=20
\`\`\`
