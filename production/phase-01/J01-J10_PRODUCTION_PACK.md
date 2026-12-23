# HK Labs — Phase 01 Production Pack (J01–J10)

**Channel:** HK Labs · English only · Systems & Product Engineering  
**Production window:** 2026-12-28 to 2027-01-06  
**Cadence:** one publication per day. J01 and J08 are long-form; the other eight are Shorts.  
**Technical source of truth:** https://github.com/HakimDev-tech/cutscript and https://cutscript.vercel.app/

> Production status: scripts and creative direction are prepared from repository inspection. Actual screen captures, final product-state checks, renders, captions and YouTube scheduling remain production tasks. Do not claim these have been completed.

## 1. CutScript verified product facts

Use this fact sheet when recording. The shipped code and UI take precedence over the script if they change.

- CutScript is a browser-based silence-detection workflow. Media analysis is performed locally in the browser; the recording is not uploaded to a CutScript server for analysis.
- The app uses browser audio/media APIs, including Web Audio decoding and RMS-based audio analysis. The source contains a chunked WAV scan path and a streaming scan path. Do not promise that every codec, file size or device will work.
- The UI supports importing one or more audio/video clips, a batch queue, waveform/timeline review, kept segments, segment audition/exclusion, Auto-Skip preview and synchronized video preview.
- Adjustable controls include silence threshold, minimum silence duration, breathing padding and an anti-click filter. Presets include OBS/Course, YouTube and Podcast. Auto-Calibrate is present in the UI.
- Export choices are FCPXML v1.9, XMEML v5 XML and CMX 3600 EDL. These are edit-decision/timeline files, not finished videos. The user continues editing in a nonlinear editor and may need to relink source media.
- The interface positions FCPXML for DaVinci Resolve / Final Cut Pro and XMEML XML for Premiere Pro / CapCut Desktop workflows. Verify the target editor/version; never promise universal compatibility.
- Free tier: one clip at a time, up to five minutes. Pro is listed as a one-time $39 license, unlocking longer clips and batch ZIP export. The app has a Whop checkout and a license-verification endpoint.
- Browser memory, codecs and device capabilities still affect practical file handling. Do not call the product “zero RAM” or claim unlimited practical file size.
- The product does not render a finished MP4. It exports an editable timeline description.
- Do not invent time-saved figures, benchmarks, users, testimonials, conversion rates or market validation. Any measurement shown must be captured from the exact sample and labelled as such.

**Safe language:** “local browser analysis”, “editable timeline export”, “review every proposed cut”, “first-pass silence detection”.  
**Avoid:** “perfect silence removal”, “never cuts a word”, “works with every file”, “instant on any device”, “one-click finished video”.

---

# J01 — Monday 2026-12-28

**Remotion implementation:** [`src/content/2026-12/W53/2026-12-28_cutscript/`](../../src/content/2026-12/W53/2026-12-28_cutscript/) · Composition ID: `2026-12-28-cutscript-16x9` · Narration asset: `public/content/2026-12/W53/2026-12-28_cutscript/voiceover.mp3` (recording still required).
## Long-form 01: How I Designed and Built CutScript

**Format:** 16:9 · target 5–8 minutes  
**Audience:** creators, educators and developers editing talking-head/tutorial recordings.  
**Promise:** show how a narrow editing pain became a local-first workflow with reviewable cuts and editable NLE exports.

### Packaging

**Primary title:** How I Designed and Built CutScript  
**Alternatives:**  
- I Built a Browser Tool to Remove Silence From Video  
- Building CutScript: Local Audio Analysis to Editable Timelines  
- Why CutScript Doesn't Render Your Video

**Thumbnail:** actual waveform with a long silence gap on the left; actual editable timeline/export UI on the right. Large text: “CUT THE DEAD AIR”. Small label: “LOCAL • EDITABLE”. 1280×720. No fake metric, no logo-only thumbnail.

**Description:**
> Removing pauses from a tutorial recording is repetitive. Cutting too aggressively is worse: you can lose breaths, quiet consonants or the end of a word.
>
> I built CutScript as a first-pass workflow: analyze audio locally in the browser, review the proposed segments, preview the skips, then export an editable timeline for a nonlinear editor.
>
> In this walkthrough:
> - Why the problem is narrower than “automatically edit my video”
> - How local browser analysis shapes the product
> - The controls that matter: threshold, minimum silence duration and padding
> - Why proposed cuts remain reviewable
> - Why the output is a timeline file—not a finished video
> - Trade-offs around browser memory, media compatibility and NLE relinking
>
> Try CutScript: https://cutscript.vercel.app/  
> Source repository: https://github.com/HakimDev-tech/cutscript
>
> CutScript is a first-pass editing utility, not a replacement for editorial judgment. Verify the imported timeline in your target editor.
>
> #WebDevelopment #ProductEngineering #VideoEditing

