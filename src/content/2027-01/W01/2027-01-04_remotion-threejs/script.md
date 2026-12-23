# J08 — Why I Replaced Video Editors With TypeScript (Remotion + Three.js)

**Classification:** Long-form 02  
**Composition:** \`2027-01-04-remotion-threejs-16x9\`  
**Format:** 1920×1080 · 60 FPS · target 6:35  
**Voice-over asset:** \`public/content/2027-01/W01/2027-01-04_remotion-threejs/voiceover.mp3\`

## Packaging

**Primary title:** Why I Replaced Video Editors With TypeScript (Remotion + Three.js)

**Alternatives:**
- I Build Technical Videos With Code. Here's the Pipeline.
- Remotion + Three.js: A Code-Driven Video Workflow
- Why I Use TypeScript for Technical Motion Graphics

**Thumbnail:** split between a conventional timeline and a TypeScript scene preview; text “VIDEO AS CODE”. This refers to the repeatable motion-graphics workflow, not a claim that every editor has been removed from all work.

**Description:**

I wanted a repeatable way to produce technical videos with precise timing, reusable visual components and code-level control. So I built a Remotion-based production workflow in TypeScript, with Three.js available for scenes that benefit from 3D.

In this walkthrough:
- Why frame-based composition helps make timing explicit
- How episode-specific scenes are organized
- Where React components and TypeScript improve reuse
- When a 2.5D camera or 3D scene actually adds explanatory value
- The trade-offs: render time, asset preparation, debugging and maintenance

This is not a claim that code is better for every video. Talking-head footage, documentary edits and fast social cuts can still be easier in a conventional editor.

Production repository: https://github.com/HakimDev-tech/YoutubeExperimentalContent

#Remotion #TypeScript #ThreeJS #CreativeCoding

**Pinned comment:** What would you automate in your video workflow: captions, motion graphics, diagrams, versioning or rendering? I'm interested in repeatable workflows—not replacing creative judgment with code.

**CTA:** “If you build technical content and want reproducible scenes, inspect the production repository. The description has the link.”

## Complete English voice-over

### 00:00–00:18 — Cold open
“This animation is not a screen recording. The timeline, code panels and camera moves are rendered from a TypeScript project. That gives me something a traditional editing workflow can make harder: precise, reusable and reproducible technical visuals. But it also creates a new engineering problem.”

### 00:18–00:58 — Why code
“Technical videos often contain the same visual patterns: a code excerpt, a diagram, a data flow, a terminal, a camera move and a transition between them. If I build every one of those manually, small changes become repetitive. If the code changes, I want the visual explanation to be easy to update. So I moved the motion-graphics layer into code. The goal isn't to replace every editing tool. It's to make the technical parts of production behave more like software.”

### 00:58–01:48 — Frame-based rendering
“The foundation is Remotion. A video is represented as React components rendered at specific frames. Instead of saying, ‘start this animation after I drag the clip here’, I can define the scene in code and derive its state from the current frame. That makes timing explicit. It also makes a scene reproducible: the same composition and frame should produce the same visual state. This is especially useful for diagrams, code reveals and data-driven motion.”

### 01:48–02:40 — Episode architecture
“I keep shared production primitives separate from episode-specific content. The shared layer contains reusable building blocks. An episode folder contains its own composition, scenes, schema and script. That separation matters because a new video should not require rewriting the production engine. It also makes an episode easier to inspect, revise and render independently. The trade-off is that abstractions need discipline. A component that is too generic can become harder to use than a one-off scene.”

### 02:40–03:35 — Code and camera
“For code explanations, a focused code panel is more useful than a full desktop recording. I can reveal a few lines, highlight the relevant section and show a diff when the change itself is the story. For diagrams, I can animate the path between components so the viewer sees what moves and where it goes. A camera rig can reframe the scene and create depth without turning every shot into a 3D spectacle. The rule is simple: if the motion doesn't clarify the idea, remove it.”

### 03:35–04:25 — Where Three.js helps
“Three.js is available for scenes that genuinely benefit from spatial relationships—layers, objects, depth or a system that is easier to understand from multiple angles. But 3D is not automatically better. A simple HTML layout is faster to build, easier to read and often more accessible. A 3D scene adds asset work, rendering complexity and another set of failure modes. I use it when the spatial model explains something that a flat diagram cannot explain as clearly.”

### 04:25–05:25 — Trade-offs
“Code-driven video has real costs. You need to write and maintain components, debug frame timing, manage fonts and assets, and wait for renders. A small change can trigger a full render. Visual iteration can be slower than dragging a clip in a conventional editor, especially for footage-heavy content. This pipeline is strongest when the video contains repeatable motion graphics, code and diagrams. It is weaker when the story depends on lots of live footage, spontaneous performance or fast editorial intuition.”

### 05:25–06:10 — Reproducibility and QA
“The benefit is control. I can version the scene, review the source, reproduce a frame and make a deliberate change without manually rebuilding every visual. But a successful render is not the same as a good video. I still need to watch the result at normal speed, check the narration sync, inspect mobile readability and remove motion that distracts from the explanation.”

### 06:10–06:35 — Close and CTA
“So I didn't replace every video editor. I moved the repeatable technical visuals into TypeScript because that part benefits from code. If you want to inspect the workflow, the production repository is linked below. The important question isn't whether you can make a video with code. It's whether code makes your specific production problem easier to maintain.”

## Storyboard and assets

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

## Recording checklist

- [ ] Inspect current repository state before capture; do not assume every primitive is used in every episode.
- [ ] Use real source files and current composition, not mock code.
- [ ] Explain frame-based scene state without claiming pixel-identical output across all GPUs/environments.
- [ ] Distinguish Remotion rendering from Three.js scene content.
- [ ] Do not claim the workflow is faster unless measured.
- [ ] Show one case where a conventional editor is the better tool.

## Audio and publication checklist

- [ ] Record English VO and save as \`voiceover.mp3\` in the matching public content directory.
- [ ] Use a clean dry narration; no generic music bed.
- [ ] Add only synchronized, licensed UI sounds where they improve clarity.
- [ ] Render draft and inspect all scene transitions, code readability and camera framing.
- [ ] Review captions for Remotion, Three.js, TypeScript and component names.
- [ ] Review the full render at 1× and mobile-sized preview.
- [ ] Schedule Monday 2027-01-04.
