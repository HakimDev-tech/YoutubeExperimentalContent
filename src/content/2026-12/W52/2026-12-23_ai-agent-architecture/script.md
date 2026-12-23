# How to Architect a Production AI Agent System
**HK Labs · Episode 01 · English voice-over · 16:9 · 60 FPS · Target runtime: approximately 4:20**

> Editorial note: this is a reference architecture, not a claim that a particular production deployment is live. The code excerpts are illustrative TypeScript using Zod and a BullMQ-style queue contract. Verify package versions and APIs against the implementation before recording a literal screen capture.

## Act 1 — The production crash (00:00–00:24)
**[00:00]** Your AI agent worked perfectly in the demo. Then production gave it a malformed tool result, a timeout, and one repeated action. The agent kept calling the same tool, the request never reached a terminal state, and your API stayed busy.

**[00:08]** That is not an intelligence problem. It is a systems-design problem. A prompt cannot replace a queue, a runtime contract, or a failure policy.

**[00:18]** Let's build the architecture around those boundaries.

**Visual / SFX:** Cold open on a red execution trace looping to the same tool. Hard impact at frame one; short error pulse at 00:08; clean system map at 00:18.

## Act 2 — The naive architecture (00:24–01:06)
**[00:24]** The naive version is one HTTP handler: receive a prompt, call the model, execute whatever tool it requests, append the result, and repeat until the model says it is done.

**[00:37]** Every failure now shares one place. A slow model call holds the request open. Invalid arguments reach your business logic. A retry can repeat an external side effect. And if the process restarts, the in-memory conversation disappears.

**[00:53]** The key mistake is coupling user traffic, agent reasoning, tool execution, and recovery into one synchronous loop.

**Visual / SFX:** One oversized function expands until its edges collide. Red labels: timeout, invalid input, duplicate action, lost state. Low ticking under the list; stop at 01:06.

## Act 3 — Event-driven boundaries (01:06–02:12)
**[01:06]** Split the system into explicit stages. The API authenticates the caller, validates the request, persists a job, and returns an accepted response with a job identifier.

**[01:20]** A queue decouples that request from execution. A worker claims the job, loads durable state, and asks the model for the next action. Every tool call passes through a registry with a narrow permission boundary.

**[01:36]** Treat model output as untrusted input. Parse it with Zod before it reaches application code. Reject unknown fields where the contract requires it, enforce limits, and validate tool arguments again at the tool boundary.

**[01:51]** Give each job an idempotency key. Bound the number of tool steps, set timeouts, and make retries explicit. Transient failures can retry with backoff. Invalid input and permission failures should fail fast. Repeated side effects must be deduplicated.

**[02:05]** Persist each state transition and emit structured events so the system can be inspected after the request ends.

**Visual / SFX:** VectorTrace builds API → validator → durable job → queue → worker → tool registry → event store. Nodes lock with restrained clicks. Amber retry branch; red terminal-failure branch.

## Act 4 — The code that matters (02:12–03:55)
**[02:12]** Here is the boundary that prevents a plausible model response from becoming an unsafe command. First, define the contract.

**[02:20]** The request is parsed before enqueueing. The job identifier is also the queue's deduplication key. That does not magically make every downstream action exactly-once, but it gives the worker a stable identity to enforce idempotency.

**[02:43]** In the worker, validate every tool payload again. Keep the loop bounded. Record a typed result for success or failure, and make terminal states explicit.

**[03:04]** Notice what the model does not control: permissions, retry count, timeout policy, queue identity, or whether a job is allowed to continue. Those are deterministic application rules.

**[03:14]** A retry policy also needs a maximum attempt count, exponential backoff and jitter. Record the error class and attempt number, not only a stack trace. That lets an operator distinguish a dependency outage from a bad request.

**[03:30]** Finally, distinguish job state from execution state. A job can be queued, running, retrying, completed, or failed; persist each transition with a version check so two workers cannot overwrite one another. Correlate traces with the same job identifier across the API, queue, model call, and tool execution. Store the input hash, attempt count, timestamps, and typed failure reason. When a worker crashes, another worker can safely reclaim an expired lease, inspect the last durable state, and continue within the same step budget. That is recovery, not an uncontrolled replay.

**Visual / SFX:** CodeStudio reveals the Zod schema, queue enqueue call, and bounded worker loop in three focused shots. Key clicks at 02:20, 02:43 and 03:04. Camera pushes toward validation and step-limit lines.

## Act 5 — Engineering rules and outro (03:55–04:23)
**[03:55]** Production agents need boring guarantees: durable state, validated inputs, bounded execution, idempotent tools, classified errors, observable transitions, and a human approval gate for consequential actions.

**[04:11]** Use the model for ambiguity. Use your system for control. This is HK Labs. Build systems that fail predictably.

**Visual / SFX:** Architecture settles into a green observable flow. Final low-frequency resolve; HK Labs wordmark appears only after the technical payoff.