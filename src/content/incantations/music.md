---
id: "music"
kind: "cantrip"
title: "The Arcane Orchestra"
subtitle: "Make a drum machine with Tone.js"
school: "Enchantment"
rarity: "common"
difficulty: 2
userLevel: "Apprentice"
icon: "music"
topics: ["Music", "Audio"]
aliases: ["beats", "beatmaker", "sequencer", "synth", "tonejs", "sound", "rhythm"]
reagents: ["A computer", "Claude or Codex", "A browser with audio"]
effect: "A browser drum machine with four synthesized voices, a 16-step sequencer and a shareable loop."
stack: ["Tone.js", "Web Audio", "Vite", "TypeScript"]
summary: "Tap out a beat, mute the kick and swap the bells for a new melody. Share a link that lets a friend play your loop."
---
Build a small drum machine with Tone.js, Vite and strict TypeScript. Ask what kind of groove I want. If I leave it to you, start with a syncopated clockwork march in 4/4 at 92 BPM.

Check `node --version` and `pnpm --version` first. If either tool is missing, help me install a compatible Node.js LTS and pnpm for my operating system. Ask before installing. Show me where to run each command, verify the versions and skip steps that already work.

Before installing project packages, include the project in the parent pnpm-workspace.yaml with minimumReleaseAge 4320 and resolutionMode highest. Allow no age exceptions.

- Make a one-bar grid of 16 sixteenth notes. Synthesize a kick, snare, hi-hat and pitched bell. Let me toggle steps, change bell notes, mute tracks, set tempo and adjust master volume. Load an original pattern, paused.
- Await `Tone.start()` on the first Play gesture. Use one `Tone.getTransport()` schedule and trigger notes at the callback’s audio time. Keep the playhead in sync. Stop resets to step one. Dispose of old schedules and instruments on teardown.
- Make every cell usable by touch and keyboard with a visible focus ring and an accessible pressed state. Encode the pattern, notes, mutes and tempo in a share link. Validate it on load and keep audio silent until Play.

Set up type checks, lint, formatting and Vitest before features. Test the pattern round trip and wraparound. Run checks and a production build. Listen for double hits after repeated restarts, try the link on a phone, and tell me what you verified.
