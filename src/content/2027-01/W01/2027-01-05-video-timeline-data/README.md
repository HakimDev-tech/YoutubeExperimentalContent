# J09 — Remotion Satellite Short

Composition ID: 2027-01-05-video-timeline-data-9x16  
Related Video: J08 — 2027-01-04-remotion-threejs-16x9  
Narration asset: public/content/2027-01/W01/2027-01-05_video-timeline-data/voiceover.mp3

Add the human-recorded narration before the final render. Without it, the composition uses a 36-second visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2027-01-05-video-timeline-data-9x16 out/j09-draft.mp4 --codec=h264 --crf=20
\`\`\`
