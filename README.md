# HakimDev Studio

**HakimDev Studio** is a code-driven video production system focused on software engineering, AI systems, n8n automation and product engineering. The repository name is retained as an infrastructure identifier; the product and editorial identity are branded HakimDev Studio.

## Production stack

- **Remotion + React + TypeScript** — deterministic, component-based video compositions.
- **React Three Fiber + Three.js + Drei** — 3D scenes, spatial interfaces, particles and lighting.
- **Tailwind CSS** — styling utilities and design consistency.
- **Lucide React** — technical iconography.
- **Zod** — runtime validation of composition properties.
- **ESLint + Prettier + TypeScript** — static analysis and code quality.
- **GitHub Actions** — continuous validation of scaffolding, types, lint, bundle and render smoke tests.

## Quick start

Requirements: Node.js 20.19+ (Node 22 recommended), npm 10+, and a Remotion-compatible Chromium environment.

```bash
git clone https://github.com/HakimDev-tech/YoutubeExperimentalContent.git
cd YoutubeExperimentalContent
npm ci
npm run dev
```

Remotion Studio organizes the catalogue as **month → ISO week → episode → format**. Each episode can expose landscape (16:9) and portrait (9:16) compositions.

## Catalogue architecture

```text
src/
├── design-system/     # Theme, primitives, technical blocks, 3D and audio
├── content/YYYY-MM/WXX/YYYY-MM-DD_slug/
│   ├── episode.ts     # Typed catalogue manifest
│   ├── index.tsx      # Episode composition
│   ├── schema.ts      # Props and audio-derived metadata
│   ├── script.md      # Narrative and scene plan
│   └── scenes/        # Episode-specific scenes
├── lib/               # Registry, asset paths and animation helpers
├── Root.tsx           # Month/week/episode Studio navigation
└── index.ts           # Remotion entry point
public/
├── brand/             # Logos, fonts and global brand media
└── content/           # Mirrored episode media folders
scripts/
├── new-episode.mjs
└── render-episode.mjs
```

**Boundary rule:** design-system contains reusable production components and must not depend on episode-specific content. Each episode composes shared components from its own content folder. Source and public asset folders mirror the same date hierarchy.

## Create an episode

```bash
npm run new:ep -- --slug="ai-agent-workflow" --pillar="ai" --format="both"
```

Supported pillars: web, n8n, ai, product. Supported formats: 16:9, 9:16, both. The generator creates the dated source and public asset folders, episode manifest, schema, composition, script and captions placeholder, then updates the month and global registries.

## Render an episode

```bash
# Fast 720p review render (CRF 30)
npm run render:ep -- --path="2026-12/W52/2026-12-23_pilot-architecture" --quality=draft

# YouTube master, 1080p / 60 FPS / H.264 / 320 kbps audio
npm run render:ep -- --path="2026-12/W52/2026-12-23_pilot-architecture" --quality=master

# 4K master (upscales the native 1920x1080 composition)
npm run render:ep -- --path="2026-12/W52/2026-12-23_pilot-architecture" --quality=master --resolution=4k
```

Exports are written to the ignored out/ directory with a date/slug filename and DRAFT or FINAL suffix. The master profile uses H.264 High, yuv420p, CRF 16, the slow x264 preset, 60 FPS from the episode definition, and 320 kbps audio. The H.264 High profile is explicitly injected into libx264 encoding commands through Remotion's FFmpeg override hook; revalidate this hook when upgrading Remotion. The 4K option scales the native composition; it does not create additional source detail. For true 4K-native work, register a 3840×2160 format in the episode definition and layout system.

## Episode 01 — The HakimDev Manifesto

The official opening episode introduces the channel's editorial promise: software engineering, AI agents, n8n automation and product engineering. It is registered in both 16:9 and 9:16 formats at 60 FPS. Its fallback duration is 15 seconds (900 frames); when a valid voice-over is present, Remotion derives the duration from that audio file.

Before publication, add the approved voice-over and licensed music to:

`public/content/2026-12/W52/2026-12-23_pilot-architecture/`

Then verify narration timing, captions, music ducking, sound mix, title safe zones and the complete render. Placeholder captions and missing audio are not publication-ready media.

## Quality gates

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

GitHub Actions additionally exercises the episode generator and renders representative frames from the pilot's hook, pipeline and outro. Those smoke renders validate the bundle and representative scene execution; they are not a substitute for reviewing the complete final video.

## Production principles

- Derive all animation from Remotion's frame clock; avoid wall-clock time and unseeded randomness.
- Keep render-critical assets local and versioned or use an explicitly managed asset store.
- Use DOM for crisp text and interface layouts; reserve R3F for spatial geometry and effects.
- Keep fonts optional until the exact licensed WOFF2 files are present in public/brand.
- Track third-party media licences and retain source files for all music, SFX and visual assets.

See [PRODUCTION_WORKFLOW.md](./PRODUCTION_WORKFLOW.md) for the operational checklist.