**Pinned comment:**  
“What part of editing a talking-head recording costs you the most time: finding pauses, reviewing cuts, relinking media or polishing the final rhythm? CutScript: https://cutscript.vercel.app/”

**CTA:** “If you want to test the workflow on your own recording, open CutScript from the link below. Start with a short sample, review every cut, and tell me where the workflow breaks.”

### Complete English voice-over script (approx. 6 minutes)

**[00:00–00:18 | Cold open — result first]**  
“This is a raw tutorial recording. There are pauses between sentences, repeated takes, and moments where I stop to think. I don't want an automatic editor to decide the whole video for me. I want the boring first pass automated—and every cut still under my control. That's the problem I built CutScript to solve.”

**[00:18–00:55 | The actual problem]**  
“Removing silence sounds simple until you try to do it without damaging speech. A quiet consonant can look like silence. A breath can be part of the performance. And a pause that feels long on a waveform might be intentional in the final edit. So the goal isn't to delete every low-volume moment. The goal is to identify candidate gaps, make the decisions visible, and let the editor review them before they become part of the timeline.”

**[00:55–01:35 | Product boundary]**  
“CutScript is deliberately not a full video editor. It doesn't add B-roll, captions, transitions or music, and it doesn't render a finished MP4. It handles one narrow job: detect silence, let me inspect the proposed segments, and export an editable timeline that I can continue working on in my normal editor. Keeping that boundary small makes the product easier to understand—and makes its limitations explicit.”

**[01:35–02:25 | Local-first architecture]**  
“The important architectural decision was to keep media analysis in the browser. The app uses browser media and audio capabilities to inspect the recording locally instead of sending the video to a CutScript processing server. That changes the product economics and the privacy model: there is no server-side video-rendering pipeline to maintain for this workflow. But local processing is not magic. The browser, available memory, codec support and device performance still matter. A large file can be uncomfortable to process even when the application isn't uploading it.”

**[02:25–03:20 | Detection controls]**  
“Once a clip is loaded, CutScript builds an audio timeline and exposes the controls that affect the cut decisions. The threshold determines how quiet a signal must be before it is treated as silence. Minimum silence duration prevents every tiny gap from becoming a cut. Padding keeps a little room around speech boundaries. There is also an anti-click filter for short keyboard or mouse sounds. The app includes presets for OBS or course recordings, YouTube and podcasts, but presets are starting points—not universal settings. A noisy room, a quiet speaker and a compressed microphone need different treatment.”

**[03:20–04:10 | Review is a feature]**  
“Now the important part: review. The waveform distinguishes kept regions, padding and candidate cuts. I can preview the recording with Auto-Skip, listen to an individual segment, and exclude a segment manually. This is why I don't describe CutScript as a perfect automatic editor. The detector gives me a faster first pass. The human still decides whether the rhythm works and whether a word has been damaged.”

**[04:10–05:10 | Export formats]**  
“When the cut list is ready, CutScript exports a timeline file. FCPXML is available for workflows such as DaVinci Resolve and Final Cut Pro. XMEML XML is provided for Premiere Pro and CapCut Desktop workflows. There is also CMX 3600 EDL for compatible editing systems. These files describe the edit; they are not the video itself. After importing, I may need to relink the original media and verify the frame rate and clip boundaries in the target editor. That handoff is intentional: the creative edit stays in the tool built for it.”

**[05:10–05:48 | Product constraints and scope]**  
“The free workflow is limited to one clip up to five minutes. The Pro license is listed as a one-time thirty-nine-dollar purchase and unlocks longer clips and batch ZIP export. That is a product boundary, not a claim that every device can process unlimited media without limits. Browser memory and codecs still apply. I would rather state that constraint clearly than promise an unrealistic one-click workflow.”

**[05:48–06:20 | Close + CTA]**  
“So the design principle behind CutScript is simple: automate the repetitive first pass, keep the decisions inspectable, and hand an editable timeline back to the editor. If you want to test it, use a short recording, adjust the silence settings, preview the skips and import the export into your editor. The link and source code are below. And if something breaks in your workflow, tell me exactly where.”

### Storyboard and asset list

