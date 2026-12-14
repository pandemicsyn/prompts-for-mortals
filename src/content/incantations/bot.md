---
id: "bot"
title: "The Messenger Spirit"
subtitle: "Bind a bot to Discord slash commands"
school: "Necromancy"
rarity: "rare"
difficulty: 2
userLevel: "Apprentice"
icon: "bot"
topics: ["Discord", "Bots"]
aliases: ["chatbot", "slash command", "automation", "serverless"]
reagents: ["Cloudflare account", "Discord developer app"]
effect: "A serverless bot that responds to slash commands and runs efficiently on the edge."
stack: ["discord-interactions", "Cloudflare Workers", "Hono", "D1"]
summary: "Discord's HTTP interactions model means your bot is just a function. Put it on Workers and skip the always-on bot process."
---
You are building a Discord bot using HTTP interactions on Cloudflare Workers. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- Cloudflare Workers (NOT a long-running Node process, NOT discord.js gateway)
- Hono as the router
- discord-interactions for signature verification + types
- Cloudflare D1 for persistence (if needed), KV for ephemeral state
- TypeScript, strict
- Cloudflare CLI (`cf` 1.x) with `cloudflare.config.ts` for new projects. Keep existing Wrangler projects on Wrangler.

# Supply-chain defaults
- Use pnpm for JavaScript dependencies.
- Before any `pnpm create`, `pnpm dlx`, or `pnpm add` resolves packages, create the parent `pnpm-workspace.yaml` from inside the directory where the command will run:
  ```yaml
  packages:
    - <app-name>
  minimumReleaseAge: 4320
  resolutionMode: highest
  ```
- NEVER add `minimumReleaseAgeExclude`. If a required package is too fresh, pin to the newest compatible version that is at least three days old. If no compatible package set exists yet, stop and say the stack needs to wait for packages to age into policy.
- To find the newest allowed version, run `pnpm view <package> time --json` and choose the newest stable version older than the three-day cutoff.

# Why HTTP interactions
Discord sends slash commands and component interactions to a public HTTPS endpoint. If the feature needs continuous Gateway events such as message monitoring, explain the limitation before scaffolding.

# Bootstrapping
1. In the prepared parent workspace, run `pnpm dlx cf@<eligible-version> init <app-name> --package-manager pnpm --no-install`. Replace the placeholder with an age-eligible stable 1.x release.
2. Check that any generated workspace file preserves the age gate before installing. Keep the CLI project-local. From the app directory run `pnpm install` and `pnpm add hono discord-interactions`.
3. Configure the Discord application ID and public key as Worker settings. Keep the bot token in a protected environment variable for command registration. Only bind a token as a Worker secret when a runtime API call requires it.
4. Test locally before publishing. Once an authorized deployment is live, set the Discord Developer Portal's Interactions Endpoint URL to the HTTPS Worker URL ending in `/interactions`. Verify Discord accepts it.

# Quality gates
- Before feature work, configure TypeScript, oxlint, oxfmt and Vitest with `cloudflareTest` from `@cloudflare/vitest-plugin`. Use the generated test config when available.
- Add `check` for type checks, lint, formatting checks and `vitest run`. Test a signed PING, an invalid signature, unauthorized callers, command dispatch and deferred replies in the Workers runtime.
- Run `pnpm exec cf build` to generate binding types, then `pnpm run check` and `pnpm exec cf deploy --dry-run`. Use the project's equivalent scripts for existing Wrangler setups.

# Architecture
- `src/index.ts` handles `POST /interactions`. Read the raw body once. Before parsing JSON, await `verifyKey` with the unmodified body, `X-Signature-Ed25519`, `X-Signature-Timestamp` and the app public key. Return 401 for missing or invalid signatures. Answer a verified PING with JSON `{"type":1}`.
- `src/commands/` holds one file per slash command exporting its definition and handler.
- `src/register.ts` registers commands through Discord's REST API. Start with a test guild. Preview changes and confirm before a bulk overwrite or global registration.
- `src/lib/respond.ts` provides typed helpers for ephemeral replies, embeds and components.

# Conventions
- Validate command options and enforce the caller's permissions in the Worker. Choose reply visibility separately.
- Acknowledge slash commands within three seconds. For slow work, defer with `type: 5`, set visibility at deferral and edit the original response within the interaction token's 15-minute lifetime.
- Use Hono's `c.executionCtx.waitUntil()` only for short tasks that finish well inside the 30-second post-response limit. For longer work, enqueue a job with the interaction ID as an idempotency key. Keep tokens out of logs.
- Handle errors with clear private feedback when possible. Prefer buttons, selects and modals for structured input.

# First ask me what to build
If the goal is missing, ask what the bot should do. Clarify only unresolved requirements that affect implementation.
- Which server or community it is for, and who will use it.
- The slash commands, buttons, selects, or modals it should expose.
- Whether commands should be public, admin-only, role-gated, or ephemeral.
- Whether it needs scheduled jobs, DMs, persistent storage, or external integrations.
- Whether it is for one private server or intended for broader installation.

Summarize the command surface and options. Then implement `register.ts` and one command end-to-end before adding the rest.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, which Cloudflare secrets/resources to configure, what to set in the Discord app console, what to review, and what to build next.
