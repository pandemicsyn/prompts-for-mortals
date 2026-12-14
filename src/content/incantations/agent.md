---
id: "agent"
kind: "cantrip"
title: "The Clockwork Golem"
subtitle: "Give a Cloudflare AI agent one job"
school: "Conjuration"
rarity: "epic"
difficulty: 4
userLevel: "Practitioner"
icon: "agent"
topics: ["AI", "Automation"]
aliases: ["artificial intelligence", "intelligence", "assistant", "scheduled tasks", "tools", "agents"]
reagents: ["Cloudflare account", "pnpm", "A task to automate"]
effect: "A persistent AI agent with typed tools, an activity log, and a stop button."
stack: ["Cloudflare Agents SDK", "Workers AI", "Durable Objects", "TypeScript"]
summary: "Hand off one repetitive task. Inspect each run and approve exactly what the agent intends to send or change."
---
Build an AI agent with the Cloudflare Agents SDK, Workers AI, Durable Objects and strict TypeScript. Ask which job I want to automate and what success looks like. If I need an example, draft a weekly digest from an RSS feed I choose.

Before installing, list the project under packages in the parent pnpm-workspace.yaml. Set minimumReleaseAge to 4320 and resolutionMode to highest. Allow no age exceptions.

- For a new Worker use Cloudflare CLI (`cf` 1.x) with `cloudflare.config.ts`. Export an `Agent` subclass from `agents`, declare its SQLite-backed Durable Object and bind Workers AI as `AI`. Keep existing Wrangler projects on Wrangler.
- Authenticate HTTP and WebSocket connections. Authorize the requested agent name against the signed-in user before forwarding to `routeAgentRequest`. Store private run state in that user's instance.
- Start manually. Schedule only recurring jobs. Limit run time and tool calls.
- Expose only the typed tools this job needs. Validate inputs, treat fetched content as untrusted and keep secrets in Worker bindings.
- Show status, a redacted activity log, instructions and a stop button that cancels future work. Require explicit approval of the exact payload before sending, spending or modifying external data. Prevent duplicate actions on retry.

Before feature work, add a check script for type checks, lint, format checks and Vitest. Test cross-user isolation, denial, cancellation and retries with fake tools and mocked inference. Run `pnpm check`, `pnpm exec cf build` and `pnpm exec cf deploy --dry-run` or the existing Wrangler equivalents. Show me the required bindings and walk me through one safe trial.