| Time | Visual | Asset / execution |
|---|---|---|
| 00:00–00:18 | Raw waveform → proposed cut preview | Self-recorded sample with pauses; real app capture |
| 00:18–00:55 | Speech, silence and breath regions | Controlled voice sample; annotate waveform |
| 00:55–01:35 | Detect → Review → Export | Simple animated product-boundary diagram |
| 01:35–02:25 | Browser-local processing | Browser/file/audio analysis diagram; no cloud-upload arrow |
| 02:25–03:20 | Actual controls and presets | Capture threshold, minimum duration, padding, anti-click and presets |
| 03:20–04:10 | Waveform and segment review | Capture Auto-Skip, audition and exclusion control |
| 04:10–05:10 | Three export choices | Capture FCPXML, XMEML XML and EDL panel; show a real NLE import if verified |
| 05:10–05:48 | Free / Pro boundaries | Capture current pricing UI; verify before recording |
| 05:48–06:20 | Import → Review → Export → NLE | Fast recap using actual UI |

**Required assets:** raw sample recording; app import capture; waveform review capture; Auto-Skip capture; export panel capture; optional verified NLE import; self-recorded WAV; product-boundary diagram; editable 1280×720 thumbnail source.

**Audio:** clean dry voice-over; subtle UI clicks only for real interactions. No generic cinematic music bed.

**Recording checklist**
- [ ] Use a self-recorded sample with a clear pause and a quiet speech boundary.
- [ ] Record the product version/date and repository commit in production notes.
- [ ] Verify that local analysis wording matches the shipped workflow.
- [ ] Do not claim universal codec support or unlimited practical file size.
- [ ] Verify a target NLE import or show the exported file without promising compatibility.
- [ ] Recheck the free-tier and Pro labels in the live UI before recording.
- [ ] Keep the final narration between 5 and 8 minutes; remove repetition rather than speeding it up.

**Publication checklist**
- [ ] Title, description and thumbnail match the actual footage.
- [ ] Add chapters from final edit timecodes.
- [ ] Review captions for FCPXML, XMEML, CMX 3600 EDL, threshold and padding.
- [ ] Test product and source links.
- [ ] Add relevant end screen when a related video exists.
- [ ] Watch the entire render at 1×, including first and last 10 seconds.
- [ ] Schedule Monday 2026-12-28.

---

# J02 — Tuesday 2026-12-29

**Remotion implementation:** [`src/content/2026-12/W53/2026-12-29_min-silence-duration/`](../../src/content/2026-12/W53/2026-12-29_min-silence-duration/) · Composition ID: `2026-12-29-min-silence-duration-9x16` · Narration asset: `public/content/2026-12/W53/2026-12-29_min-silence-duration/voiceover.mp3` (recording still required).
## Satellite 1: The One Setting That Stops Silence Detection From Cutting Every Pause

**Format:** 9:16 · 25–35 seconds · **Related Video:** J01  
**Title:** Stop Cutting Every Tiny Pause  
**Alternative:** The Silence Setting Most Editors Ignore  
**Cover:** waveform with a short gap left untouched and a longer gap marked; text “MIN DURATION”.

**Hook (0–2s):** “Your silence detector is probably cutting too much.”

**Complete script:**  
“Your silence detector is probably cutting too much. The problem isn't always the volume threshold. It's the minimum silence duration. A tiny gap between words shouldn't automatically become an edit. In CutScript, this control tells the detector how long a quiet region must last before it becomes a silence candidate. Raise it, and short pauses stay intact. Lower it, and more gaps become candidates—but you may create edits you don't want. There is no universal setting. Start with your actual recording, then preview every cut. The full build walkthrough is linked here.”

**Loop line:** “And that's why your silence detector…” → opening.  
**Description:**  
“Silence threshold alone is not enough. Minimum silence duration helps distinguish tiny speech gaps from longer pauses. The right value depends on the recording—preview the result before exporting. Full build: J01 Related Video. Try CutScript: https://cutscript.vercel.app/”  
**CTA:** “Watch the full build walkthrough for the complete review-to-export workflow.”  
**Assets:** actual min-duration slider; waveform with two example gaps; before/after candidate view.  
**Shot plan:** 0–2s waveform overload; 2–7s short gap highlight; 7–15s slider; 15–25s preview; 25–32s CTA.  
**Checklist:** [ ] custom hook [ ] real UI [ ] no universal recommended value [ ] J01 Related Video set [ ] captions checked [ ] schedule 2026-12-29.

---

# J03 — Wednesday 2026-12-30

**Remotion implementation:** [`src/content/2026-12/W53/2026-12-30-feature-is-not-product/`](../../src/content/2026-12/W53/2026-12-30-feature-is-not-product/) · Composition ID: `2026-12-30-feature-is-not-product-9x16` · Narration asset: `public/content/2026-12/W53/2026-12-30-feature-is-not-product/voiceover.mp3` (recording still required).
## Native 1: A Feature Is Not a Product

**Format:** 9:16 · 25–35 seconds · standalone Native  
**Title:** A Feature Is Not a Product  
**Alternative:** Stop Building Features Nobody Needs  
**Cover:** “Feature: detect silence” versus “Outcome: review and continue editing”; text “FEATURE ≠ PRODUCT”.

