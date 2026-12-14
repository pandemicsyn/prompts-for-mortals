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
reagents: ["Cloudflare account", "pnpm", "A recurring task"]
effect: "A persistent AI agent with typed tools, an activity log, and a stop button."
stack: ["Cloudflare Agents SDK", "Workers AI", "Durable Objects", "TypeScript"]
summary: "Hand off one repetitive task. Inspect each run and approve exactly what the agent intends to send or change."
---
Build an AI agent with the Cloudflare Agents SDK, Workers AI, Durable Objects and strict TypeScript. Ask which job I want to automate and what success looks like. If I need an example, draft a weekly digest from an RSS feed I choose.

Before installing, list the project under packages in the parent pnpm-workspace.yaml. Set minimumReleaseAge to 4320 and resolutionMode to highest. Allow no age exceptions.

- Start with a manual run. Add a schedule only if the job repeats. Persist progress per user and bound each run by time and tool calls.
- Expose only the typed tools this job needs. Validate inputs, treat fetched content as untrusted and keep secrets in Worker bindings.
- Require sign-in. Show status, a redacted activity log, instructions and a stop button that cancels future work. Require explicit approval of the exact payload before sending, spending or modifying external data. Prevent duplicate actions on retry.

Before feature work, add a check script for type checks, lint, format checks and Vitest. Test denial, cancellation and retries with fake tools. Run pnpm check, pnpm build and a Wrangler deploy dry run. Show me the required bindings and walk me through one safe trial.
