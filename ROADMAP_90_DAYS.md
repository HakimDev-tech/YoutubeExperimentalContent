# HK Labs — 90-Day Editorial Roadmap

**Cycle:** 2026-12-28 → 2027-03-27  
**Channel:** HK Labs · English only  
**Pillars:** AI Engineering · Systems Architecture · Automation (n8n) · Code-Driven Video  
**Cadence:** 1 Long every Monday + 3 Satellite Shorts (Tue/Thu/Sat) + 3 Native Shorts (Wed/Fri/Sun).  
**Scope:** 12 weekly episodes, 72 Shorts, then a six-day review window.

## Editorial rules
- Viewer problem first. No creator manifesto, channel introduction or generic build-in-public episode.
- All public content is English.
- Every episode is built around an engineering decision, trade-off, failure mode or reproducible demonstration.
- Do not claim a system is deployed or integrated unless repository evidence confirms it.
- Long-form target: 3.5–6 minutes, 16:9, 60 FPS. Shorts: 30–45 seconds, 9:16, 60 FPS.
- A meaningful visual change is required at least every three seconds.
- Every Short opens with a bespoke two-second hook and ends with a grammatical, logical loop.
- Batch production never means bulk publishing.

## Weekly publishing system
| Day | Format | Editorial role |
|---|---|---|
| Monday | Long · 16:9 | Authority episode; complete technical problem |
| Tuesday | Satellite 1 · 9:16 | One insight from Monday; Related Video link |
| Wednesday | Native 1 · 9:16 | Standalone cold-audience discovery |
| Thursday | Satellite 2 · 9:16 | Second insight from Monday; Related Video link |
| Friday | Native 2 · 9:16 | Standalone cold-audience discovery |
| Saturday | Satellite 3 · 9:16 | Third insight from Monday; Related Video link |
| Sunday | Native 3 · 9:16 | Standalone cold-audience discovery |

## First four weeks — approved sequence

### Week 01 · Episode 01 — AI Engineering
**Mon 2026-12-28:** *How to Architect a Production AI Agent System (Node.js + Zod + Event-Driven)*

Beyond naive demos: durable queues, deterministic validation, bounded agent loops, idempotency, classified failures and observable state.
- Tue · Satellite 1: *Why AI Agents Loop Forever* — infinite tool loops, step limits and terminal states.
- Wed · Native 1: *REST vs Event-Driven APIs* — when synchronous requests should become asynchronous jobs.
- Thu · Satellite 2: *Deterministic AI with Zod* — runtime contracts for model output and tool arguments.
- Fri · Native 2: *n8n vs Pure Code Automation* — choose by complexity, ownership, observability and testability.
- Sat · Satellite 3: *Event-Driven AI Architecture* — the complete resilient agent flow.
- Sun · Native 3: *Senior vs Junior Error Handling* — retries, backoff, permanent failures and recovery.

### Week 02 · Episode 02 — Code-Driven Video
**Mon 2027-01-04:** *Why I Replaced Video Editors With TypeScript (Remotion + Three.js + AI)*

Explain the complete code-driven video engine: frame-deterministic compositions, timeline primitives, camera direction, CodeStudio, vector animation, AI-assisted production and render/QA constraints. Show actual repository architecture and distinguish existing functionality from planned work.
- Tue Satellite: *A Video Timeline Is a TypeScript Data Structure*.
- Wed Native: *Why Deterministic Rendering Changes Video Production*.
- Thu Satellite: *How DirectorCamera Controls Visual Attention*.
- Fri Native: *When Three.js Is Overkill for a 2D Composition*.
- Sat Satellite: *CodeStudio: Turning Source Code Into a Directed Shot*.
- Sun Native: *The Real Cost of Rendering Every Frame*.

### Week 03 · Episode 03 — Automation (n8n)
**Mon 2027-01-11:** *Building a Fault-Tolerant Automation Pipeline with n8n & Code*