**Hook:** “A feature can work perfectly and still be useless.”

**Complete script:**  
“A feature can work perfectly and still be useless. Imagine a tool that detects silence with impressive precision—but gives you no way to review the cuts, adjust the result, or use it in your existing workflow. The detection works. The product doesn't solve the whole job. A product is not a list of capabilities. It's a path from a user's problem to an outcome they can actually use. When you build your next feature, ask one question: what can the user do after this that they couldn't do before?”

**Loop line:** “And that's how a feature can…”  
**Description:** “A working feature is only one step in a useful workflow. Build around the user's outcome, not the feature checklist. #ProductEngineering #BuildInPublic #SoftwareDevelopment”  
**CTA:** “Comment with one feature you shipped that didn't solve the real workflow.”  
**Assets:** feature tile, missing workflow steps, completed outcome path; brief real CutScript UI example only.  
**Shot plan:** 0–2s statement; 2–8s feature tile; 8–16s missing steps; 16–25s outcome path; 25–32s CTA.  
**Checklist:** [ ] standalone [ ] no invented user feedback [ ] mobile captions [ ] no Related Video needed [ ] schedule 2026-12-30.

---

# J04 — Thursday 2026-12-31

**Remotion implementation:** [`src/content/2026-12/W53/2026-12-31-review-proposed-cuts/`](../../src/content/2026-12/W53/2026-12-31-review-proposed-cuts/) · Composition ID: `2026-12-31-review-proposed-cuts-9x16` · Narration asset: `public/content/2026-12/W53/2026-12-31_review-proposed-cuts/voiceover.mp3` (recording still required).
## Satellite 2: Why CutScript Lets You Review Every Proposed Cut

**Format:** 9:16 · 25–40 seconds · **Related Video:** J01  
**Title:** Never Trust an Automatic Cut Blindly  
**Alternative:** Why I Made Every Cut Reviewable  
**Cover:** actual segment control beside a highlighted speech boundary; text “REVIEW FIRST”.

**Hook:** “A quiet sound is not always dead air.”

**Complete script:**  
“A quiet sound is not always dead air. It could be a breath, a soft consonant, or the end of a word. That's why CutScript doesn't treat silence detection as the final edit. The waveform shows the proposed regions. Auto-Skip lets you hear the pacing, and you can audition or exclude individual segments before exporting. The detector accelerates the first pass. You still own the edit. That's the difference between automation and handing over creative control.”

**Loop line:** “Because a quiet sound…”  
**Description:** “Automatic silence detection is a suggestion, not editorial judgment. Review the waveform and preview the skips before exporting an editable timeline. Full build: J01 Related Video. Try CutScript: https://cutscript.vercel.app/”  
**CTA:** “The full product walkthrough is linked as the Related Video.”  
**Assets:** real waveform, segment audition, exclusion control, Auto-Skip playback.  
**Shot plan:** 0–2s quiet word ending; 2–9s waveform; 9–17s Auto-Skip; 17–26s segment exclusion; 26–35s recap.  
**Checklist:** [ ] genuine quiet speech example [ ] never claim detector cannot cut words [ ] actual UI [ ] J01 Related Video set [ ] schedule 2026-12-31.

---

# J05 — Friday 2027-01-01

**Remotion implementation:** [`src/content/2027-01/W53/2027-01-01_mvp-missing-features/`](../../src/content/2027-01/W53/2027-01-01_mvp-missing-features/) · Composition ID: `2027-01-01-mvp-missing-features-9x16` · Narration asset: `public/content/2027-01/W53/2027-01-01_mvp-missing-features/voiceover.mp3` (recording still required).
## Native 2: Your MVP Should Have a Deliberate Missing-Features List

**Format:** 9:16 · 25–40 seconds · standalone Native  
**Title:** Your MVP Needs a Missing-Features List  
**Alternative:** The Best MVP Decision Is What You Don't Build  
**Cover:** feature list with several items crossed out; text “NOT IN V1”.

**Hook:** “Your MVP is defined by what you refuse to build.”

**Complete script:**  
“Your MVP is defined by what you refuse to build. If the core promise is helping someone remove long pauses, you don't automatically need a full timeline editor, a cloud rendering farm, collaboration, templates and an AI assistant. Every extra feature adds implementation, testing and support cost. Write down the smallest workflow that delivers the promised outcome. Then write a second list: what is deliberately out of scope. That list is not a weakness. It's how you protect the product from becoming five unfinished products.”

