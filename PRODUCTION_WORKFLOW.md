# HakimDev Studio — Production Workflow

This checklist defines the standard path from an episode idea to an approved YouTube master.

## 1. Define the episode

- [ ] Confirm the editorial pillar: web, n8n, AI or product.
- [ ] Define the audience, viewer problem and one measurable takeaway.
- [ ] Write the title, hook, narrative arc and call to action.
- [ ] Select delivery formats: 16:9, 9:16 or both.
- [ ] Set target runtime and scene timecodes.

## 2. Generate the production workspace

```bash
npm run new:ep -- --slug="episode-topic" --pillar="ai" --format="both"
```

- [ ] Confirm the generated date, ISO week and slug.
- [ ] Confirm source files exist under src/content/YYYY-MM/WXX/YYYY-MM-DD_slug/.
- [ ] Confirm the mirrored asset folder exists under public/content/.
- [ ] Implement the composition and scene components.
- [ ] Review the generated manifest, schema and registry entries.

## 3. Build the visual narrative

- [ ] Reuse components from src/design-system before creating new primitives.
- [ ] Keep episode-specific implementation inside its own src/content directory.
- [ ] Build the hook first; communicate the viewer promise immediately.
- [ ] Keep each scene focused on one visual idea.
- [ ] Verify both landscape and portrait layouts, typography and safe zones.
- [ ] Check all motion against frame-based timing; avoid nondeterministic effects.
- [ ] Run npm run typecheck and npm run lint.

## 4. Record and integrate audio

Place final media in the matching public episode folder: public/content/YYYY-MM/WXX/YYYY-MM-DD_slug/.

- [ ] Record and edit the voice-over; remove noise, clicks and unwanted silence.
- [ ] Export voice-over as voiceover.mp3 and verify the file plays correctly.
- [ ] Add licensed background music as music.mp3 when required.
- [ ] Mix music below narration; automate ducking around spoken passages.
- [ ] Check peaks, loudness consistency, transitions and the final tail.
- [ ] Add or generate captions in captions.json and verify every timecode.
- [ ] Confirm that calculateMetadata resolves the intended voice-over duration.

## 5. Preview and review

Start Remotion Studio:

```bash
npm run dev
```

- [ ] Open the episode under month → week → episode.
- [ ] Review the entire composition, not only selected frames.
- [ ] Check the opening hook, scene transitions, ending and audio sync.
- [ ] Review 16:9 and 9:16 independently; do not assume automatic reframing is sufficient.
- [ ] Export a lightweight draft:

```bash
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=draft
```

- [ ] Watch the draft at normal speed and on a mobile-sized display.
- [ ] Fix timing, readability, audio and visual issues; repeat the draft review.

## 6. Run release gates

```bash
npm ci
npm run typecheck
npm run lint
npm run format:check
npm run build
```

- [ ] Confirm the GitHub Actions workflow is green.
- [ ] Check that all required media is present and no placeholder assets remain.
- [ ] Confirm rights and attribution for music, SFX, fonts and external visuals.
- [ ] Verify title, description, thumbnail, chapters and captions separately from the video render.

## 7. Export the YouTube master

1080p master:

```bash
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=master
```

Optional 4K upscale from a 1080p composition:

```bash
npm run render:ep -- --path="YYYY-MM/WXX/YYYY-MM-DD_slug" --quality=master --resolution=4k
```

- [ ] Confirm the export exists in out/ and has the expected date/slug filename.
- [ ] Inspect the full MP4, including the first and last frames.
- [ ] Verify frame rate, dimensions, H.264 High profile, yuv420p, audio stream/bitrate and duration with a media inspector such as ffprobe.
- [ ] Watch the final master end-to-end; check for black frames, missing assets, clipped text and audio drift.
- [ ] Archive the approved script, source assets and final export according to the studio's retention policy.

## 8. Publish and close

- [ ] Upload the approved master to YouTube.
- [ ] Add the final title, description, thumbnail, chapters and subtitles.
- [ ] Review the platform transcode and playback on desktop and mobile.
- [ ] Record the publication URL and date in the episode's production notes.
- [ ] Mark the episode as published only after the public playback check succeeds.

**Release rule:** a successful TypeScript check or Remotion bundle proves technical validity, not editorial readiness. Publication requires a complete end-to-end review of the final video and its audio.