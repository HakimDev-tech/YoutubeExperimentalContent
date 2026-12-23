# J02 — The One Setting That Stops Silence Detection From Cutting Every Pause

**Classification:** Satellite 1 · Related Video: J01  
**Composition:** \`2026-12-29-min-silence-duration-9x16\`  
**Format:** 1080×1920 · 60 FPS · 32-second target  
**Voice-over asset:** \`public/content/2026-12/W53/2026-12-29_min-silence-duration/voiceover.mp3\`

## Packaging

**Title:** Stop Cutting Every Tiny Pause  
**Alternative:** The Silence Setting Most Editors Ignore  
**Cover:** waveform with a short gap left untouched and a longer gap marked; text “MIN DURATION”.

**Hook (0–2s):** “Your silence detector is probably cutting too much.”

**Complete voice-over:**

“Your silence detector is probably cutting too much. The problem isn't always the volume threshold. It's the minimum silence duration. A tiny gap between words shouldn't automatically become an edit. In CutScript, this control tells the detector how long a quiet region must last before it becomes a silence candidate. Raise it, and short pauses stay intact. Lower it, and more gaps become candidates—but you may create edits you don't want. There is no universal setting. Start with your actual recording, then preview every cut. The full build walkthrough is linked here.”

**Loop:** End with “And that's why your silence detector is probably cutting too much.” The opening starts with the same clause.

**Description:**

Silence threshold alone is not enough. Minimum silence duration helps distinguish tiny speech gaps from longer pauses. The right value depends on the recording—preview the result before exporting.

Full build: J01 Related Video.  
Try CutScript: https://cutscript.vercel.app/

**CTA:** “Watch the full build walkthrough for the complete review-to-export workflow.”

## Scene and motion plan

| Time | Scene | Visual |
|---|---|---|
| 0–2s | Hook | Large hook text over waveform; no logo intro |
| 2–8s | Minimum duration | Contrast an illustrative 180 ms gap with an 820 ms gap against the 400 ms default |
| 8–16s | Control | Slider range 150–2,000 ms; show current default and actual preset values |
| 16–32s | Trade-off | Lower vs higher duration, preview reminder, J01 Related Video CTA and loop line |

## Source verification

Values are taken from CutScript \`index.html\`: current state default 400 ms; slider range 150–2,000 ms; presets 450 ms (course), 250 ms (YouTube), 500 ms (podcast). The segmentation logic bridges silent gaps shorter than the configured minimum. The illustrated gap durations are examples, not measured product output.

The diagrams are not screenshots of the product. If replacing them with UI footage, capture the real slider and waveform from the current app build.

## Audio and publication checklist

- [ ] Record English VO; save as \`voiceover.mp3\` in the matching public content folder.
- [ ] Confirm “minimum silence duration” is pronounced clearly.
- [ ] Keep the hook in the first frame; no intro.
- [ ] Ensure the 9:16 text stays within mobile-safe margins.
- [ ] Add J01 as the YouTube Related Video.
- [ ] Verify the live control range and preset values before publication.
- [ ] Watch the final render at 1× and check the loop transition.
- [ ] Schedule Tuesday 2026-12-29.