**Loop line:** “And your MVP is defined…”  
**Description:** “Scope is a product decision. Define the core user outcome, then make the exclusions explicit. #MVP #ProductDevelopment #IndieHacking”  
**CTA:** “Write one feature you're deliberately excluding from your MVP.”  
**Assets:** animated scope board, core workflow card, “not now” list. These are generic examples, not claims about CutScript's roadmap.  
**Shot plan:** 0–2s hook; 2–10s feature overload; 10–20s core workflow; 20–30s exclusions; 30–36s CTA.  
**Checklist:** [ ] standalone [ ] examples not presented as roadmap facts [ ] mobile captions [ ] schedule 2027-01-01.

---

# J06 — Saturday 2027-01-02

**Remotion implementation:** [`src/content/2027-01/W53/2027-01-02-timeline-not-video/`](../../src/content/2027-01/W53/2027-01-02-timeline-not-video/) · Composition ID: `2027-01-02-timeline-not-video-9x16` · Narration asset: `public/content/2027-01/W53/2027-01-02-timeline-not-video/voiceover.mp3` (recording still required).
## Satellite 3: Why CutScript Exports a Timeline Instead of a Finished Video

**Format:** 9:16 · 25–40 seconds · **Related Video:** J01  
**Title:** Why This Tool Doesn't Render Your Video  
**Alternative:** An Editable Timeline Beats a Locked MP4  
**Cover:** export file types flowing into an NLE timeline; text “EDITABLE, NOT RENDERED”.

**Hook:** “Why build another video editor?”

**Complete script:**  
“Why build another video editor? CutScript doesn't. It focuses on the repetitive first pass: detect long pauses, review the proposed cuts, and export an edit decision timeline. You can export FCPXML, XMEML XML or CMX 3600 EDL, then continue the creative edit in a compatible nonlinear editor. That means you keep control of B-roll, captions, sound design and final rendering. The trade-off is that you still need to import the timeline and, when necessary, relink the original media.”

**Loop line:** “And that's why I didn't build…”  
**Description:** “CutScript exports editable timeline data—not a finished MP4. Import the file into a compatible NLE, verify the cuts and continue editing there. Full build: J01 Related Video. Try it: https://cutscript.vercel.app/”  
**CTA:** “Watch the full build to see the complete handoff.”  
**Assets:** real export dropdown, generated files, verified NLE import if available.  
**Shot plan:** 0–2s question; 2–10s detect/review; 10–20s formats; 20–30s NLE timeline; 30–38s relink caveat and CTA.  
**Checklist:** [ ] no universal import promise [ ] show real formats [ ] explain relink/frame-rate check [ ] J01 Related Video [ ] schedule 2027-01-02.

---

# J07 — Sunday 2027-01-03

**Remotion implementation:** [`src/content/2027-01/W53/2027-01-03-validate-before-code/`](../../src/content/2027-01/W53/2027-01-03-validate-before-code/) · Composition ID: `2027-01-03-validate-before-code-9x16` · Narration asset: `public/content/2027-01/W53/2027-01-03_validate-before-code/voiceover.mp3` (recording still required).
## Native 3: Validate a SaaS Problem Before You Write the First Line of Code

**Format:** 9:16 · 30–40 seconds · standalone Native  
**Title:** Validate the Problem Before You Build the SaaS  
**Alternative:** Don't Start Your SaaS With Code  
**Cover:** code editor in background, interview notes foreground; text “PROBLEM FIRST”.

**Hook:** “Before you build your SaaS, find someone already doing the workaround.”

**Complete script:**  
“Before you build your SaaS, find someone already doing the workaround. Ask what they do today, how often the problem happens, what it costs them, and what they've already tried. Don't ask, ‘Would you use my idea?’ People are polite, and hypothetical interest is weak evidence. Watch the current workflow if you can. Then test the smallest version that removes one painful step. Code is not validation. A real change in someone's behaviour is much stronger evidence.”

**Loop line:** “And before you build your SaaS…”  
**Description:** “Validate existing behaviour, not hypothetical enthusiasm. Interview people about their current workaround and test one small outcome. #SaaS #Startup #ProductValidation”  
**CTA:** “Try the four questions in your next user interview.”  
**Assets:** interview question cards; workflow observation notes; hypothesis → test → evidence diagram. No fabricated quotes or market numbers.  
**Shot plan:** 0–2s hook; 2–10s hypothetical question crossed out; 10–22s four questions; 22–32s behaviour evidence; 32–38s CTA.  
**Checklist:** [ ] no implied CutScript market validation [ ] no fake quotes/numbers [ ] captions checked [ ] schedule 2027-01-03.

---

# J08 — Monday 2027-01-04

**Remotion implementation:** [`src/content/2027-01/W01/2027-01-04_remotion-threejs/`](../../src/content/2027-01/W01/2027-01-04_remotion-threejs/) · Composition ID: `2027-01-04-remotion-threejs-16x9` · Narration asset: `public/content/2027-01/W01/2027-01-04_remotion-threejs/voiceover.mp3` (recording still required).
## Long-form 02: Why I Replaced Video Editors With TypeScript (Remotion + Three.js)

