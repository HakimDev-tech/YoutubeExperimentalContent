# J04 — Remotion Satellite Short

Composition ID: \`2026-12-31-review-proposed-cuts-9x16\`  
Related Video: J01 — \`2026-12-28-cutscript-16x9\`  
Narration asset: \`public/content/2026-12/W53/2026-12-31_review-proposed-cuts/voiceover.mp3\`

Add the human-recorded narration file before rendering the final audio version. Without it, Remotion uses the 35-second fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2026-12-31-review-proposed-cuts-9x16 out/j04-draft.mp4 --codec=h264 --crf=20
\`\`\`

All timeline and review graphics are explanatory illustrations. Replace them with genuine product captures during final edit where specified.
