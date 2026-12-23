# Make AI Output Deterministic with Zod

**HK Labs · Satellite 2 · Thursday · 9:16 · 60 FPS · Target: 38s**

## Voice-over script

**00:00–00:02 — Custom hook**

VALID JSON CAN STILL BREAK PRODUCTION.

**00:02–00:11 — Mechanism**

Validate every model response before application code trusts its shape or values.

**00:11–00:27 — Proof / implementation**

A model can return valid JSON with the wrong fields, invalid values, or a dangerous action. Define a Zod schema, parse at runtime, handle validation failure explicitly, and validate again at the tool boundary. Never treat a prompt as a type system.

**00:27–00:38 — Loop close**

The reliable boundary is simple: validate every model response.

## Production direction
- First frame: oversized hook, no intro card.
- CodeStudio: reveal the exact code excerpt during the middle section; keep it legible in portrait.
- DirectorCamera: meaningful reframing at least every three seconds.
- VectorTrace: animate the system boundary during the proof.
- SFX: restrained impact on the hook, two interface ticks on code reveals, low resolve at the loop.
- Captions: accurate English captions inside portrait-safe zones.

## Title
Make AI Output Deterministic with Zod

## Description
Structured output is not a security or correctness guarantee. Parse it at runtime, handle invalid output, and validate tool arguments at execution boundaries.

## CTA
Follow HK Labs for practical AI engineering, systems architecture, automation, and code-driven video.

Related Video: attach the Monday Episode 01 in YouTube Studio.
