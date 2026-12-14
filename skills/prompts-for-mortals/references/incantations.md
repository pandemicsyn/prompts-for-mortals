# Incantation Reference

Choose by the primary user action. Use the matrix stack together with the matching defaults below.

## Starter Matrix

| id | title | trigger cues | stack | deploy target |
|---|---|---|---|---|
| `static` | The Eternal Page | site, blog, docs, marketing page, portfolio | Astro 6, Tailwind, MDX, Astro Content Collections | Cloudflare Workers by default; Pages only for explicit static-only hosting |
| `web` | The Web of Pixels | SaaS, dashboard, auth, billing, email, full-stack React | TanStack Start, React, TanStack Router, Tailwind, shadcn/ui, Drizzle, Better Auth, Stripe, Resend | Cloudflare Workers |
| `api` | The Server Keep | HTTP API, webhook API, typed routes, validation, rate limiting | Hono, Cloudflare Workers, Drizzle, D1 or PlanetScale, Zod | Cloudflare Workers |
| `cli` | The Command-Line Blade | CLI, terminal tool, command, single binary, developer utility | Go, Cobra, Viper when needed, Lip Gloss, goreleaser | Cross-platform Go binaries |
| `mobile` | The Pocket Companion | iOS app, Android app, Expo, React Native | Expo SDK 55, React Native 0.83, React 19.2, TypeScript, Expo Router, NativeWind when useful, Zustand, TanStack Query, expo-sqlite, Drizzle | Expo Go when compatible; development builds and EAS otherwise |
| `desktop` | The Desktop Familiar | native desktop app, macOS app, Windows app, Linux app, tray, native menus | Tauri 2, Rust, Vite, React, TypeScript, Tailwind | Tauri build artifacts |
| `extension` | The Browser Enchantment | Chrome extension, Firefox extension, popup, content script, options page | WXT, React, TypeScript, Tailwind, Manifest V3 | Browser extension packages |
| `bot` | The Messenger Spirit | Discord bot, slash command, interaction endpoint | Hono, Cloudflare Workers, discord-interactions, D1 or KV | Cloudflare Workers |
| `game` | The Pocket Arcade | 3D browser game, arcade, touch controls | Three.js, Vite, TypeScript, Rapier, Howler.js | Cloudflare Workers static assets |
| `agent` | The Clockwork Golem | AI agent, tool calls, scheduled tasks | Cloudflare Agents SDK, Workers AI, Durable Objects, TypeScript | Cloudflare Workers |
| `art` | The Living Canvas | generative art, seeded animation, interactive canvas | p5.js, WebGL, Vite, TypeScript | Local browser |
| `data` | The Scrying Glass | local data explorer, SQL, CSV, JSON, Parquet | DuckDB-Wasm, Observable Plot, React, Vite, TypeScript | Local browser |

## Shared Defaults

- Prefer Cloudflare Workers over Pages for deployed web/server surfaces.
- Use D1 by default; recommend PlanetScale for production relational workloads that need managed scale, branching, or MySQL compatibility.
- Do not use Neon.

## Starter Defaults

### `static`

- Use Astro 6, not Next.js, Gatsby, or Jekyll.
- Add Tailwind v4 through `@tailwindcss/vite`, not the deprecated Astro Tailwind integration.
- Add MDX, sitemap, and typed content collections.
- Use a coherent age-allowed Astro core plus first-party integration set. Do not mix fresh Astro integrations with older Astro core, and do not bypass the age gate.
- Deploy with `@astrojs/cloudflare`, `output: "server"`, Wrangler, and an explicit `deploy` script.
- Quality tools: `oxlint`, `oxfmt`, Prettier for `.astro`, `@astrojs/check`, TypeScript.

### `web`

- Use TanStack Start, not Next.js or Remix.
- Use Drizzle, not Prisma.
- Use Better Auth, not NextAuth or Auth.js.
- Use Stripe subscriptions through Customer Portal and Resend plus React Email.
- Use the TanStack Start C3 template and complete its interactive setup.
- Install Better Auth, env validation, Stripe, Resend, React Email, and shadcn/ui explicitly before building app pages.
- Treat current shadcn CLI setup as interactive or manually commit the generated config; do not rely on old flags like `--base-color neutral`.
- Run dev/build once before raw typecheck so TanStack generates `src/routeTree.gen.ts`.
- Configure Wrangler for Workers, including compatibility flags needed by auth/runtime dependencies.
- Use D1 first; PlanetScale when production MySQL compatibility or managed branching matters.

### `api`

