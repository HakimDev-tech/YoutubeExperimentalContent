# J09 — A Video Timeline Can Be a TypeScript Data Structure

**Classification:** Satellite 1 · Related Video: J08  
**Composition:** 2027-01-05-video-timeline-data-9x16  
**Format:** 1080×1920 · 60 FPS · 36-second target  
**Voice-over asset:** public/content/2027-01/W01/2027-01-05_video-timeline-data/voiceover.mp3

## Packaging

**Title:** Your Video Timeline Can Be Data  
**Alternative:** Stop Dragging Every Motion Graphic  
**Cover:** TypeScript scene data flowing into a rendered frame; text “TIMELINE = DATA”.

**Hook:** “What if your video timeline was just data?”

**Complete voice-over:**

“What if your video timeline was just data? In a frame-based workflow, you can describe a scene, its duration and its visual state in TypeScript. The renderer asks what should be visible at the current frame. That makes timing explicit and scenes easier to reuse. It doesn't make every edit faster—but for diagrams, code reveals and repeatable motion graphics, it gives you version control and reproducible structure. The full pipeline is in the related video. And what if your video timeline…”

**Description:**

Declarative, frame-based video is useful when your visuals are repeatable and code-driven. It is not the best workflow for every footage-heavy edit.

Full workflow: J08 Related Video.

#Remotion #TypeScript #VideoProduction

**CTA:** “Watch the full pipeline walkthrough.”

## Scene plan

| Time | Scene | Visual |
|---|---|---|
| 0–2s | Hook | Rendered frame + timeline manifest |
| 2–10s | Timeline data | Actual createDirectorTimeline API excerpt |
| 10–20s | Current frame | Local frame and progress visualisation |
| 20–36s | Trade-off | Good-fit use cases, limitations and J08 CTA |

## Accuracy constraints

- Use the real createDirectorTimeline and useDirectorTimeline API from this repository.
- Do not imply every edit becomes a simple data structure or becomes faster.
- The frame-state example is conceptual; it is not a claim that all video pixels are stored as data objects.
- No fake performance metrics or benchmark claims.

## Audio and publication checklist

- [ ] Record English VO and save as voiceover.mp3 in the matching public content directory.
- [ ] Verify the API excerpt against the current source before final capture.
- [ ] Keep the frame counter readable on mobile.
- [ ] Add J08 as the YouTube Related Video.
- [ ] Review the final loop at 1×.
- [ ] Schedule Tuesday 2027-01-05.
