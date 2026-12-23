# HK Labs — 90-Day Editorial & Growth Roadmap

**Cycle:** 2026-12-28 → 2027-03-27  
**Channel:** HK Labs · English only  
**Editorial promise:** Systems & Product Engineering — practical software architecture, AI systems, automation and product builds.  
**Publishing cadence:** 1 long-form video every Monday + 6 Shorts Tuesday–Sunday.  
**Scope:** 12 weekly long-form episodes + 72 Shorts across 12 complete weeks, followed by a 6-day review/transition window (Days 85–90). Batch production is allowed; publication remains scheduled.

## Production packs

- **Phase 01 (J01–J10):** [Executable production pack](./production/phase-01/J01-J10_PRODUCTION_PACK.md) — complete English voice-over scripts, hooks, titles, descriptions, thumbnails, CTAs, visual assets and daily publication checklists for 2026-12-28 through 2027-01-06.

## 1. Non-negotiable editorial decisions

1. No institutional, creator-introduction or ego-centred long-form videos. No “Why I'm Building HK Labs”, “What Is HK Labs?” or channel manifesto as an episode.
2. Every long-form episode must solve a concrete viewer problem or demonstrate a working product/system. HK Labs projects (CutScript, the Remotion video engine, AI/automation workflows) are evidence inside the story, not the subject of self-promotion.
3. Every episode is English-first, technically defensible and built around a real engineering decision, trade-off, failure mode, cost, latency, security constraint or measurable outcome.
4. Do not claim a feature, integration, benchmark, user result or automation is live unless it has been verified in the repository or product.
5. Never edit `src/engine/` or `src/design-system/` for editorial batches. Episode-specific work belongs under `src/content/`; shared production primitives are treated as frozen.
6. The long-form target is 5–8 minutes, 16:9. Shorts are 9:16 and normally 20–45 seconds.
7. Every Short has a custom 0–2s hook, one clear idea and a deliberate ending. For loop Shorts, the final phrase must connect grammatically and logically to the opening phrase. A loop is a creative target, not a guaranteed >100% retention outcome.
8. Visual change every 3–4 seconds maximum: use camera motion, reframing, code focus/diff, data-flow traces, diagram state changes or meaningful cuts. Motion must support comprehension, not become decoration.
9. No logo intro, “welcome back”, generic channel pitch or dead opening. Show the problem, surprising result, failure, architecture or product UI on frame one.
10. Batch creation must never cause bulk publishing. Schedule one long-form Monday and one Short each day Tuesday through Sunday.

## 2. Weekly publishing system

| Day | Format | Class | Editorial job |
|---|---|---|---|
| Monday | Long 16:9, 5–8 min | Authority / problem-solving | One complete technical problem or product demonstration |
| Tuesday | Short 9:16 | Satellite 1 | One concept, diagram or code block from Monday's episode |
| Wednesday | Short 9:16 | Native 1 | Independent cold-audience discovery experiment |
| Thursday | Short 9:16 | Satellite 2 | A second distinct insight from the long-form |
| Friday | Short 9:16 | Native 2 | Independent counter-intuitive or experimental topic |
| Saturday | Short 9:16 | Satellite 3 | A third distinct insight from the long-form |
| Sunday | Short 9:16 | Native 3 | Independent topic, practical test or product-thinking idea |

**Satellite rules:** custom 2-second hook; one concept only; add the Monday long-form as YouTube's Related Video where the feature is available; do not merely crop a random passage.  
**Native rules:** stand-alone premise and payoff; no dependency on the long-form; use these posts to test future topics and cold-audience hooks.

## 3. Twelve-week editorial calendar

Dates below assume the first Monday is 2026-12-28. Each week has exactly 1 long-form + 3 Satellites + 3 Native Shorts.

### Week 01 — CutScript / Product Architecture
**Long · Mon 2026-12-28:** *How I Designed and Built CutScript*  
Viewer problem: turning a product idea into a maintainable working application. Show the actual user problem, core workflow, architecture, data boundaries, validation, a deliberate scope cut and a live product walkthrough. State current product maturity honestly.

- Tue · Satellite 1: *The One Product Decision That Simplified CutScript* — one verified architecture/product decision.
- Wed · Native 1: *A Feature Is Not a Product* — feature vs user outcome, with a concrete example.
- Thu · Satellite 2: *How CutScript Handles [Verified Core Workflow]* — one real workflow and its boundary conditions.
- Fri · Native 2: *Why Your MVP Should Feel Incomplete* — scope discipline and explicit exclusions.
- Sat · Satellite 3: *One Trade-Off Behind CutScript's Architecture* — a real trade-off, cost or limitation.
- Sun · Native 3: *How to Validate a SaaS Problem Before Coding* — practical validation method, no fabricated market data.

