---
id: "art"
kind: "cantrip"
title: "The Living Canvas"
subtitle: "Paint generative art with p5.js"
school: "Illusion"
rarity: "common"
difficulty: 2
userLevel: "Apprentice"
icon: "art"
topics: ["Art", "Graphics"]
aliases: ["creative coding", "visuals", "p5js", "animation", "drawing"]
reagents: ["Node LTS", "pnpm", "A color or mood"]
effect: "An interactive artwork you can remix, recreate from a link, and save as a high-resolution PNG."
stack: ["p5.js", "WebGL", "Vite", "TypeScript"]
summary: "Turn a mood into a moving composition. Share the seed and settings so a friend can start from the very same frame."
---
Build a generative art studio in the browser using p5.js in WebGL mode, Vite and strict TypeScript. Ask me for a mood or visual theme. If I'm undecided, try moonlit tides drawn in silver ink.

Before installing, list the project under packages in the parent pnpm-workspace.yaml. Set minimumReleaseAge to 4320 and resolutionMode to highest. Allow no age exceptions.

- Create one striking composition. Let a finger or mouse bend the pattern. Give me a new seed button, a palette picker and two controls that noticeably change the piece.
- Use `randomSeed()` and `noiseSeed()`. Draw from an explicit frame number, independent of elapsed time and previous frames. Share the seed, controls, normalized pointer position, aspect ratio and frame in a URL that opens paused.
- Include fullscreen, pause, reduced motion and a PNG export at 2× resolution that preserves the current framing.

Before feature work, add a check script for type checks, lint, format checks and Vitest. Test the shared settings round trip, reopen a link and inspect the exported PNG. Run pnpm check and pnpm build. Give me the local run command and a favorite seed to try.
