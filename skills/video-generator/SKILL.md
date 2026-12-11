---
name: video-generator
description: >
  Turn a topic, brief, script, or supplied media into a finished rendered video.
  Build the video in the current project with its existing tools, or create a
  self-contained Remotion project when needed. Use when the user says "make a
  video", "generate a video", "create a reel", or wants a video rendered rather
  than only scripted or storyboarded.
user-invokable: true
argument-hint: "[topic, brief, script, or source media]"
license: MIT
metadata:
  author: Ootto
  version: "1.0.0"
  category: content
---

# Video Generator

Turn the user's idea or source material into an actual rendered video file. Do the
creative work, implement the video, render it, and verify the output. Do not stop
at a script, storyboard, or code sample.

## Defaults

- For social video without a specified format, make a 9:16, 1080 x 1920 MP4,
  about 30 seconds long, with readable on-screen captions.
- If the user supplies a script, preserve its meaning and wording. Otherwise,
  write a concise original script that fits the requested length and audience.
- Use the current project's existing video framework, styling, package manager,
  and assets when present. Do not replace or reconfigure unrelated project code.
- If there is no video project, create an isolated Remotion project in
  `generated-video/`. Keep all new code and dependencies inside that directory.
- Use motion graphics, typography, and simple original vector visuals when no
  suitable footage is supplied. Do not imply that generated graphics are real
  footage.
- Do not add narration, music, or third-party assets unless the user supplied
  them or the project already has an authorized way to create or obtain them.
  A video with animated visuals and captions is a valid result.

## Workflow

1. Inspect the current project and identify its video renderer, scripts,
   dependencies, and user-provided assets. Reuse the existing setup. If rendering
   requires a new dependency or a paid/external service, explain that before
   proceeding and get approval.
2. Resolve only details that block a useful render. Otherwise use the defaults
   above; do not make the user fill out a production questionnaire. Never invent
   product details, statistics, testimonials, or claims.
3. Break the message into a small number of visual beats. Keep each beat focused
   on one idea; synchronize important text and visual changes to the narration
   when narration is supplied.
4. Implement the video in the project. Make scene changes purposeful, keep text
   inside platform-safe margins, use strong contrast, and ensure the opening
   communicates the central hook quickly. Use the user's brand assets and colors
   when available; otherwise choose a restrained, consistent visual style.
5. Render an H.264 MP4 to `generated-video/<descriptive-name>.mp4` for a new
   project, or to the existing project's conventional output location. Do not
   overwrite existing user files; choose a new filename if needed.
6. Verify that the file exists, has a nonzero size, and has the requested
   dimensions and duration using the project's available media inspection tools.
   Review representative frames or playback when available. Fix render errors,
   clipping, unreadable text, and unintended blank/frozen sections, then render
   again.
7. Report the exact output path, format, dimensions, and duration. Clearly state
   if an unavailable renderer, missing dependency, or missing media prevented a
   complete render; never describe an unrendered preview as a finished video.

## Guardrails

- Use only assets the user supplied, assets already in the project, or assets
  whose reuse is clearly permitted. Do not fetch copyrighted footage or imitate
  another creator's exact video.
- Keep project changes scoped to the video. Preserve unrelated work and never
  read or expose secrets while looking for media or configuration.
- Do not publish, upload, or send the video anywhere unless the user explicitly
  asks and confirms the destination.