**Format:** 16:9 · target 5–8 minutes  
**Promise:** show when code-driven video is useful, how the HK Labs pipeline is structured, and where the added complexity is not worth it.

### Packaging

**Primary title:** Why I Replaced Video Editors With TypeScript (Remotion + Three.js)  
**Alternatives:**  
- I Build Technical Videos With Code. Here's the Pipeline.  
- Remotion + Three.js: A Code-Driven Video Workflow  
- Why I Use TypeScript for Technical Motion Graphics

**Thumbnail:** split between a conventional timeline and a TypeScript scene preview; text “VIDEO AS CODE”. This refers to the repeatable motion-graphics workflow, not a claim that every editor has been removed from all work.

**Description:**
> I wanted a repeatable way to produce technical videos with precise timing, reusable visual components and code-level control. So I built a Remotion-based production workflow in TypeScript, with Three.js available for scenes that benefit from 3D.
>
> In this walkthrough:
> - Why frame-based composition helps make timing explicit
> - How episode-specific scenes are organized
> - Where React components and TypeScript improve reuse
> - When a 2.5D camera or 3D scene actually adds explanatory value
> - The trade-offs: render time, asset preparation, debugging and maintenance
>
> This is not a claim that code is better for every video. Talking-head footage, documentary edits and fast social cuts can still be easier in a conventional editor.
>
> Production repository: https://github.com/HakimDev-tech/YoutubeExperimentalContent
>
> #Remotion #TypeScript #ThreeJS #CreativeCoding

**Pinned comment:**  
“What would you automate in your video workflow: captions, motion graphics, diagrams, versioning or rendering? I'm interested in repeatable workflows—not replacing creative judgment with code.”

**CTA:** “If you build technical content and want reproducible scenes, inspect the production repository. The description has the link.”

### Complete English voice-over script (approx. 6 minutes)

**[00:00–00:18 | Cold open]**  
“This animation is not a screen recording. The timeline, code panels and camera moves are rendered from a TypeScript project. That gives me something a traditional editing workflow can make harder: precise, reusable and reproducible technical visuals. But it also creates a new engineering problem.”

**[00:18–00:58 | Why code]**  
“Technical videos often contain the same visual patterns: a code excerpt, a diagram, a data flow, a terminal, a camera move and a transition between them. If I build every one of those manually, small changes become repetitive. If the code changes, I want the visual explanation to be easy to update. So I moved the motion-graphics layer into code. The goal isn't to replace every editing tool. It's to make the technical parts of production behave more like software.”

**[00:58–01:48 | Frame-based rendering]**  
“The foundation is Remotion. A video is represented as React components rendered at specific frames. Instead of saying, ‘start this animation after I drag the clip here’, I can define the scene in code and derive its state from the current frame. That makes timing explicit. It also makes a scene reproducible: the same composition and frame should produce the same visual state. This is especially useful for diagrams, code reveals and data-driven motion.”

**[01:48–02:40 | Episode architecture]**  
“I keep shared production primitives separate from episode-specific content. The shared layer contains reusable building blocks. An episode folder contains its own composition, scenes, schema and script. That separation matters because a new video should not require rewriting the production engine. It also makes an episode easier to inspect, revise and render independently. The trade-off is that abstractions need discipline. A component that is too generic can become harder to use than a one-off scene.”

**[02:40–03:35 | Code and camera]**  
“For code explanations, a focused code panel is more useful than a full desktop recording. I can reveal a few lines, highlight the relevant section and show a diff when the change itself is the story. For diagrams, I can animate the path between components so the viewer sees what moves and where it goes. A camera rig can reframe the scene and create depth without turning every shot into a 3D spectacle. The rule is simple: if the motion doesn't clarify the idea, remove it.”

**[03:35–04:25 | Where Three.js helps]**  
“Three.js is available for scenes that genuinely benefit from spatial relationships—layers, objects, depth or a system that is easier to understand from multiple angles. But 3D is not automatically better. A simple HTML layout is faster to build, easier to read and often more accessible. A 3D scene adds asset work, rendering complexity and another set of failure modes. I use it when the spatial model explains something that a flat diagram cannot explain as clearly.”

**[04:25–05:25 | Trade-offs]**  
“Code-driven video has real costs. You need to write and maintain components, debug frame timing, manage fonts and assets, and wait for renders. A small change can trigger a full render. Visual iteration can be slower than dragging a clip in a conventional editor, especially for footage-heavy content. This pipeline is strongest when the video contains repeatable motion graphics, code and diagrams. It is weaker when the story depends on lots of live footage, spontaneous performance or fast editorial intuition.”