### Week 02 — Code-Driven Video Production
**Long · Mon 2027-01-04:** *Why I Replaced Video Editors With TypeScript (Remotion + Three.js)*  
Show the production problem, deterministic frame-based rendering, scene composition, 2.5D camera, code visualization, SVG traces, render pipeline and the limits of code-driven video. Treat the existing engine/design-system as frozen infrastructure.

- Tue · Satellite 1: *A Video Timeline Can Be a TypeScript Data Structure* — declarative timeline concept.
- Wed · Native 1: *Why Deterministic Rendering Matters* — same input/frame, reproducible output.
- Thu · Satellite 2: *How to Animate Code Without Screen Recording* — one CodeStudio capability, verified in implementation.
- Fri · Native 2: *Three.js Is Not the Answer to Every UI Problem* — DOM vs 3D trade-offs.
- Sat · Satellite 3: *The Hidden Cost of Code-Driven Video* — render time, asset prep or maintenance limitation.
- Sun · Native 3: *What Makes a Technical Demo Trustworthy?* — show code, result, limitations and reproducibility.

### Week 03 — Production AI Agent Architecture
**Long · Mon 2027-01-11:** *How to Architect a Production AI Agent System (Node.js + Zod + Event-Driven)*  
Cover boundaries, tool contracts, runtime validation, event flow, state, idempotency, retries, timeouts, observability, human approval and cost/latency trade-offs. Clearly distinguish implemented code from proposed architecture.

- Tue · Satellite 1: *An LLM Call Is Not an Agent* — tools, state and control loop.
- Wed · Native 1: *When a Deterministic Workflow Beats an AI Agent* — decision rule.
- Thu · Satellite 2: *Why Validate Tool Arguments at Runtime?* — Zod boundary validation.
- Fri · Native 2: *Retries Can Duplicate Real-World Actions* — idempotency example.
- Sat · Satellite 3: *Event-Driven Agents Need Failure Boundaries* — one failure path.
- Sun · Native 3: *How Much Does an Agentic Workflow Really Cost?* — transparent cost model, no invented prices.

### Week 04 — Fault-Tolerant Automation
**Long · Mon 2027-01-18:** *Building a Fault-Tolerant Automation Pipeline with n8n*  
Show one end-to-end workflow that actually runs. Include trigger, validation, retries, deduplication, dead-letter/manual recovery, secrets, logging and failure test. Do not depict a mock flow as a live integration.

- Tue · Satellite 1: *Why Every Automation Needs an Idempotency Strategy* — duplicate trigger example.
- Wed · Native 1: *A Successful Workflow Can Still Lose Data* — silent failure pattern.
- Thu · Satellite 2: *How to Handle Failed n8n Executions* — actual recovery mechanism.
- Fri · Native 2: *Webhook vs Polling: Which One Should You Choose?* — trade-offs.
- Sat · Satellite 3: *The Most Important Node Is the Error Path* — one concrete failure branch.
- Sun · Native 3: *What Should Never Be Fully Automated?* — risk and human-in-the-loop.

### Week 05 — Full-Stack Architecture
**Long · Mon 2027-01-25:** *How to Structure a Full-Stack TypeScript Application That Can Grow*  
Demonstrate boundaries between UI, application services, domain rules, persistence and integrations. Include a real refactor or repository walkthrough.

- Tue · Satellite 1: *Business Logic Does Not Belong Everywhere* — one boundary.
- Wed · Native 1: *A Clean Folder Structure Is Not Clean Architecture* — counter-example.
- Thu · Satellite 2: *Where Runtime Validation Belongs* — trust boundary.
- Fri · Native 2: *The Hidden Cost of Premature Abstraction* — example and rule.
- Sat · Satellite 3: *How I Separate UI from Application Logic* — one concrete extraction.
- Sun · Native 3: *When a Monolith Is the Better Architecture* — operational trade-off.

### Week 06 — Authentication & Security
**Long · Mon 2027-02-01:** *Authentication Is More Than Login and Passwords*  
Cover identity, sessions/cookies or tokens (as implemented in the demo), authorization, CSRF/XSS considerations, password storage, rotation and threat boundaries. No unsafe copy-paste claims.

- Tue · Satellite 1: *Authentication vs Authorization in 30 Seconds* — one precise example.
- Wed · Native 1: *Why Client-Side Validation Is Not Security* — trust boundary.
- Thu · Satellite 2: *HttpOnly Cookies: What They Protect and What They Don't* — balanced explanation.
- Fri · Native 2: *401 vs 403: Stop Mixing Them Up* — response semantics.
- Sat · Satellite 3: *The Session Strategy Trade-Off* — real implementation choice.
- Sun · Native 3: *Three Security Questions Before Shipping an API* — actionable checklist.

