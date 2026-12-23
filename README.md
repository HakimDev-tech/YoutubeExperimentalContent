# YouTube Experimental Content

A deterministic, modular production system for technical videos, powered by Remotion, TypeScript and React Three Fiber.

## Requirements

- Node.js 20+
- npm 10+
- Remotion-compatible Chromium dependencies

## Quick start

```bash
npm install
npm run dev
```

Studio navigation is organized as **month → ISO week → episode → aspect ratio**. The pilot is registered in December 2026, week 52, and exposes both 16:9 and 9:16 compositions.

## Render pilot

```bash
npm run render:pilot
```

CI uses `npm run build:ci` with the software WebGL backend (`swangle`) because hosted GitHub Actions runners do not provide a GPU. Local Studio/render defaults to ANGLE for R3F.

The pilot is 15 seconds at 60 FPS (900 frames). When a valid `voiceover.mp3` is added to the mirrored public asset folder, `calculateMetadata` reads its duration. If the file is absent or unreadable, the composition safely falls back to 15 seconds.

## Generate an episode

```bash
npm run new:ep -- --slug="mon-sujet" --pillar="n8n" --format="16:9"
```

Allowed pillars: `web`, `n8n`, `ai`, `product`. Formats: `16:9`, `9:16`, `both`. The CLI computes the local calendar date, ISO week and month; creates the source and mirrored asset directories; writes `index.tsx`, `schema.ts`, `episode.ts`, `script.md`; and updates both month and global registries.

## Architecture boundaries

- `src/design-system`: shared reusable primitives, technical blocks, 3D and audio components. It must never import from `src/content`.
- `src/content/YYYY-MM/WXX/YYYY-MM-DD_slug`: all episode-specific code and scripts.
- `public/content`: exact mirrored hierarchy for voice-over, music, captions and external media.
- `src/lib`: typed asset paths, animation presets and registries.
- `scripts`: developer tooling only.

## Quality gates

```bash
npm run typecheck
npm run lint
npm run format:check
npm run render:pilot
```

## Determinism & asset policy

Animations must derive from Remotion's frame clock. Avoid wall-clock time, unseeded randomness and external network dependencies in render-critical paths. DOM is preferred for sharp UI and text; R3F is reserved for spatial geometry, particles, lighting and post-processing. Large media files are excluded from Git by default; use Git LFS or object storage if versioning is required. Optional local font binaries belong in `public/brand`; import `src/design-system/theme/fonts.css` after adding the exact font files. Until then, the default bundle uses system fallbacks. Keep global SFX and license files in `public/brand`.
