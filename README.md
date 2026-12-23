# YouTube Experimental Content

A code-driven video production system built with Remotion, React, TypeScript and React Three Fiber.

## Creative direction

**Dark Spatial Bento** — dark technical environments, restrained neon accents, glass UI, deterministic motion and spatial data visualizations.

## Stack

- Remotion 4.0.551 / React 19 / TypeScript
- React Three Fiber 9 + Three.js
- Tailwind CSS 3
- Lucide React

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

## Render

```bash
npm run render:intro
npm run typecheck
```

The intro composition is 1920×1080 at 60 FPS. The vertical composition is registered at 1080×1920 and is intended as the Shorts layout starting point.

## Architecture rules

1. Every animation is deterministic and derived from Remotion's frame clock.
2. Keep UI text and interface elements in DOM; use Three.js for spatial depth, geometry and lighting.
3. Keep scene data separate from reusable visual components.
4. Use exact, aligned versions for all Remotion packages.
5. Treat landscape and vertical layouts as separate compositions, not automatic crops.

## First scene

`ChannelIntro` combines a spatial Three.js layer, a procedural grid, animated typography and reusable workflow nodes.
