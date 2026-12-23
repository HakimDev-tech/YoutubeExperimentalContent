# REST vs Event-Driven APIs: When to Stop Waiting

**HK Labs · Native 1 · Wednesday · 9:16 · 60 FPS · Target: 38s**

## Voice-over script

**00:00–00:02 — Custom hook**

STOP MAKING HTTP WAIT FOR EVERYTHING.

**00:02–00:11 — Mechanism**

The decision comes down to whether the caller needs the result now.

**00:11–00:27 — Proof / implementation**

If the caller needs an immediate answer, keep the request synchronous. If the work is slow, bursty, or independently recoverable, accept the request, persist a job, and publish an event. Return a job ID, not a fake promise that the work is already done.

**00:27–00:38 — Loop close**

Choose the boundary based on one question: does the caller need the result now?

## Production direction
- First frame: oversized hook, no intro card.
- CodeStudio: reveal the exact code excerpt during the middle section; keep it legible in portrait.
- DirectorCamera: meaningful reframing at least every three seconds.
- VectorTrace: animate the system boundary during the proof.
- SFX: restrained impact on the hook, two interface ticks on code reveals, low resolve at the loop.
- Captions: accurate English captions inside portrait-safe zones.

## Title
REST vs Event-Driven APIs: When to Stop Waiting

## Description
Synchronous REST and event-driven processing solve different problems. Choose based on latency, coupling, and recovery requirements.

## CTA
Follow HK Labs for practical AI engineering, systems architecture, automation, and code-driven video.

Native discovery: publish as a standalone idea; do not require context from the long-form.
