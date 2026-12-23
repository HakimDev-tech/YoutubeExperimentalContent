# J01 — Remotion composition

Composition ID: \`2026-12-28_cutscript-16x9\`  
Source: \`src/content/2026-12/W52/2026-12-28_cutscript\`  
Public assets: \`public/content/2026-12/W52/2026-12-28_cutscript\`

## Audio

Place the approved, human-recorded narration at:

\`public/content/2026-12/W52/2026-12-28_cutscript/voiceover.mp3\`

The episode metadata reads the narration duration and scales the scene timeline to match. Without the narration file, the composition uses its 380-second storyboard fallback and renders silently. No synthetic voice or unlicensed music is bundled.

## Render

\`\`\`bash
npm run typecheck
npm run lint
npm run build
npx remotion render src/index.ts 2026-12-28-cutscript-16x9 out/j01-draft.mp4 --codec=h264 --crf=20
\`\`\`

## Capture assets still required

The current composition uses clearly labelled illustrative diagrams and an exact source-code excerpt. For a publication-ready cut, record real product footage for import, waveform review, Auto-Skip, segment audition/exclusion and export. Do not replace those with fabricated UI mockups.
