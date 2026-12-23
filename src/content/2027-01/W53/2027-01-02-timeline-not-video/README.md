# J06 — Remotion Satellite Short

Composition ID: \`2027-01-02-timeline-not-video-9x16\`  
Related Video: J01 — \`2026-12-28-cutscript-16x9\`  
Narration asset: \`public/content/2027-01/W53/2027-01-02_timeline-not-video/voiceover.mp3\`

Add the human-recorded narration before the final render. Without it, the composition uses a 38-second visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2027-01-02-timeline-not-video-9x16 out/j06-draft.mp4 --codec=h264 --crf=20
\`\`\`

Export-format and handoff diagrams are explanatory illustrations. Capture the real export UI and a verified NLE import before publication.