Hybrid webhook orchestration, schema validation, retries with backoff, idempotency, dead-letter/manual recovery and observability. Demonstrate a real workflow or clearly label a reference build.
- Tue Satellite: *Why Webhook Automations Need Idempotency*.
- Wed Native: *Webhook vs Polling: The Operational Trade-Off*.
- Thu Satellite: *How to Design Retry Policies in n8n*.
- Fri Native: *No-Code Is Not the Same as No Engineering*.
- Sat Satellite: *Build a Dead-Letter Path for Failed Workflows*.
- Sun Native: *The One Automation Metric That Exposes Silent Failures*.

### Week 04 · Episode 04 — Systems Architecture
**Mon 2027-01-18:** *Full-Stack System Architecture: Designing High-Throughput APIs*

Backend boundaries, request lifecycle, caching strategy, database pressure, rate limits, backpressure, timeouts and graceful degradation. Use reproducible measurements; never invent throughput claims.
- Tue Satellite: *Caching Is a Consistency Decision*.
- Wed Native: *When a Fast API Becomes a Slow System*.
- Thu Satellite: *Rate Limiting vs Backpressure*.
- Fri Native: *The Hidden Failure Mode of Cache Invalidation*.
- Sat Satellite: *Designing a Graceful Degradation Path*.
- Sun Native: *What Should an API Return When a Dependency Is Down?*.

## Weeks 05–12 — progression

### Week 05 · AI Engineering
**Mon 2027-01-25:** *How to Evaluate an AI Agent Before Shipping It*. Build an evaluation set, classify failures, measure tool correctness, regression-test prompts and define release gates.
- Tue Satellite: *A Prompt Change Is a Code Change*.
- Wed Native: *Why One Successful Demo Proves Nothing*.
- Thu Satellite: *Build an Agent Regression Test*.
- Fri Native: *Accuracy Is Not the Only AI Metric*.
- Sat Satellite: *Separate Model Failure from Tool Failure*.
- Sun Native: *When to Replace an Agent with a Deterministic Workflow*.

### Week 06 · Systems Architecture
**Mon 2027-02-01:** *Designing Reliable Background Jobs in Node.js*. Durable state, queue semantics, idempotency, retries, concurrency limits, graceful shutdown and recovery.
- Tue Satellite: *At-Least-Once Delivery Changes Your Design*.
- Wed Native: *Why a Queue Does Not Automatically Make a System Reliable*.
- Thu Satellite: *Idempotency Keys in Practice*.
- Fri Native: *Timeouts Are Part of Your API Contract*.
- Sat Satellite: *Graceful Worker Shutdown*.
- Sun Native: *When a Job Belongs in a Queue*.

### Week 07 · Automation (n8n)
**Mon 2027-02-08:** *A Production-Ready n8n Workflow: From Trigger to Recovery*. Secrets, schema boundaries, retries, observability, human approval and safe reprocessing.
- Tue Satellite: *Validate Webhook Payloads Before Routing*.
- Wed Native: *A Green Workflow Can Still Lose Data*.
- Thu Satellite: *How to Reprocess a Failed Execution Safely*.
- Fri Native: *Where No-Code Workflows Become Hard to Maintain*.
- Sat Satellite: *Build an Alert That Includes Execution Context*.
- Sun Native: *Automate the Repetitive Step, Not the Risk Decision*.

### Week 08 · Code-Driven Video
**Mon 2027-02-15:** *Building a Reusable Motion-Design System with Remotion*. Composition contracts, scene primitives, camera timelines, design tokens, deterministic animation and visual QA.
- Tue Satellite: *Why Every Animation Should Be Frame-Deterministic*.
- Wed Native: *CSS vs SVG vs Three.js for Motion Design*.
- Thu Satellite: *Build a Reusable Scene Primitive*.
- Fri Native: *Why More Motion Can Reduce Clarity*.
- Sat Satellite: *How to Keep Code Legible in a Video*.
- Sun Native: *The Three-Second Visual Rule*.