### Week 07 — MVP & Product Validation
**Long · Mon 2027-02-08:** *How to Turn a Technical Idea Into an MVP People Can Actually Test*  
Demonstrate problem selection, target user, hypothesis, smallest useful workflow, instrumentation and validation criteria. Use CutScript only where its actual state supports the example.

- Tue · Satellite 1: *The Smallest Useful Version Is Not the Smallest Feature* — outcome framing.
- Wed · Native 1: *Your Friends Are Not a Market Validation Strategy* — sampling bias.
- Thu · Satellite 2: *How to Cut Scope Without Breaking the Core Promise* — example.
- Fri · Native 2: *A Landing Page Is an Experiment, Not a Business* — measurable hypothesis.
- Sat · Satellite 3: *The First Product Metric I Would Instrument* — activation or key action.
- Sun · Native 3: *Why I Would Kill This Feature* — a defensible prioritization test.

### Week 08 — Reliable AI Workflows
**Long · Mon 2027-02-15:** *How to Build Reliable AI Workflows: Validation, Retries and Human Approval*  
Show schema-constrained outputs, invalid responses, retry policy, idempotency, approval gates, logging and cost/latency limits.

- Tue · Satellite 1: *Structured Output Is a Contract, Not a Guarantee* — validate model output.
- Wed · Native 1: *Why More Retries Can Make AI Less Reliable* — bounded retries.
- Thu · Satellite 2: *Where Human Approval Belongs in an AI Workflow* — risk boundary.
- Fri · Native 2: *Prompting Cannot Replace Input Validation* — trust boundary.
- Sat · Satellite 3: *How to Measure AI Workflow Failure Rate* — one operational metric.
- Sun · Native 3: *The Cheapest AI Call Is the One You Didn't Need* — routing/deterministic alternative.

### Week 09 — Web Performance
**Long · Mon 2027-02-22:** *How I Debug and Fix a Slow Web Application*  
Use a real reproducible baseline, browser/network profiling, server/database investigation, one or more fixes and before/after measurements. Never invent benchmark values.

- Tue · Satellite 1: *Read the Network Waterfall Before Changing Code* — one bottleneck.
- Wed · Native 1: *Caching Can Make Your App Slower to Fix* — invalidation and complexity.
- Thu · Satellite 2: *One Database Index, One Measured Result* — only with real benchmark.
- Fri · Native 2: *Why Lighthouse Is Not Your Whole Performance Strategy* — field vs lab.
- Sat · Satellite 3: *The Difference Between a Slow Server and a Slow UI* — diagnosis.
- Sun · Native 3: *My Five-Step Performance Debugging Checklist* — repeatable process.

### Week 10 — AI Engineering Decisions
**Long · Mon 2027-03-01:** *AI Agents: What Should Be Automated and What Shouldn't?*  
Compare deterministic automation, tool-using agents and human workflows. Quantify cost, latency, failure impact and maintenance where data is available.

- Tue · Satellite 1: *Not Every Problem Needs an AI Agent* — concrete alternative.
- Wed · Native 1: *A Model Upgrade Can Be a Product Regression* — evaluation.
- Thu · Satellite 2: *How I Put Guardrails Around Tool Execution* — permission boundary.
- Fri · Native 2: *The Hidden Latency of Multi-Step Agents* — call-chain reasoning.
- Sat · Satellite 3: *One Evaluation Test That Caught an Agent Failure* — actual test.
- Sun · Native 3: *Build vs Buy: When an AI API Is Enough* — decision framework.

### Week 11 — Product Build Case Study
**Long · Mon 2027-03-08:** *Building a Product in Public: The Technical Decisions That Actually Mattered*  
A case study, not a personal diary. Show one product, user problem, shipped workflow, architecture, rejected scope, actual feedback and evidence. Avoid unsupported traction claims.

- Tue · Satellite 1: *The Feature We Deliberately Didn't Build* — product scope.
- Wed · Native 1: *A Demo Is Not Product-Market Fit* — evidence standards.
- Thu · Satellite 2: *One Architecture Decision That Reduced Complexity* — verified example.
- Fri · Native 2: *What I Track Before Calling a Feature Successful* — event/activation.
- Sat · Satellite 3: *The Most Expensive Product Assumption* — real cost or risk.
- Sun · Native 3: *How to Ask Users Better Product Questions* — interview technique.

### Week 12 — Engineering Retrospective & Next Build
**Long · Mon 2027-03-15:** *What 90 Days of Building and Shipping Taught Me About Software Products*  
Present evidence from the cycle: publishing output, actual channel analytics, production throughput, product progress, failures, and next priorities. No channel manifesto or vanity-only recap.

