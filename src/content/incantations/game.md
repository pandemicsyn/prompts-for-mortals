---
id: "game"
kind: "cantrip"
title: "The Pocket Arcade"
subtitle: "Build a 3D browser game with Three.js"
school: "Evocation"
rarity: "rare"
difficulty: 3
userLevel: "Practitioner"
icon: "game"
topics: ["Games", "Browser"]
aliases: ["gaming", "arcade", "3D", "web game", "threejs", "video game", "video games"]
reagents: ["Node LTS", "pnpm", "A phone for playtesting"]
effect: "A playable 3D arcade game with touch controls, sound effects, a high score, and instant retries."
stack: ["Three.js", "Vite", "TypeScript", "Rapier", "Howler.js"]
summary: "Start with one move that feels great. Three.js draws the world, Rapier handles collisions, and Howler.js gives each near miss a little bite."
---
Build a small, original 3D browser game. Ask what I want to play. If I have no preference, make a cloud surfer who banks through floating rings before the storm catches up.

Use Three.js, Vite, strict TypeScript, Rapier for physics and Howler.js for sound. Before installing, list the project under packages in the parent pnpm-workspace.yaml. Set minimumReleaseAge to 4320 and resolutionMode to highest. Allow no age exceptions.

- Make one move fun. Teach it on the first screen with keyboard and touch controls. Give me a clear goal, rising difficulty, a local best score, pause and instant restart.
- Use `@dimforge/rapier3d-compat` and await `RAPIER.init()` before creating the world. Build a distinctive world from simple geometry. Keep the player visible, cap pixel density on phones and step physics at a fixed rate. Pause when the tab loses focus.
- Start audio on the first interaction. Include mute and reduced motion.

Before feature work, add a check script for type checks, lint, format checks and Vitest. Test scoring and restart, then play a full round at desktop and phone sizes. Run pnpm check and pnpm build. Show me how to play locally. For Cloudflare Workers, include `cf` 1.x as a dev dependency and document `pnpm exec cf deploy ./dist` for the built static assets. Publish only on request.
