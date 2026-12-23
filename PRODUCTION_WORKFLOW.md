# HK Labs — Production Workflow

This checklist governs the path from an editorial brief to an approved and scheduled YouTube publication. For the channel strategy and full 12-week calendar, see [ROADMAP_90_DAYS.md](./ROADMAP_90_DAYS.md). Mandatory agent rules are in [AGENTS.md](./AGENTS.md).

## 1. Weekly publishing contract

- [ ] Monday: one 16:9 long-form, 5–8 minutes.
- [ ] Tuesday, Thursday, Saturday: three 9:16 Satellite Shorts tied to Monday's episode.
- [ ] Wednesday, Friday, Sunday: three independent 9:16 Native/Discovery Shorts.
- [ ] All public-facing content is English.
- [ ] Batch production happens ahead of time; never publish the whole batch at once.
- [ ] Set YouTube Related Video on each Satellite when the feature is available.

## 2. Editorial brief and evidence

- [ ] Define one concrete viewer problem and intended viewer.
- [ ] Identify the proof: working product, code, test, architecture, benchmark or observed workflow.
- [ ] List constraints and at least one real trade-off (latency, cost, reliability, security, complexity or maintenance).
- [ ] Verify all code and product claims against the actual implementation.
- [ ] Separate implemented behaviour from mockups, proposals and future plans.
- [ ] Write title, 0–10s hook, narrative arc and one primary CTA.
- [ ] No channel manifesto, creator introduction or generic “welcome back”.

## 3. Generate the episode workspace

```bash
npm run new:ep -- --slug="episode-topic" --pillar="ai" --format="both"
```

- [ ] Inspect existing episode patterns before generating code.
- [ ] Confirm date, ISO week and slug.
- [ ] Keep episode-specific source under `src/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- [ ] Keep mirrored assets under `public/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- [ ] Update registries and metadata using established repository patterns.
- [ ] Do not modify `src/engine/` or `src/design-system/`.

## 4. Visual narrative

- [ ] First frame shows the problem, result, architecture or product; no logo intro.
- [ ] No static shot longer than 3–4 seconds unless the pause is intentional and information remains legible.
- [ ] Use existing DirectorCamera, CodeStudio and VectorTrace primitives when they add explanatory value.
- [ ] Every camera move, code focus/diff and data trace directs attention or explains a relationship.
- [ ] Verify landscape and portrait composition independently, including text-safe zones.
- [ ] Keep animation deterministic from Remotion frame time.
- [ ] No decorative effects, new dependencies or shared-system changes for a single episode.

## 5. Short-form requirements

- [ ] Mark each Short as Satellite 1/2/3 or Native 1/2/3.
- [ ] Custom visual and verbal hook in first 2 seconds.
- [ ] One central concept and a clear payoff.
- [ ] Satellites are original micro-stories, not passive crops, and point to Monday's long-form as Related Video when available.
- [ ] Natives stand alone and test a cold-audience topic.
- [ ] Last phrase connects to the first phrase where a loop is used; clarity takes priority over forced looping.
- [ ] 9:16 layout, readable code and captions.

## 6. Record, render and review

- [ ] Record clear English voice-over; clean noise, clicks and unwanted silence.
- [ ] Verify narration timing and captions.
- [ ] Use licensed assets only; record source and licence details.
- [ ] Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build`.
- [ ] Render draft and inspect at normal speed on desktop and mobile-sized display.
- [ ] Review the entire final render, including first/last frames, transitions and audio sync.
- [ ] Confirm no placeholders, clipped text, visual dead zones or unsupported claims remain.

## 7. Three-point Director Audit

1. **Editorial truth & viewer value:** concrete problem, verifiable claims, real engineering trade-off, useful to a viewer who does not know the creator.
2. **Retention & visual direction:** immediate first-frame hook, meaningful visual change every 3–4 seconds, purposeful camera/code/data-flow animation, bespoke 2-second Short hooks and coherent loop endings where used.
3. **Production & release integrity:** accurate English narration/captions, correct format and classification, Related Video on Satellites where available, complete playback review and no placeholders.

All three must pass. A successful typecheck, bundle or CI run is not editorial approval.

## 8. Schedule and close

- [ ] Schedule the long-form for Monday.
- [ ] Schedule one Short daily Tuesday–Sunday in the Satellite/Native sequence.
- [ ] Never publish all assets immediately after batch generation.
- [ ] Record URLs, publication dates and analytics in episode notes.
- [ ] Review performance weekly and update topic/hook hypotheses without changing the channel promise impulsively.
