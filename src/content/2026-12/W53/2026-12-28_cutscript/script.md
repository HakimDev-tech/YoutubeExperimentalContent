# J01 — How I Designed and Built CutScript

**Composition:** \`2026-12-28_cutscript-16x9\`  
**Format:** 1920×1080 · 60 FPS · target 6:20  
**Narration asset:** \`public/content/2026-12/W53/2026-12-28_cutscript/voiceover.mp3\`  
**Narration:** record the approved English voice-over below; the Remotion composition detects the asset and adjusts duration to its actual length.

## Voice-over

### 00:00–00:18 — Cold open
This is a raw tutorial recording. There are pauses between sentences, repeated takes, and moments where I stop to think. I don't want an automatic editor to decide the whole video for me. I want the boring first pass automated—and every cut still under my control. That's the problem I built CutScript to solve.

### 00:18–00:55 — The actual problem
Removing silence sounds simple until you try to do it without damaging speech. A quiet consonant can look like silence. A breath can be part of the performance. And a pause that feels long on a waveform might be intentional in the final edit. So the goal isn't to delete every low-volume moment. The goal is to identify candidate gaps, make the decisions visible, and let the editor review them before they become part of the timeline.

### 00:55–01:35 — Product boundary
CutScript is deliberately not a full video editor. It doesn't add B-roll, captions, transitions or music, and it doesn't render a finished MP4. It handles one narrow job: detect silence, let me inspect the proposed segments, and export an editable timeline that I can continue working on in my normal editor. Keeping that boundary small makes the product easier to understand—and makes its limitations explicit.

### 01:35–02:25 — Local-first architecture
The important architectural decision was to keep media analysis in the browser. The app uses browser media and audio capabilities to inspect the recording locally instead of sending the video to a CutScript processing server. That changes the product economics and the privacy model: there is no server-side video-rendering pipeline to maintain for this workflow. But local processing is not magic. The browser, available memory, codec support and device performance still matter. A large file can be uncomfortable to process even when the application isn't uploading it.

### 02:25–03:20 — Detection controls
Once a clip is loaded, CutScript builds an audio timeline and exposes the controls that affect the cut decisions. The threshold determines how quiet a signal must be before it is treated as silence. The implementation uses a dual-threshold hysteresis state machine: speech starts at the attack threshold and remains active until the signal falls below a release threshold four decibels lower. Minimum silence duration bridges short gaps, minimum speech duration filters tiny speech regions, and breathing padding preserves room around segment boundaries. The OBS/course, YouTube and podcast presets are starting points—not universal settings. A noisy room, a quiet speaker and a compressed microphone need different treatment.

### 03:20–04:10 — Review is a feature
Now the important part: review. The waveform distinguishes kept regions, padding and candidate cuts. I can preview the recording with Auto-Skip, listen to an individual segment, and exclude a segment manually. This is why I don't describe CutScript as a perfect automatic editor. The detector gives me a faster first pass. The human still decides whether the rhythm works and whether a word has been damaged.

### 04:10–05:10 — Export formats
When the cut list is ready, CutScript exports a timeline file. FCPXML is available for workflows such as DaVinci Resolve and Final Cut Pro. XMEML XML is provided for Premiere Pro and CapCut Desktop workflows. There is also CMX 3600 EDL for compatible editing systems. These files describe the edit; they are not the video itself. After importing, I may need to relink the original media and verify the frame rate and clip boundaries in the target editor. That handoff is intentional: the creative edit stays in the tool built for it.

### 05:10–05:48 — Product constraints and scope
The free workflow is limited to one clip up to five minutes. The Pro license is listed as a one-time thirty-nine-dollar purchase and unlocks longer clips and batch ZIP export. That is a product boundary, not a claim that every device can process unlimited media without limits. Browser memory and codecs still apply. I would rather state that constraint clearly than promise an unrealistic one-click workflow.

### 05:48–06:20 — Close and CTA
So the design principle behind CutScript is simple: automate the repetitive first pass, keep the decisions inspectable, and hand an editable timeline back to the editor. If you want to test it, use a short recording, adjust the silence settings, preview the skips and import the export into your editor. The link and source code are below. And if something breaks in your workflow, tell me exactly where.

## Scene plan

| Scene | Target duration | Visual execution | Audio direction |
|---|---:|---|---|
| 01 Hook | 18s | Illustrative waveform, immediate problem/result statement | Dry VO; no logo sting |
| 02 Problem | 37s | Speech / breath / candidate-gap comparison | Subtle ticks only if recorded |
| 03 Boundary | 40s | Does / does-not-do split | No music bed |
| 04 Local architecture | 50s | Media → browser → analysis → review; no cloud-upload arrow | Short transition accent optional |
| 05 Detection | 55s | Source-verified code excerpt + default controls | VO stays foreground |
| 06 Review | 50s | Illustrative review timeline; replace with real capture in final edit if available | Real UI sounds only |
| 07 Export | 60s | FCPXML, XMEML XML, EDL → NLE handoff | No compatibility guarantee |
| 08 Constraints / close | 70s | Current tier limits + CTA | Clean VO tail |

## Visual truth and capture requirements

- The waveform and diagrams in this composition are explicitly illustrative, not fabricated screenshots of the CutScript UI.
- Before final publication, record genuine screen captures for import, waveform review, Auto-Skip, segment audition/exclusion and export.
- Verify pricing, free-tier limits, export labels and supported editor workflows against the live product on recording day.
- Do not claim the export is a finished MP4, universal NLE compatibility, unlimited practical media size, or measured time savings.
- The code excerpt in Scene 05 is adapted from the current \`computeSegmentsForItem\` implementation in CutScript's \`index.html\`.

## Audio and render checklist

- [ ] Record the English VO in a quiet room; use a consistent mic distance and peak headroom.
- [ ] Save the approved narration as \`voiceover.mp3\` in the matching public content directory.
- [ ] Listen for pronunciation of FCPXML, XMEML, CMX 3600 EDL and hysteresis.
- [ ] Do not add a generic music bed; prioritize narration clarity.
- [ ] Add only real, synchronized UI clicks if separately recorded and licensed.
- [ ] Render a draft and inspect scene transitions, safe margins and text at 100%.
- [ ] Render the full master; watch at 1×, including the first and last 10 seconds.
- [ ] Verify the current product UI and all product claims before scheduling.

## Packaging

**Title:** How I Designed and Built CutScript  
**Alternatives:** I Built a Browser Tool to Remove Silence From Video · Building CutScript: Local Audio Analysis to Editable Timelines · Why CutScript Doesn't Render Your Video

**Description:**

Removing pauses from a tutorial recording is repetitive. Cutting too aggressively is worse: you can lose breaths, quiet consonants or the end of a word.

I built CutScript as a first-pass workflow: analyze audio locally in the browser, review the proposed segments, preview the skips, then export an editable timeline for a nonlinear editor.

In this walkthrough:
- Why the problem is narrower than “automatically edit my video”
- How local browser analysis shapes the product
- The controls that matter: threshold, minimum silence duration and padding
- Why proposed cuts remain reviewable
- Why the output is a timeline file—not a finished video
- Trade-offs around browser memory, media compatibility and NLE relinking

Try CutScript: https://cutscript.vercel.app/  
Source repository: https://github.com/HakimDev-tech/cutscript

CutScript is a first-pass editing utility, not a replacement for editorial judgment. Verify the imported timeline in your target editor.

#WebDevelopment #ProductEngineering #VideoEditing

**Pinned comment:** What part of editing a talking-head recording costs you the most time: finding pauses, reviewing cuts, relinking media or polishing the final rhythm? CutScript: https://cutscript.vercel.app/

**Thumbnail:** 1280×720. Use a real CutScript waveform capture on the left and a real export/NLE timeline capture on the right. Text: “CUT THE DEAD AIR”. Small label: “LOCAL • EDITABLE”. No fake metrics or logo-only thumbnail.
