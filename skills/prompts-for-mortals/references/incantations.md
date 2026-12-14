# Incantation Reference

Choose by the primary user action. Use the matrix stack together with the matching defaults below.

## Starter Matrix

| id | title | trigger cues | stack | deploy target |
|---|---|---|---|---|
| `static` | The Eternal Page | site, blog, docs, marketing page, portfolio | Astro 7, Tailwind, MDX, Astro Content Collections | Cloudflare Workers by default; Pages only for explicit static-only hosting |
| `web` | The Web of Pixels | SaaS, dashboard, auth, billing, email, full-stack React | TanStack Start, React, TanStack Router, Tailwind, shadcn/ui, Drizzle, Better Auth, Stripe, Resend | Cloudflare Workers |
| `api` | The Server Keep | HTTP API, webhook API, typed routes, validation, rate limiting | Hono, Cloudflare Workers, Drizzle, D1 or PlanetScale, Zod | Cloudflare Workers |
| `cli` | The Command-Line Blade | CLI, terminal tool, command, single binary, developer utility | Go, Cobra, Viper when needed, Lip Gloss, goreleaser | Cross-platform Go binaries |
| `mobile` | The Pocket Companion | iOS app, Android app, Expo, React Native | Expo SDK 58, React Native 0.88, React 19.3, TypeScript, Expo Router, NativeWind when useful, Zustand, TanStack Query, expo-sqlite, Drizzle | Expo Go when compatible; development builds and EAS otherwise |
| `desktop` | The Desktop Familiar | native desktop app, macOS app, Windows app, Linux app, tray, native menus | Tauri 2, Rust, Vite, React, TypeScript, Tailwind | Tauri build artifacts |
| `extension` | The Browser Enchantment | Chrome extension, Firefox extension, popup, content script, options page | WXT, React, TypeScript, Tailwind, Manifest V3 | Browser extension packages |
| `bot` | The Messenger Spirit | Discord bot, slash command, interaction endpoint | Hono, Cloudflare Workers, discord-interactions, D1 or KV | Cloudflare Workers |
| `game` | The Pocket Arcade | 3D browser game, arcade, touch controls | Three.js, Vite, TypeScript, Rapier, Howler.js | Local browser, optionally Cloudflare or Netlify |
| `roblox` | The Skybound Steps | Roblox obby, obstacle course, Roblox platformer | Roblox Studio, Luau, Studio MCP | Local Studio playtest |
| `music` | The Arcane Orchestra | drum machine, beat maker, step sequencer | Tone.js, Web Audio, Vite, TypeScript | Local browser |
| `video` | The Moving Picture | rendered video, title sequence, motion graphics | Remotion, React, TypeScript | Local MP4 and poster PNG |
| `blender` | The Sculptor | Blender MCP, prop modeling, GLB export | Blender, Blender MCP, Python, glTF | Local Blender scene and GLB |
| `agent` | The Clockwork Golem | AI agent, tool calls, scheduled tasks | Cloudflare Agents SDK, Workers AI, Durable Objects, TypeScript | Cloudflare Workers |
| `art` | The Living Canvas | generative art, seeded animation, interactive canvas | p5.js, WebGL, Vite, TypeScript | Local browser |
| `data` | The Scrying Glass | local data explorer, SQL, CSV, JSON, Parquet | DuckDB-Wasm, Observable Plot, React, Vite, TypeScript | Local browser |
| `sandbox` | The Pocket Dimension | Beachside, temporary remote workspace, isolated build | Beachside CLI, Git, Remote sandboxes | User’s own sandbox provider |

## Shared Defaults

- Prefer Cloudflare Workers for deployed web and server projects. For new Workers use the local Cloudflare CLI (`cf` 1.x) with `cloudflare.config.ts`. Preserve existing Wrangler setups. Check the effective package age policy in generated nested workspaces before the first install.
- For Workers runtime tests use `cloudflareTest` from `@cloudflare/vitest-plugin` with compatible Vitest. Build and dry-run with the selected CLI before requesting deployment.
- Use D1 by default; recommend PlanetScale for production relational workloads that need managed scale, branching, or MySQL compatibility.
- Do not use Neon.

## Starter Defaults

### `static`

- Use Astro 7, Vite 8, strict TypeScript and Node 24 LTS.
- Add Tailwind v4 through `@tailwindcss/vite`, not the deprecated Astro Tailwind integration.
- Add MDX, sitemap, and typed content collections.
- Use a coherent age-allowed Astro core plus first-party integration set. Do not mix fresh Astro integrations with older Astro core, and do not bypass the age gate.
- Use static output with Workers Static Assets serving `dist/`. Initialize the existing app with `cf init .`. Add `@astrojs/cloudflare` when runtime bindings or on-demand rendering are required.
- Quality tools: `oxlint`, `oxfmt`, Prettier for `.astro`, `@astrojs/check`, TypeScript.

