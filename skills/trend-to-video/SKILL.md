---
name: trend-to-video
description: >
  Research current social media trends, assess whether they are gaining or fading,
  and turn the strongest on-brand opportunity into a finished rendered short.
  Use when the user wants trend analysis and an actual video made from it, not
  just a list of trending topics or a script.
user-invokable: true
argument-hint: "[niche, audience, platform, or trend to investigate]"
license: MIT
metadata:
  author: Ootto
  version: "1.0.0"
  category: content
---

# Trend to Video

Find a current, evidence-backed social trend; judge its direction and fit; then
make and verify an original short based on the opportunity. The goal is to
deliver a rendered video, not just research, an idea, or a script.

## Inputs and defaults

- Use the user's niche, audience, product, goal, and platform when provided.
- If an essential detail is missing, ask one concise question. Do not make the
  user complete a production questionnaire.
- If the user does not specify a platform, use the platforms available through
  Agent Reach and state which ones were actually checked. Do not imply that
  every platform was researched.
- If the user does not specify a video format, use a 9:16, 1080 x 1920 MP4 of
  about 30 seconds, with readable on-screen captions.

## Workflow

1. **Check research access.** Follow [Agent Reach](../agent-reach/SKILL.md) for
   internet and social-platform research. Run its environment check when needed,
   select an available backend, and read the relevant platform reference. If a
   platform needs login, credentials, or a paid service, explain the limitation
   and get approval before setting it up or incurring a cost.
2. **Find candidate trends.** Search recent posts, discussions, formats, and
   topics relevant to the user's niche and platform. Prefer multiple independent
   examples and include their links, dates, and observable engagement signals.
   The user may also provide posts, analytics, or trend candidates to analyze.
3. **Assess direction, not just popularity.** For each candidate, compare
   recent evidence with an earlier period or a reliable baseline where available.
   Look for repeated recent appearances, changes in engagement relative to the
   account's baseline, and signs the format is becoming repetitive or stale.
   Label each trend **rising**, **steady**, **fading**, or **unclear**. Explain
   the evidence and its time window. A single viral post or high lifetime view
   count does not establish a rising trend; never invent growth rates, metrics,
   or platform-wide momentum. If comparable historical data is unavailable, say
   that direction cannot be established and lower confidence.
4. **Choose for fit and timing.** Rank a small set of candidates by relevance
   to the user's audience, evidence strength, trend direction, originality, and
   ability to deliver the user's goal. Recommend one opportunity, or say none
   is a good fit. Do not optimize for views alone.
5. **Make an original angle.** Borrow a general format or storytelling
   mechanism, not another creator's exact script, footage, branding, or
   distinctive execution. Do not invent product facts, claims, statistics, or
   testimonials. Draft a strong opening, concise script, visual beats, and
   captions that suit the requested audience and format.
6. **Render the video.** Follow
   [Video Generator](../video-generator/SKILL.md) for project inspection,
   implementation, and rendering. Reuse an existing project where possible;
   otherwise keep an isolated Remotion project in `generated-video/`. Get
   approval before adding new dependencies, using a paid/external service, or
   using any asset whose rights are unclear.
7. **Verify and report.** Confirm the rendered file exists and is non-empty;
   verify its codec, dimensions, and duration using available media tools; and
   review representative frames when possible. Report the exact output path,
   format, dimensions, and duration, along with a concise trend readout, the
   evidence links and dates, the recommendation, and confidence. Clearly state
   any unavailable data or incomplete render. Never present an unrendered
   preview as a finished video.

## Boundaries

- Research and video creation are on-demand when this skill is run; this is not
  a continuously running trend monitor or scheduled automation.
- Never publish, upload, or send content anywhere without the user's explicit
  request and confirmation of the destination.
- Use only user-provided media, assets already in the project, or assets with
  clearly permitted reuse. Do not fetch copyrighted footage or imitate a
  creator's exact video.
- Keep project changes scoped to the video. Do not read or expose secrets while
  inspecting project files or configuration.
