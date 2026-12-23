# HK Labs — Code-Driven Video Production Studio

This repository is the production system behind **HK Labs**, an English-language YouTube channel focused on **Systems & Product Engineering**: software architecture, AI systems, automation and real product builds.

## Editorial operating model

- **Monday:** one 16:9 long-form episode (5–8 minutes).
- **Tuesday / Thursday / Saturday:** three 9:16 Satellite Shorts, each built around a distinct insight from Monday's episode and linked through YouTube Related Video when available.
- **Wednesday / Friday / Sunday:** three independent 9:16 Native/Discovery Shorts.
- **Language:** English for public scripts, titles, descriptions, captions and on-screen text.
- **Editorial rule:** solve a real viewer problem or demonstrate a real product/system. No institutional channel introductions or creator-centred manifesto episodes.
- **Visual rule:** immediate first-frame hook; meaningful visual change every 3–4 seconds; custom 2-second hooks for Shorts.

See [AGENTS.md](./AGENTS.md) for mandatory generation rules, [ROADMAP_90_DAYS.md](./ROADMAP_90_DAYS.md) for the 12-week calendar and [PRODUCTION_WORKFLOW.md](./PRODUCTION_WORKFLOW.md) for production and release gates.

## Production stack

- **Remotion + React + TypeScript** — deterministic, component-based video compositions.
- **React Three Fiber + Three.js + Drei** — 3D scenes and spatial interfaces.
- **Tailwind CSS** — styling utilities and design consistency.
- **Lucide React** — technical iconography.
- **Zod** — runtime validation of composition properties.
- **ESLint + Prettier + TypeScript** — static analysis and code quality.
- **GitHub Actions** — continuous validation of scaffolding, types, lint, bundle and render smoke tests.

## Repository layout

```text
src/
├── design-system/     # Frozen shared visual primitives
├── engine/            # Frozen shared animation/timeline engine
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

**Boundary rule:** do not modify `src/engine/` or `src/design-system/` for editorial batches. Episode-specific implementation belongs in its own `src/content/` folder.

## Quick start

Requirements: Node.js 20.19+ (Node 22 recommended), npm 10+, and a Remotion-compatible Chromium environment.

```bash
git clone https://github.com/HakimDev-tech/YoutubeExperimentalContent.git
cd YoutubeExperimentalContent
npm ci
npm run dev
```

## Generate an episode workspace

```bash
npm run new:ep -- --slug="episode-topic" --pillar="ai" --format="both"
```

Supported pillars: web, n8n, ai, product. Supported formats: 16:9, 9:16, both.

## Render an episode

```bash
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=draft
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=master
```

Exports are written to the ignored `out/` directory. A render or green CI run proves technical validity, not editorial approval; review the complete final video and audio before scheduling.

## Legacy pilot note

The earlier `2026-12-23_pilot-architecture` manifesto composition is a legacy internal identity experiment, **not** a public Episode 01 and not part of the new editorial calendar. Do not publish it as a channel introduction. The 90-day roadmap defines the current episode order.

The existing `2026-12-23_code-video-studio` project is retained as an implementation reference for the code-driven video pipeline. Its old script is a legacy draft and must be re-authored in English against the Week 02 brief before it is considered publishable.

## Quality gates

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

GitHub Actions exercises scaffolding, static checks, bundling and representative render smoke tests. Always inspect the complete master separately.