- Tue · Satellite 1: *The Engineering Decision I Would Make Again* — strongest verified lesson.
- Wed · Native 1: *The Metric That Changed My Product Decision* — actual metric.
- Thu · Satellite 2: *The Biggest Technical Trade-Off of This Build* — evidence.
- Fri · Native 2: *What I Would Stop Doing as a Solo Builder* — actionable lesson.
- Sat · Satellite 3: *The Next Engineering Problem I'm Tackling* — specific problem statement.
- Sun · Native 3: *One Practical Challenge for Your Next Build* — viewer action.

## 4. Days 85–90 — closeout and next-cycle transition

The 12 full weeks cover 84 days. The remaining six days are not a thirteenth publishing sprint; they are used to consolidate evidence and prepare the next batch.

- Day 85: export the 90-day channel and video analytics snapshot.
- Day 86: classify videos by topic, format, retention and subscriber conversion.
- Day 87: inspect the top and bottom three long-form videos; record packaging and retention lessons.
- Day 88: review qualified product visits, sign-ups, user feedback and attribution.
- Day 89: select the next two editorial pillars and draft the next four long-form problem statements.
- Day 90: publish the retrospective/next-cycle decision as a Community post or update the latest episode description; approve the next 4-week batch.

If the 90-day cycle is counted from 2026-12-28, Day 90 is 2027-03-27. Keep the Week 12 long-form on Monday 2027-03-15 and its six Shorts through Sunday 2027-03-21.

## 5. Format and retention specification

### Long-form (16:9)
- Runtime target: 5–8 minutes; no filler, channel introduction or logo opening.
- 0:00–0:10: show the failure, outcome, architecture or product immediately.
- Narrative: viewer problem → constraints → architecture/decision → implementation → verification → trade-offs → concise CTA.
- Every claim is backed by code, UI, a test, a measurement or an explicitly labelled hypothesis.
- Reframe, focus, reveal, animate or cut at least every 3–4 seconds. A static shot may remain only when the information itself is actively changing or the pause is intentional.
- End with one relevant next action, preferably the next related technical video or the actual product/resource.

### Shorts (9:16)
- 20–45 seconds by default; one idea only.
- First two seconds: custom visual and verbal hook. Do not reuse a generic template unchanged.
- Satellite: concept from Monday's episode, independent micro-story, add Monday's video as Related Video when supported.
- Native: independent discovery premise, designed for a cold viewer and not dependent on the week's long-form.
- Loop: write the final line to connect into the first line. Do not sacrifice clarity or truth to force a loop.
- Use readable portrait-safe typography and keep code to a small, legible excerpt.

## 6. Three-point Director Audit Checklist

A batch is not approved until all three gates pass:

1. **Editorial truth & viewer value**
   - Is the viewer problem concrete and clear in the opening?
   - Is every technical claim, code sample, product state, integration and metric verified?
   - Does the episode contain at least one real engineering trade-off or limitation?
   - Is the content useful without knowing or caring who the creator is?
2. **Retention & visual direction**
   - Does frame one show the problem/result, with no logo intro or greeting?
   - Does every 3–4 second interval contain a meaningful visual change?
   - Are camera moves, CodeStudio focus/diff and VectorTrace flows used only where they clarify the story?
   - Does each Short have a bespoke 2-second hook, one concept, and a logical loop ending where applicable?
3. **Production & release integrity**
   - Is the English narration clear, captions accurate, audio clean and layout safe in the target aspect ratio?
   - Are Satellites linked to the Monday long-form as Related Video where available, and are Natives genuinely standalone?
   - Does the rendered master pass full playback review, with no placeholder assets, unsupported claims, clipped text or audio drift?
   - Is publication scheduled for the correct day rather than released with the batch?

Director approval is required after reviewing the narrative, technical evidence and rendered preview. Passing CI alone is not editorial approval.

## 7. Growth and measurement

Track weekly, by format and topic:
- Long-form: impressions, CTR, first-30-second retention, average view duration, average percentage viewed, returning viewers, subscribers per 1,000 views.
- Shorts: viewed vs swiped away, engaged views, average percentage viewed, replays/loop behaviour, likes and subscribers per 1,000 engaged views.
- Business: tagged site sessions, qualified sign-ups, activation, feedback and paid conversions.
- Production: hours per long-form, hours per Short, batch lead time, render failures and schedule adherence.

Do not set a universal performance threshold before a baseline exists. Establish the first 14-day baseline, then set topic- and format-specific improvement targets. Never infer business value from raw views alone.

## 8. Repository boundaries

- Editorial scripts, episode compositions, assets and metadata: `src/content/` and matching `public/content/`.
- Frozen shared infrastructure: `src/engine/` and `src/design-system/`; do not modify for content batches.
- Repository-level editorial policy: `AGENTS.md`.
- Production operation: `PRODUCTION_WORKFLOW.md`.
- This roadmap is the 90-day source of truth. Any future calendar or batch brief must follow it unless the Director explicitly approves a revision.