- Use Hono with `@hono/zod-validator`, `@hono/zod-openapi`, Zod, Drizzle, Drizzle Kit, and Workers.
- Check C3 flags and release age before using the catalog command: `pnpm create cloudflare@latest <app-name> --type=hello-world --lang=ts --no-deploy --no-open --no-git --accept-defaults`.
- Exercise a local D1 binding first. For authorized provisioning, use Wrangler and put the resulting binding in the config.
- For PlanetScale, use Drizzle's PlanetScale serverless path.
- Test routes and bindings with Workers-aware tests rather than mocking Cloudflare APIs when possible.

### `bot`

- Use HTTP interactions on Workers, not a long-running gateway process.
- Use `discord-interactions` for Discord signature verification and types.
- Store Discord public key, application id, and bot token as Worker secrets.
- Test signature verification, command dispatch, and deferred replies.

### `extension`

- Use WXT, not Plasmo or raw manifest scaffolding.
- Use React and TypeScript for UI surfaces.
- Use scoped Tailwind in content scripts through shadow DOM.
- Use WXT's built-in storage wrapper from `#imports`.
- Keep match patterns explicit; avoid `<all_urls>` unless truly needed.

### `mobile`

- The catalog baseline is Expo SDK 55. Verify package compatibility and release ages when scaffolding. Use SDK 56 only after all required SDK 56 packages are older than the three-day cutoff.
- Use Expo Router, not direct `@react-navigation/*` imports.
- Use NativeWind only when Tailwind-style utilities help. Do not build animation architecture around Reanimated unless the app needs it; some Expo templates may include Reanimated/worklets as dependencies.
- Use Zustand, TanStack Query, expo-sqlite, and Drizzle when the app needs those layers.
- Keep `app/` for routes only; put components and business logic under `src/`.
- Include an Expo health script when native dependencies are present, but verify monorepo/scratch false positives before treating doctor warnings as blockers.

### `desktop`

- Use Tauri 2, not Electron.
- Use React, Vite, TypeScript, Tailwind, and Rust commands.
- Use Biome for this starter's JS formatting/linting because the website prompt explicitly chooses it.
- Add required Tauri plugins explicitly: store, window-state, global-shortcut, and updater when the prompt asks for those features.
- Route every Rust-to-JS bridge call through a typed wrapper.
- Add Rust `fmt`, `clippy`, and test checks.

### `cli`

- Use Go 1.26+ and Cobra, not Node-based CLI scaffolding.
- Add Viper only when persistent config or env binding is required.
- Use Go modules, pure command functions, table-driven tests, and `text/tabwriter` for tabular output.
- Build to local cross-platform-ready binaries and release with goreleaser.
- Run `make check`, `make build`, and the compiled binary's `--help` before completion.

## Cantrip Defaults

Keep each cantrip focused on one experience. Use Vitest for tests.

### `game`

- Choose one core move. Use procedural geometry, fixed-step physics, keyboard and touch input, and audio after interaction.
- Include mute, reduced motion, pause on focus loss, a local best score and instant restart. Test scoring and restart, then play at desktop and phone sizes.

### `agent`

- Define one job and start with a manual run. Bound time and tool calls, persist per-user progress and schedule only recurring work.
- Show progress and a stop control. Authenticate users, validate tool inputs, isolate secrets, redact logs and require approval of each consequential payload. Test denial, cancellation and duplicate prevention with fake tools.

### `art`

- Offer a new seed, a palette picker and two visible controls. Seed randomness and noise. Encode the seed, controls, pointer and frame in a link that opens paused.
- Include touch, fullscreen, reduced motion and 2× PNG export. Verify the shared frame and exported composition.

### `data`

- Run DuckDB-Wasm in a Web Worker with local assets, in-memory files and no outbound requests during analysis.
- Include a sample dataset and a Clear data action. Support CSV, JSON and Parquet, type inference, missing values, pagination, filters, editable SQL and SVG chart export. Verify sample totals and offline analysis.

## Ambiguity Rules

- “Dashboard for my CSV files” fits `data` when files stay on the device. A shared dashboard with accounts fits `web`.
- Choose `game` for scoring, obstacles and retries, and `art` for a visual composition users remix or export.
- Choose `bot` for Discord command handling. Choose `agent` when the core job needs stateful tool use and approvals, even if Discord is one input.

- If the user asks for a marketing site with a contact form, choose `static` unless they need auth, billing, or a database.
- If the user asks for a dashboard with users, teams, billing, or transactional email, choose `web`.
- If the user asks for server endpoints consumed by another client, choose `api`.
- For continuous Discord gateway events, explain that the HTTP interaction starter alone cannot receive those events.
- If the user asks for desktop plus web, ask whether native OS integration or web deployment matters more.
- If the user asks for mobile plus web, ask whether phone-native APIs are required. Choose `mobile` when they are.
