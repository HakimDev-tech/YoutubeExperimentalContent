# HK Labs — Production Workflow

This checklist governs the path from an editorial brief to an approved and scheduled publication. See [ROADMAP_90_DAYS.md](./ROADMAP_90_DAYS.md) for the calendar and [AGENTS.md](./AGENTS.md) for mandatory agent rules.

## 1. Weekly publishing contract
- [ ] Monday: one 16:9 Long-form, target 3.5–6 minutes.
- [ ] Tuesday, Thursday, Saturday: three 9:16 Satellite Shorts tied to Monday's episode.
- [ ] Wednesday, Friday, Sunday: three independent 9:16 Native/Discovery Shorts.
- [ ] All public-facing content is English.
- [ ] Batch production happens ahead of time; never publish the whole batch at once.
- [ ] Set YouTube Related Video on each Satellite when available.

## 2. Editorial brief and evidence
- [ ] Define one concrete viewer problem and intended viewer.
- [ ] Identify proof: working code, test, architecture, measured benchmark or observed workflow.
- [ ] List constraints and at least one real trade-off.
- [ ] Verify code and claims against actual implementation.
- [ ] Separate implemented behaviour from mockups, reference architecture and future plans.
- [ ] Write title, two-second hook, narrative arc and one primary CTA.
- [ ] No channel manifesto, creator introduction or generic greeting.

## 3. Generate the episode workspace
```bash
pnpm run new:ep --slug="episode-topic" --pillar="ai" --format="both"
```
- [ ] Inspect existing episode patterns before generating code.
- [ ] Confirm date, ISO week and slug.
- [ ] Keep episode source under `src/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- [ ] Keep mirrored assets under `public/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- [ ] Update registries and metadata using established patterns.
- [ ] Do not modify `src/engine/`, `src/design-system/` or `scripts/`.

## 4. Visual narrative
- [ ] First frame shows the problem, result or technical object; no logo intro.
- [ ] **Three-second rule:** no unchanged shot longer than three seconds. Use a purposeful cut, DirectorCamera move, CodeStudio focus/diff or VectorTrace state transition.
- [ ] Camera, code and data-flow motion must explain a relationship or direct attention.
- [ ] Verify landscape and portrait independently, including text-safe zones.
- [ ] Keep animation deterministic from Remotion frame time.
- [ ] No decorative motion, new dependencies or shared-system changes for one episode.

## 5. Short-form requirements
- [ ] Mark each Short as Satellite 1/2/3 or Native 1/2/3.
- [ ] Custom visual and verbal hook in the first two seconds.
- [ ] One central concept, one proof and a clear payoff.
- [ ] Every Short has a final phrase that loops grammatically and logically into its opening hook.
- [ ] Satellites are original micro-stories and link to Monday's Long when available.
- [ ] Natives stand alone and test a cold-audience topic.
- [ ] 9:16 layout, readable code and accurate captions.

## 6. Unified content build (audio + video)

Every asset has one production config in `audio/pocket-tts/configs/<asset-id>.json`. It owns narration segments, voice settings, audio output/timing paths and Remotion render formats. Build the audio master and matching video from that one config:

```bash
# One asset: draft render (720p)
pnpm run content:build --asset 2026-12-23_ai-agent-architecture

# One asset: final render (1080p)
pnpm run content:build --asset 2026-12-23_ai-agent-architecture --quality master

# All seven Week 01 assets
pnpm run content:build:all --quality master

# Regenerate audio even if a current WAV/timing pair exists
pnpm run content:build --asset 2026-12-23_ai-agent-architecture --quality master --force-audio

# Preview all planned commands without running them
pnpm run content:build:all --quality master --dry-run
```

Do not add a standalone `--` before options when using pnpm scripts. The unified builder calls Remotion through `pnpm exec`.

- [ ] Audio is regenerated when either WAV/timing is missing, empty, or older than its config/builder; use `--force-audio` to regenerate.
- [ ] Batch mode attempts every configured asset and reports a final failure summary instead of stopping at the first failed asset.
- [ ] Remotion renders each configured format; long-form defaults to 16:9 and Shorts to 9:16.
- [ ] Draft is 720p; master defaults to 1080p. Use `--resolution=4k` with master for 4K.
- [ ] WAV masters and MP4 renders remain local and Git-ignored. Timing manifests and production configs are versioned.
- [ ] Review the complete audio/video render, captions, framing and sync before approval. A successful render is not editorial approval.
- [ ] For manual low-level audio-only work: `pnpm run audio:build --asset <asset-id>`.

## 7. Director audit
1. **Editorial truth:** concrete problem, verifiable claims, real engineering trade-off, useful without creator context.
2. **Retention:** immediate hook, meaningful visual change every three seconds, purposeful camera/code/data-flow animation, bespoke two-second Short hooks and coherent loops.
3. **Production:** accurate English narration/captions, correct format and classification, Related Video on Satellites, complete playback review and no placeholders.

All three gates must pass. Typecheck, bundle and CI success do not replace editorial approval.

## 8. Schedule and close
- [ ] Schedule the Long for Monday.
- [ ] Schedule one Short daily Tuesday–Sunday in the Satellite/Native sequence.
- [ ] Never publish all assets immediately after batch generation.
- [ ] Record publication URLs, dates and analytics in episode notes.
- [ ] Review performance weekly and update topic/hook hypotheses from evidence.