### `web`

- Use TanStack Start, not Next.js or Remix.
- Use Drizzle, not Prisma.
- Use Better Auth, not NextAuth or Auth.js.
- Use Stripe subscriptions through Customer Portal and Resend plus React Email.
- Use the TanStack CLI to create a Start project without a hosting add-on. Run `cf init .` in the app and initialize shadcn/ui there.
- Install Better Auth, env validation, Stripe, Resend, React Email, and shadcn/ui explicitly before building app pages.
- Treat current shadcn CLI setup as interactive or manually commit the generated config; do not rely on old flags like `--base-color neutral`.
- Run dev/build once before raw typecheck so TanStack generates `src/routeTree.gen.ts`.
- Run the Cloudflare Vite plugin before TanStack Start, targeting `ssr` with `@tanstack/react-start/server-entry`. Wire Better Auth GET and POST handlers at `src/routes/api/auth/$.ts`.
- Use D1 first; PlanetScale when production MySQL compatibility or managed branching matters.

### `api`

- Use Hono 5 with Zod 4 and `@hono/zod-openapi` for documented routes. Use `@hono/zod-validator` for plain routes. Add Drizzle and Drizzle Kit.
- Scaffold with `cf init <app-name> --package-manager pnpm --no-install`. Inspect generated config and dependencies before installing.
- Exercise a local D1 binding first. Refresh binding types with `cf build` and apply D1 migrations locally before any authorized production step.
- For PlanetScale, use Drizzle's PlanetScale serverless path.
- Test routes and bindings with Workers-aware tests rather than mocking Cloudflare APIs when possible.

### `bot`

- Use HTTP interactions on Workers, not a long-running gateway process.
- Use `discord-interactions` for Discord signature verification and types.
- Use settings for the application ID and public key. Keep registration tokens secret and outside the Worker unless runtime REST calls require them.
- Verify the raw payload before JSON parsing. Test signed PING, invalid signatures and command dispatch. Defer within three seconds for slow jobs, using a queue for work exceeding the post-response window.

### `extension`

- Use WXT with `manifestVersion: 3` and verify both Chromium and Firefox builds when targeted.
- Use React 19 and TypeScript for UI surfaces.
- Use scoped Tailwind in content scripts through shadow DOM.
- Use WXT's built-in storage wrapper from `#imports`.
- Keep match patterns explicit; avoid `<all_urls>` unless truly needed.

### `mobile`

- Select an age-eligible Expo SDK 58 default template. Keep the template’s React and React Native versions together and check alignment with `pnpm exec expo install --check`.
- Use Expo Router, not direct `@react-navigation/*` imports.
- Use NativeWind only when Tailwind-style utilities help. Do not build animation architecture around Reanimated unless the app needs it; some Expo templates may include Reanimated/worklets as dependencies.
- Use Zustand, TanStack Query, expo-sqlite, and Drizzle when the app needs those layers.
- Keep the template route root (typically `src/app/`) for routes only and put components and business logic under `src/`.
- Include an Expo health script when native dependencies are present, but verify monorepo/scratch false positives before treating doctor warnings as blockers.

### `desktop`

- Use Tauri 2, not Electron.
- Use React 19, Vite, TypeScript, Tailwind, and Rust commands.
- Use Biome for this starter's JS formatting/linting because the website prompt explicitly chooses it.
- Use `pnpm tauri add <plugin>` separately for each required plugin, including store, window-state, global-shortcut, and updater when the prompt asks for those features.
- Route every Rust-to-JS bridge call through a typed wrapper.
- Add Rust `fmt`, `clippy`, and test checks.

### `cli`

- Use Go 1.27+ and Cobra, not Node-based CLI scaffolding.
- Use `charm.land/lipgloss/v2` for optional styling. Add Viper only when persistent config or env binding is required.
- Use Go modules, pure command functions, table-driven tests, and `text/tabwriter` for tabular output.
- Build to local cross-platform-ready binaries and release with goreleaser.
- Run `make check`, `make build`, and the compiled binary's `--help` before completion.

## Cantrip Defaults

Keep each cantrip focused on one experience. For music and video, check Node and pnpm first, guide beginners through any missing setup with consent and verify versions. Use Vitest for new JS projects. In a sandbox, use the existing project’s checks.

### `game`

- Show how to play locally. Only if asked to share online, help publish to Cloudflare or Netlify.
- Await Rapier initialization before the first physics step. Choose one core move. Use procedural geometry, fixed-step physics, keyboard and touch input, and audio after interaction.
- Include mute, reduced motion, pause on focus loss, a local best score and instant restart. Test scoring and restart, then play at desktop and phone sizes.

### `roblox`