**[05:25–06:10 | Reproducibility and QA]**  
“The benefit is control. I can version the scene, review the source, reproduce a frame and make a deliberate change without manually rebuilding every visual. But a successful render is not the same as a good video. I still need to watch the result at normal speed, check the narration sync, inspect mobile readability and remove motion that distracts from the explanation.”

**[06:10–06:35 | Close + CTA]**  
“So I didn't replace every video editor. I moved the repeatable technical visuals into TypeScript because that part benefits from code. If you want to inspect the workflow, the production repository is linked below. The important question isn't whether you can make a video with code. It's whether code makes your specific production problem easier to maintain.”

### Storyboard and assets

| Time | Visual | Asset / execution |
|---|---|---|
| 00:00–00:18 | Rendered technical scene beside its source | Actual rendered frame and matching source excerpt |
| 00:18–00:58 | Manual timeline vs reusable scene components | Conceptual comparison, clearly labelled |
| 00:58–01:48 | Frame number → component state → rendered frame | Real Remotion source from repository |
| 01:48–02:40 | Repository structure | Actual src/content, src/engine and src/design-system tree |
| 02:40–03:35 | Code focus and data-flow animation | Existing CodeStudio and VectorTrace where they clarify |
| 03:35–04:25 | Flat diagram vs 3D scene | One genuine 3D example and a simpler 2D equivalent |
| 04:25–05:25 | Trade-off board | Render time, asset prep, maintenance, footage-heavy weakness |
| 05:25–06:10 | QA and render preview | Actual preview and normal-speed playback review |
| 06:10–06:35 | Repository and rendered output | Real repository link and final scene |

**Required assets:** Remotion preview; one real scene source excerpt; repository tree capture; DirectorCamera demo; CodeStudio demo; VectorTrace demo; one genuine Three.js scene; render QA capture; editable 1280×720 thumbnail.

**Recording checklist**
- [ ] Inspect current repository state before capture; do not assume every primitive is used in every episode.
- [ ] Use real source files and current composition, not mock code.
- [ ] Explain frame-based scene state without claiming pixel-identical output across all GPUs/environments.
- [ ] Distinguish Remotion rendering from Three.js scene content.
- [ ] Do not claim the workflow is faster unless measured.
- [ ] Show one case where a conventional editor is the better tool.

**Publication checklist**
- [ ] 5–8 minute final cut; no channel intro.
- [ ] Chapters from final timecodes.
- [ ] Test repository link.
- [ ] Review captions for Remotion, Three.js, TypeScript and component names.
- [ ] Review full render at 1× and mobile-sized preview.
- [ ] Schedule Monday 2027-01-04.

---

# J09 — Tuesday 2027-01-05

**Remotion implementation:** [`src/content/2027-01/W01/2027-01-05-video-timeline-data/`](../../src/content/2027-01/W01/2027-01-05-video-timeline-data/) · Composition ID: `2027-01-05-video-timeline-data-9x16` · Narration asset: `public/content/2027-01/W01/2027-01-05_video-timeline-data/voiceover.mp3` (recording still required).
## Satellite 1: A Video Timeline Can Be a TypeScript Data Structure

**Format:** 9:16 · 25–40 seconds · **Related Video:** J08  
**Title:** Your Video Timeline Can Be Data  
**Alternative:** Stop Dragging Every Motion Graphic  
**Cover:** TypeScript scene data flowing into a rendered frame; text “TIMELINE = DATA”.

**Hook:** “What if your video timeline was just data?”

**Complete script:**  
“What if your video timeline was just data? In a frame-based workflow, you can describe a scene, its duration and its visual state in TypeScript. The renderer asks what should be visible at the current frame. That makes timing explicit and scenes easier to reuse. It doesn't make every edit faster—but for diagrams, code reveals and repeatable motion graphics, it gives you version control and reproducible structure. The full pipeline is in the related video.”

**Loop line:** “And what if your video timeline…”  
**Description:** “Declarative, frame-based video is useful when your visuals are repeatable and code-driven. It is not the best workflow for every footage-heavy edit. Full workflow: J08 Related Video. #Remotion #TypeScript #VideoProduction”  
**CTA:** “Watch the full pipeline walkthrough.”  
**Assets:** actual timeline/composition source; current-frame indicator; render preview.  
**Shot plan:** 0–2s rendered frame; 2–10s code data; 10–20s frame counter; 20–30s scene state at another frame; 30–36s CTA.  
**Checklist:** [ ] code from repo [ ] no claim all edits become simple data [ ] J08 Related Video set [ ] schedule 2027-01-05.

---

# J10 — Wednesday 2027-01-06

