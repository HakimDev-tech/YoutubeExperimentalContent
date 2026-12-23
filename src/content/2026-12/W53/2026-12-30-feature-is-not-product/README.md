# J03 — Remotion Native Short

Composition ID: \`2026-12-30-feature-is-not-product-9x16\`  
Narration asset: \`public/content/2026-12/W53/2026-12-30_feature-is-not-product/voiceover.mp3\`

This is a standalone Native/Discovery Short. It does not require a Related Video.

Add the human-recorded narration before the final render. Without it, the composition uses a 32-second visual fallback and renders silently.

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2026-12-30-feature-is-not-product-9x16 out/j03-draft.mp4 --codec=h264 --crf=20
\`\`\`
