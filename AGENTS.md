# AGENTS.md — HK Labs Editorial & Remotion Production Rules

These instructions apply to every agent, assistant and contributor generating HK Labs editorial assets or episode code in this repository.

## Mission and editorial identity

HK Labs is an English-language YouTube channel about **Systems & Product Engineering**. Its content demonstrates real software engineering, AI systems, automation and product-building work.

The viewer is the protagonist. Do not produce creator-centred channel introductions, manifestos or “why I am building this channel” episodes. Every long-form video must solve a concrete technical problem or demonstrate a real product/system. Projects such as CutScript and the Remotion production studio are proof inside a useful story, never a substitute for viewer value.

## Publishing contract

Every complete publishing week contains:
- **Monday:** one 16:9 long-form video, target 5–8 minutes.
- **Tuesday, Thursday, Saturday:** three 9:16 Satellite Shorts. Each isolates one concept, diagram, code block or trade-off from Monday's long-form. Each has a custom 2-second hook and should link to Monday's video using YouTube Related Video when available.
- **Wednesday, Friday, Sunday:** three 9:16 Native/Discovery Shorts. Each is independently understandable, designed for a cold audience and used to test a new angle or topic.
- Total: **1 Long + 3 Satellites + 3 Natives = 7 publications per week.**

Batch production may generate 7–10 or more assets in one session. Never publish the batch all at once. Schedule one Long on Monday and one Short daily Tuesday–Sunday.

## Language and script standards

- All public-facing scripts, on-screen copy, titles, descriptions, captions and CTAs are in English unless the Director explicitly approves an exception.
- No “Welcome back”, long greeting, logo sting or channel pitch in the opening.
- Long-form opening (0:00–0:10) must show the problem, failure, architecture, product or result from frame one.
- Shorts must have a bespoke verbal and visual hook in the first 2 seconds, one central idea and a clear payoff.
- For loop Shorts, the final sentence must connect grammatically and logically to the first sentence. A loop is a design objective, not a guaranteed retention metric.
- Include actual engineering trade-offs: latency, cost, throughput, reliability, security, complexity, maintenance, failure handling or limitations. Use only those relevant to the episode.
- Never fabricate product functionality, integrations, benchmarks, user feedback, market data, costs or implementation details. Label proposals and hypotheses as such.
- Code samples must compile or be clearly labelled pseudocode. Match the repository's actual stack and implementation.

## Visual direction and retention

- No static visual plan should persist longer than 3–4 seconds without a deliberate reason.
- Use existing shared primitives such as `DirectorCamera`, `CodeStudio` and `VectorTrace` when they materially clarify the content. Do not add motion merely to satisfy a timer.
- Use camera push-ins, pans and restrained 2.5D tilts to guide attention; use CodeStudio line focus/diff for code explanations; use VectorTrace/data-flow motion for architecture and event movement.
- First frame must already communicate the conflict, result or technical object.
- Keep code readable, use portrait-safe zones for 9:16, and ensure every animation is deterministic from Remotion's frame clock.
- No generic AI-slop visuals, meaningless glowing orbs, decorative glassmorphism, random particles or stock-like filler.
- No mandatory background music. Narration clarity and purposeful sound design take priority.

## Architecture and repository boundaries

- **Never modify `src/engine/` or `src/design-system/` for editorial batches.** Treat them as frozen shared infrastructure.
- Put episode-specific code under `src/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- Keep matching public media under `public/content/YYYY-MM/WXX/YYYY-MM-DD_slug/`.
- Use the existing episode schema, registry, scaffolder, asset path helpers and established code patterns.
- Do not introduce a new dependency for a single episode without Director approval.
- Do not change global rendering, CI, shared theme or engine behaviour as a workaround for episode-specific requirements.
- If an existing primitive cannot express a shot, first compose existing primitives. Report a genuine infrastructure gap instead of silently editing frozen directories.
- Keep source and public asset paths consistent and update the episode registry when creating a new episode.

## Episode package requirements

Each long-form batch should include:
1. English voice-over script with timecodes and word-count/runtime sanity check.
2. Storyboard specifying shot, visual state, camera direction, code/data evidence and sound design.
3. Episode schema, manifest, composition and scene components in the episode folder.
4. 16:9 composition at 60 FPS, 5–8 minute target.
5. Title options, description, chapters, thumbnail concept and CTA.
6. Captions/subtitle source and asset/licence notes.
7. Render/QA checklist and a note distinguishing verified implementation from mock or proposed visuals.

Each Short should include:
1. Classification: Satellite 1/2/3 or Native 1/2/3.
2. 9:16 script and storyboard, 20–45 second target.
3. Custom 0–2 second hook.
4. One concept, one proof/demo and one payoff.
5. Loop-compatible last/first lines where appropriate.
6. Satellite Related Video target (Monday's long-form) or an explicit reason it is not applicable.
7. Title, description, captions and thumbnail/cover frame guidance.

## Three-point Director Audit — mandatory

A batch is not ready for render approval until the Director can answer yes to all three:

1. **Editorial truth & viewer value:** concrete viewer problem; useful without creator context; technical claims and product state verified; at least one genuine trade-off or limitation.
2. **Retention & visual direction:** immediate first-frame hook; meaningful visual change every 3–4 seconds; camera/code/data-flow motion clarifies rather than decorates; Shorts have bespoke 2-second hooks and coherent loops where used.
3. **Production & release integrity:** accurate English VO/captions; readable layouts and safe zones; correct Long/Satellite/Native classification; Related Video set for Satellites where available; full rendered playback reviewed; no placeholders or unsupported claims.

CI green is necessary for code health but does not replace Director approval.

## Output behaviour for production agents

- Work in batches ahead of the publishing schedule.
- Deliver complete, reviewable files rather than isolated snippets when asked for an episode.
- Before editing, inspect existing episode patterns and repository scripts.
- State assumptions and unknowns; ask the Director only for information that cannot be verified.
- Never claim a render, test, schedule or publication succeeded unless the tool output confirms it.
- Keep changes focused on editorial content. Do not modify frozen shared infrastructure.