### Week 09 · AI Engineering
**Mon 2027-02-22:** *Tool Calling Is a Security Boundary*. Tool registries, least privilege, argument validation, approval gates, audit events and adversarial inputs.
- Tue Satellite: *Never Let the Model Choose Its Own Permissions*.
- Wed Native: *Prompt Injection Is an Input-Trust Problem*.
- Thu Satellite: *Validate Tool Arguments Twice*.
- Fri Native: *Human Approval Belongs at the Risk Boundary*.
- Sat Satellite: *Audit Every Consequential Tool Call*.
- Sun Native: *The Safest Agent Is Sometimes No Agent*.

### Week 10 · Systems Architecture
**Mon 2027-03-01:** *Caching, Queues and Backpressure: Keeping APIs Stable Under Load*. Bottleneck isolation, cache consistency, queue depth, concurrency limits and graceful degradation.
- Tue Satellite: *Cache Hit Rate Is Not the Whole Story*.
- Wed Native: *Why Unlimited Concurrency Is a Bug*.
- Thu Satellite: *Backpressure in One Diagram*.
- Fri Native: *A Retry Storm Can Take Down a Healthy Service*.
- Sat Satellite: *Set a Queue Depth Limit*.
- Sun Native: *What to Degrade First Under Load*.

### Week 11 · Automation (n8n)
**Mon 2027-03-08:** *Hybrid Automation: Let n8n Orchestrate and TypeScript Decide*. Separate workflow visibility from complex business logic, define contracts, test critical code and expose operational state.
- Tue Satellite: *Keep Business Rules Out of Giant Workflow Nodes*.
- Wed Native: *When a Workflow Needs a Real Test Suite*.
- Thu Satellite: *A Typed Contract Between n8n and Node.js*.
- Fri Native: *Why Observability Must Include Business Context*.
- Sat Satellite: *Version Your Automation Payloads*.
- Sun Native: *A Human Handoff Is a Feature, Not a Failure*.

### Week 12 · Code-Driven Video
**Mon 2027-03-15:** *From Script to Render: An Engineering Pipeline for Technical Video*. Editorial metadata, scene generation, narration timing, deterministic rendering, automated checks and final playback review.
- Tue Satellite: *Measure Voiceover Before Setting Composition Duration*.
- Wed Native: *A Successful Build Is Not a Finished Video*.
- Thu Satellite: *Synchronize Scenes to the Audio Timeline*.
- Fri Native: *Why Render Previews Need a QA Checklist*.
- Sat Satellite: *Automate Repetitive Video Production Safely*.
- Sun Native: *The One Manual Review No Pipeline Can Skip*.

## Days 85–90 — review and transition
- Day 85: export channel and video analytics.
- Day 86: compare retention, CTR, viewed-vs-swiped, subscriber conversion and topic performance.
- Day 87: review the strongest and weakest three Longs and Shorts.
- Day 88: audit production hours, render failures, publication consistency and asset quality.
- Day 89: choose the next four episode problems from evidence.
- Day 90: approve the next cycle and publish a concise technical retrospective.

## Production and measurement
Long-form: problem → constraints → architecture → implementation → verification → trade-offs → concise CTA. Open on frame one with the failure or result.

Shorts: two-second custom hook → one idea → proof → payoff → loop. Satellites link the Monday episode; Natives are fully understandable without it.

Track Long CTR, first-30-second retention, average view duration, average percentage viewed and subscribers per 1,000 views. Track Shorts viewed-vs-swiped, engaged views, average percentage viewed, replays and subscribers per 1,000 engaged views. Track production hours, render failures, schedule adherence and qualified downstream actions. Establish a baseline before numeric performance targets.

The first publishing Monday is 2026-12-28. Day 90 is 2027-03-27.
