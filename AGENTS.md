# AGENTS.md — HK Labs Editorial & Remotion Production Rules

These rules apply to every contributor and agent creating HK Labs editorial assets or Remotion compositions.

## Editorial identity and pillars
HK Labs is an English-language channel focused exclusively on four pillars:
1. **AI Engineering** — production agents, model integration, evaluation, runtime validation, safety boundaries and reliability.
2. **Systems Architecture** — backend architecture, APIs, distributed systems, data flow, performance and resilience.
3. **Automation (n8n)** — workflow orchestration, webhooks, retries, observability and hybrid no-code/code systems.
4. **Code-Driven Video** — deterministic visual storytelling with Remotion, TypeScript and Three.js.

**CutScript is prohibited in this editorial series and its 90-day calendar.** Do not use it as an episode subject, example, case study, product mention, CTA, visual asset or supporting narrative. It belongs to a separate programme.

The viewer is the protagonist. No creator-centred manifestos, channel introductions or self-promotional episodes. Every Long must solve a concrete technical problem and show defensible engineering decisions.

## Publishing contract
Every week contains exactly:
- Monday: one 16:9 Long.
- Tuesday, Thursday, Saturday: three 9:16 Satellite Shorts derived from Monday's episode.
- Wednesday, Friday, Sunday: three 9:16 Native/Discovery Shorts for cold audiences.
- Total: one Long + three Satellites + three Natives.

Batch production is allowed; bulk publication is not. Satellites should link the Monday Long as YouTube Related Video where available. Natives must stand alone.

## Language and editorial truth
- All public scripts, titles, descriptions, captions, CTAs and on-screen text are English only.
- Never fabricate integrations, deployments, benchmarks, user results, costs or production claims.
- Distinguish verified implementation from reference architecture, illustrative pseudocode and proposals.
- Code must compile or be labelled illustrative/pseudocode and must match actual APIs.
- Explain relevant trade-offs: latency, throughput, cost, security, failure handling, complexity and maintainability.

## Retention and visual direction
- Long-form: 16:9, 60 FPS. Shorts: 9:16, 60 FPS, normally 30–45 seconds.
- **Three-second rule:** no static shot may remain unchanged for more than 3 seconds. Use meaningful reframing, camera movement, code focus/diff, VectorTrace state changes, diagram transitions or cuts.
- Use **DirectorCamera** for push-ins, pans and reframing; **CodeStudio** for code focus, typewriter or diff; **VectorTrace** for architecture, event and dependency flows.
- Motion must clarify information. No generic AI visuals, random particles, stock-like filler or decorative motion.
- Long-form opens on the failure, result or technical object. No logo intro or greeting.
- Every Short has a bespoke verbal and visual **2-second hook**, one idea, one proof and one payoff.
- Every Short has a deliberate loop ending: the final phrase must connect grammatically and logically to the opening phrase.
- Keep code legible and respect portrait-safe zones.

## Repository boundaries
- Never modify `src/engine/`, `src/design-system/` or `scripts/` for editorial batches.
- Episode source belongs under `src/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- Public media belongs under the matching `public/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- Use existing schemas, registry, Folder hierarchy, timeline, camera, code and vector primitives.
- Do not add dependencies for one episode without approval.
- Keep registries free of orphaned imports and stale compositions.
- Never claim a render, test, schedule or publication succeeded unless tool output confirms it.

## Episode package requirements
Long-form:
- Complete English VO script with five acts, timecodes and SFX cues.
- Scene code using `useDirectorTimeline`, `DirectorCamera`, `CodeStudio` and `VectorTrace` where relevant.
- Episode schema and `calculateMetadata` reading actual `voiceover.mp3` duration.
- Title, description, chapters, thumbnail direction, CTA, captions and QA notes.
- Runtime and narration pacing sanity check.

Each Short:
- Satellite or Native classification and Related Video handling.
- English script, bespoke 2-second hook, one proof, payoff and loop.
- 9:16 composition at 60 FPS, captions, title, description, CTA and cover direction.
- Narration asset named exactly `voiceover.mp3` in the matching public folder.

## Mandatory Director audit
1. **Editorial truth:** concrete viewer problem; accurate code; no unverified claims; meaningful trade-off.
2. **Retention:** immediate hook; meaningful visual change every three seconds; bespoke Short hook and coherent loop.
3. **Production:** English VO/captions; correct ratio; readable text; audio sync; full playback review; no placeholders.

CI is necessary for code health but does not replace editorial approval.