- Follow [Studio MCP setup](https://create.roblox.com/docs/studio/mcp). Confirm the active place before editing. Use native parts, strict Luau and built-in controls. Skip external scaffolding and Beachside.
- Build three stretches of five obstacles. Introduce fading tiles, moving platforms and rotating beams progressively. Track each player's checkpoint on the server after 5 and 10, with a finish at 15.
- Play through without shortcuts. Verify falls, touch controls and two players at different checkpoints. Show screenshots and distinguish tested behavior from unverified steps. Ask before publishing.

### `music`

- Make a 16-step pattern with synthesized kick, snare, hi-hat and pitched bell. Unlock audio with `Tone.start()` on Play. Use the transport callback time for notes and dispose of old schedules.
- Support touch and keyboard. Test restart, wraparound and paused share links with notes, mutes and tempo.

### `video`

- Start with a blank Remotion project and matching versions of all Remotion packages. Use typed props, local assets and deterministic frame-based animation.
- Default to a 12-second 1080p title sequence at 30 fps. Render a poster frame and H.264 MP4, verify timing and readability, and provide the exact rerender commands.

### `blender`

- Check the OS, agent app and [Blender’s current MCP requirements](https://www.blender.org/lab/mcp-server/). Help beginners [install a compatible Blender release](https://www.blender.org/download/), open a General scene and save it. Ask before installs and settings changes. Give manual steps one at a time.
- Explain that generated code can access files. Recommend a VM or system without sensitive data. Follow Blender’s linked MCP setup instructions for that client. Provide restart and resume guidance. Verify the connection by listing scene objects before editing. Preserve the original file and isolate new work in a named collection.
- Block out one editable prop, inspect several views and refine its geometry. Check scale, pivot and normals. Save a new .blend, render a PNG and reimport the prop-only GLB separately to verify materials and orientation.

### `agent`

- Bind Workers AI as `AI`. Authorize HTTP and WebSocket requests before forwarding to a per-user SQLite-backed Durable Object. Define one job and start with a manual run. Bound time and tool calls, persist per-user progress and schedule only recurring work.
- Show progress and a stop control. Authenticate users, validate tool inputs, isolate secrets, redact logs and require approval of each consequential payload. Test denial, cancellation and duplicate prevention with fake tools.

### `art`

- Offer a new seed, a palette picker and two visible controls. Seed randomness and noise. Encode the seed, controls, normalized pointer and deterministic frame in a link that opens paused.
- Include touch, fullscreen, reduced motion and 2× PNG export. Verify the shared frame and exported composition.

### `data`

- Run DuckDB-Wasm in a Web Worker with bundled JSON and Parquet support, local assets, in-memory files and no outbound requests during analysis.
- Include a sample dataset and a Clear data action. Support CSV, JSON and Parquet, type inference, missing values, pagination, filters, editable SQL and SVG chart export. Verify sample totals and offline analysis.

### `sandbox`

- For shell access use `beachside-cli`. Run `beachside skill` on the host for version-matched commands. See [agent skills](https://beachside.run/docs/agents/skills.md), [setup](https://beachside.run/setup.md) and the [docs index](https://beachside.run/llms.txt). The separate `beachside` SDK skill is for writing integrations.
- Check `beachside doctor --json` and `beachside providers --json`. Identify the user’s configured host (for example, boxd or Freestyle). If none is configured, ask which provider they prefer. For a free start, suggest [Freestyle’s free plan](https://www.freestyle.sh/pricing) or [boxd’s starter credit](https://boxd.sh/pricing). Check limits and explain potential charges before helping connect their choice. Confirm provider costs and lifetime before provisioning. Exclude secrets from uploads, use the lockfile, run the requested checks, and ask before public exposure.
- Report the sandbox ID, expiry, how to reconnect and how to remove it. Check state before retrying. Verify removal unless the user requested continued access.

## Ambiguity Rules

- “Dashboard for my CSV files” fits `data` when files stay on the device. A shared dashboard with accounts fits `web`.
- Choose `roblox` for a Roblox Studio platformer or obby. In a browser, choose `game` for scoring, obstacles and retries, and `art` for a visual composition users remix or export.
- Choose `bot` for Discord command handling. Choose `agent` when the core job needs stateful tool use and approvals, even if Discord is one input.
- If the user asks for a marketing site with a contact form, choose `static` unless they need auth, billing, or a database.
- If the user asks for a dashboard with users, teams, billing, or transactional email, choose `web`.
- If the user asks for server endpoints consumed by another client, choose `api`.
- For continuous Discord gateway events, explain that the HTTP interaction starter alone cannot receive those events.
- If the user asks for desktop plus web, ask whether native OS integration or web deployment matters more.
- If the user asks for mobile plus web, ask whether phone-native APIs are required. Choose `mobile` when they are.
