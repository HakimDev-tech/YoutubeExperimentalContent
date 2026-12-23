# J07 — Remotion Native Short

Composition ID: \`2027-01-03-validate-before-code-9x16\`  
Narration asset: \`public/content/2027-01/W53/2027-01-03_validate-before-code/voiceover.mp3\`

Add the human-recorded narration before the final render. Without it, the composition uses a 38-second visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2027-01-03-validate-before-code-9x16 out/j07-draft.mp4 --codec=h264 --crf=20
\`\`\`