**Remotion implementation:** [`src/content/2027-01/W01/2027-01-06-deterministic-rendering/`](../../src/content/2027-01/W01/2027-01-06-deterministic-rendering/) · Composition ID: `2027-01-06-deterministic-rendering-9x16` · Narration asset: `public/content/2027-01/W01/2027-01-06_deterministic-rendering/voiceover.mp3` (recording still required).
## Native 1: Deterministic Rendering Is a Debugging Advantage

**Format:** 9:16 · 25–40 seconds · standalone Native  
**Title:** Why Deterministic Rendering Matters  
**Alternative:** Debug Your Animation Like Software  
**Cover:** same frame number on two captures; text “SAME INPUT. SAME FRAME.” Use matching outputs only if verified in the same environment.

**Hook:** “A motion graphic should be debuggable.”

**Complete script:**  
“A motion graphic should be debuggable. In a frame-based renderer, the current frame is an explicit input to the scene. That means I can jump to a frame, inspect the state and reproduce a visual bug without scrubbing randomly through a timeline. This is a major advantage for code-driven diagrams and animations. But deterministic scene logic doesn't remove every source of variation: fonts, assets, rendering environments and external inputs still need control. Reproducibility is an engineering property you design for.”

**Loop line:** “And that's why a motion graphic…”  
**Description:** “Frame-based rendering makes scene state easier to inspect and reproduce. Asset and environment control still matter. #CreativeCoding #Remotion #SoftwareEngineering”  
**CTA:** “Save this if you build visual tools or animation systems.”  
**Assets:** actual Remotion frame preview; frame-number overlay; repeat render comparison from same environment; asset/font checklist.  
**Shot plan:** 0–2s bug frame; 2–10s frame input; 10–20s jump to frame; 20–30s repeated output comparison; 30–38s caveat and CTA.  
**Checklist:** [ ] no cross-device pixel-identical claim [ ] same-build reproduction demo [ ] standalone Native [ ] schedule 2027-01-06.

---

## 11. Shared production checklist

### Before recording
- [ ] Confirm product/repository version and record commit SHA in production notes.
- [ ] Capture only real UI and code shown in the final edit.
- [ ] Remove private files, license keys, local paths, notifications and sensitive data from screen captures.
- [ ] Use self-recorded or properly licensed media.
- [ ] Verify every product statement against the fact sheet and current app.
- [ ] Record English narration with clear technical diction.

### During editing
- [ ] Frame one shows the problem, result or technical object.
- [ ] No logo intro, greeting or creator-centred explanation.
- [ ] Meaningful visual change every 3–4 seconds; motion must clarify the idea.
- [ ] No fake UI, invented metrics, testimonials or integrations.
- [ ] Mobile-safe typography and accurate captions.
- [ ] Music is optional; narration intelligibility comes first.

### Three-point Director Audit — all gates required
1. **Editorial truth & viewer value:** concrete viewer problem; verifiable claims; genuine trade-off; useful without creator context.
2. **Retention & visual direction:** first-frame hook; meaningful change every 3–4 seconds; purposeful animation; bespoke two-second hook on every Short; coherent loop where used.
3. **Production & release integrity:** accurate VO/captions; safe layout; correct format; Related Video on Satellites; full render reviewed; no placeholders.

### YouTube upload checklist (repeat daily)
- [ ] Correct title, description and thumbnail/cover.
- [ ] Language set to English; audience setting reviewed.
- [ ] Correct playlist: Product Engineering for J01; Code-Driven Video for J08.
- [ ] Related Video set for J02, J04, J06 and J09.
- [ ] Pinned comment, end screen and links checked where applicable.
- [ ] Schedule date and timezone checked; never bulk-publish.
- [ ] Watch the final render on desktop and mobile-sized display.
- [ ] Log publication URL and capture 24-hour / 7-day analytics.

## 12. Analytics log

| ID | Publish date | Format | Impressions | CTR / Viewed-vs-swiped | Avg view duration | Avg % viewed | Subs gained | Product clicks | Notes |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| J01 | 2026-12-28 | Long | | | | | | | |
| J02 | 2026-12-29 | Satellite | | | | | | | |
| J03 | 2026-12-30 | Native | | | | | | | |
| J04 | 2026-12-31 | Satellite | | | | | | | |
| J05 | 2027-01-01 | Native | | | | | | | |
| J06 | 2027-01-02 | Satellite | | | | | | | |
| J07 | 2027-01-03 | Native | | | | | | | |
| J08 | 2027-01-04 | Long | | | | | | | |
| J09 | 2027-01-05 | Satellite | | | | | | | |
| J10 | 2027-01-06 | Native | | | | | | | |

Compare Shorts and long-form by format-appropriate metrics. Establish a 14-day baseline before setting improvement targets. Views alone are not evidence of product demand.
