---
id: "video"
kind: "cantrip"
title: "The Moving Picture"
subtitle: "Animate a title sequence with Remotion"
school: "Illusion"
rarity: "rare"
difficulty: 2
userLevel: "Apprentice"
icon: "video"
topics: ["Video", "Animation"]
aliases: ["motion graphics", "motion", "movie", "film", "editing", "titles", "rendering", "mp4"]
reagents: ["A computer", "Claude or Codex", "A title or short message"]
effect: "A 12-second animated title sequence with editable React source, a poster frame and a rendered MP4."
stack: ["Remotion", "React", "TypeScript"]
summary: "Give a project its own opening credits. Change the title and palette, scrub through the animation, then render a video you can share."
---
Make an original 12-second title sequence in Remotion with React and strict TypeScript. Ask for the title and mood. If undecided, animate a tiny paper moon unfolding into a night sky for “Midnight Almanac”.

Check `node --version` and `pnpm --version` first. If either tool is missing, help me install a compatible Node.js LTS and pnpm for my operating system. Ask before installing. Show me where to run each command, verify the versions and skip steps that already work.

Before installing project packages, include the project in the parent pnpm-workspace.yaml with minimumReleaseAge 4320 and resolutionMode highest. Allow no age exceptions. Start from Remotion’s blank template and keep remotion and all @remotion/* packages on the same eligible version. See https://www.remotion.dev/docs/agents/skills for agent guidance.

- Register a 1920×1080 composition at 30 fps for 360 frames. Expose the title, subtitle and colors as typed props. Use local assets and fonts so renders are reproducible.
- Stage a visual hook, a title reveal and a quiet end card. Give the main title at least two seconds fully readable. Drive motion from `useCurrentFrame()`, `interpolate()` and `spring()`. Avoid wall-clock timers, CSS animations and unseeded randomness.
- Preview in Remotion Studio. Render a poster PNG with `pnpm exec remotion still` and an H.264 MP4 with `pnpm exec remotion render`. Keep outputs separate from source.

Set up type checks, lint, formatting and Vitest first. Test timing boundaries, run checks and inspect the first, middle and last frames. Play the exported file and verify its duration, framing and text. Give me the files, exact render commands and one example of changing the title.
