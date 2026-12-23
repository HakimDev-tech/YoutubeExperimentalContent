# HK Labs — Code-Driven Video Production Studio

This repository contains the production system for **HK Labs**, an English-language channel focused on four editorial pillars: **AI Engineering, Systems Architecture, Automation (n8n), and Code-Driven Video**.

## Weekly publishing model
- **Monday:** one 16:9 Long-form episode.
- **Tuesday / Thursday / Saturday:** three 9:16 Satellite Shorts derived from Monday's episode and linked with YouTube Related Video when available.
- **Wednesday / Friday / Sunday:** three independent 9:16 Native/Discovery Shorts.
- **Language:** English for public scripts, narration, titles, descriptions, captions and on-screen text.
- **Retention:** first-frame hook, bespoke two-second Shorts hooks, a meaningful visual change every three seconds, and a coherent loop ending on every Short.

See [AGENTS.md](./AGENTS.md) for editorial rules, [ROADMAP_90_DAYS.md](./ROADMAP_90_DAYS.md) for the 12-week calendar and [PRODUCTION_WORKFLOW.md](./PRODUCTION_WORKFLOW.md) for production gates.

## Production stack
- Remotion + React + TypeScript — deterministic, component-based compositions.
- React Three Fiber + Three.js + Drei — 3D scenes and spatial interfaces.
- Tailwind CSS — styling utilities.
- Lucide React — technical iconography.
- Zod — runtime validation.
- ESLint + Prettier + TypeScript — static analysis and quality.
- GitHub Actions — scaffolding, type checks, lint, bundle and render smoke tests.

## Repository layout
```text
src/
├── design-system/     # Frozen shared visual primitives
├── engine/            # Frozen timeline, camera and animation engine
├── content/YYYY-MM/WXX/YYYY-MM-DD_slug/
│   ├── episode.ts     # Typed episode manifest
│   ├── index.tsx      # Episode composition
│   ├── schema.ts      # Props and metadata
│   ├── script.md      # Narrative and storyboard
│   └── scenes/        # Episode-specific scenes
├── lib/               # Registry, asset paths and helpers
├── Root.tsx
└── index.ts
public/
├── brand/
└── content/           # Mirrored episode media
scripts/
├── new-episode.mjs
└── render-episode.mjs
```

**Boundary rule:** do not modify `src/engine/`, `src/design-system/` or `scripts/` for editorial batches. Episode-specific implementation belongs in `src/content/`.

## Quick start
Requirements: Node.js 20.19+ (Node 22 recommended), npm 10+ and a Remotion-compatible Chromium environment.
```bash
git clone https://github.com/HakimDev-tech/YoutubeExperimentalContent.git
cd YoutubeExperimentalContent
npm ci
npm run dev
```

## Generate and render
```bash
npm run new:ep -- --slug="episode-topic" --pillar="ai" --format="both"
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=draft
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=master
```
Internal pillar keys map to the editorial pillars as follows: `ai` = AI Engineering, `web` = Systems Architecture, `n8n` = Automation, `product` = Code-Driven Video. Supported formats: 16:9, 9:16, both.

Exports are written to the ignored `out/` directory. A green CI run proves technical validity, not editorial approval. Review the complete final video and audio before scheduling.
