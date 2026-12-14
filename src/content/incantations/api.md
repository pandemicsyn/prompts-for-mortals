---
id: "api"
title: "The Server Keep"
subtitle: "Erect a fast API at the edge"
school: "Abjuration"
rarity: "epic"
difficulty: 3
userLevel: "Practitioner"
icon: "api"
topics: ["Backend", "APIs"]
aliases: ["back end", "REST", "serverless", "database", "webhook", "server"]
reagents: ["Node 24 LTS", "Cloudflare account"]
effect: "A typed, validated, rate-limited HTTP API deployed worldwide on the edge with a practical free-tier path."
stack: ["Hono", "Cloudflare Workers", "Drizzle", "D1 or PlanetScale", "Zod"]
summary: "Hono keeps the API small, typed, and fast. Run it on Workers first, with a clean path to Bun, Node, or Deno when needed."
---
You are building an HTTP API. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- Hono as the framework (works on Workers, Bun, Node — pick Workers unless told otherwise)
- Cloudflare Workers with generated binding types
- Drizzle ORM
- Database: Cloudflare D1 by default; PlanetScale for production relational workloads. Do not use Neon.
- Zod 4 via `@hono/zod-openapi` for documented routes. Use `@hono/zod-validator` only for plain Hono routes without an OpenAPI schema.
- TypeScript, strict
- pnpm

# Supply-chain defaults
- Use a current Node 24 LTS patch and pnpm. Check package engine requirements before scaffolding.
- Before any `pnpm create`, `pnpm dlx`, or `pnpm add` resolves packages, create the parent `pnpm-workspace.yaml` from inside the directory where the command will run:
  ```yaml
  packages:
    - <app-name>
  minimumReleaseAge: 4320
  resolutionMode: highest
  ```
- NEVER add `minimumReleaseAgeExclude`. If a required package is too fresh, pin to the newest compatible version that is at least three days old. If no compatible package set exists yet, stop and say the stack needs to wait for packages to age into policy.
- Resolve each scaffold CLI and plugin against `pnpm view <package> time --json`, engine requirements and peer ranges. Replace `<allowed>` below with the newest compatible stable version outside the cutoff. Skip automatic installation when scaffolding. If the generator writes a nested workspace file, merge the age settings into the effective workspace before installing.
- For fresh Workers projects use Cloudflare CLI 1.x (`cf`) and `cloudflare.config.ts`. Check `cf --version` and use an age-eligible release of the official `cf` package. For existing Wrangler projects keep their working configuration and scripts unless migration is requested. Never mix project configurations. Keep remote provisioning, production migrations and deployment separate from local validation and obtain permission before running them.

# Bootstrapping
1. From the prepared parent directory run `cf init <app-name> --package-manager pnpm --no-install`. Inspect generated package versions, workspace settings and the fixed Workers compatibility date before installing.
2. Inside the app run `pnpm install`, then add compatible releases of Hono 5, `@hono/zod-openapi`, Zod 4, `drizzle-orm` and dev dependency `drizzle-kit`. Keep the generated Worker entry path in sync with the project config.
3. For D1 configure a local `DB` binding, run `cf build` to refresh the generated types and initialize Drizzle from `c.env.DB`. For PlanetScale MySQL use `@planetscale/database` and Drizzle's PlanetScale serverless driver with credentials in Worker secrets.
4. Point `drizzle.config.ts` at `src/db/schema.ts`, select the matching SQL dialect and generate versioned SQL migrations. Validate them on a fresh local database.

# Quality gates
- Keep the Vite+ typecheck, format, lint and test tooling supplied by `cf init`. Inspect the generated scripts. Make `pnpm run check` cover type checking, lint, formatting verification and a single test run. Install missing tools before feature work.
- Keep the generated Workers Vitest config. For a standalone Vitest setup use `cloudflareTest()` from `@cloudflare/vitest-plugin` with a compatible Vitest version. Exercise the actual Worker and local bindings. Test a valid request, malformed input, denied access, pagination and the 429 response.
- Run `cf build` to generate types, then `pnpm run check` and `cf deploy --dry-run` before saying the work is done.

# Architecture
- `src/index.ts` — composes the app. Imports route modules and mounts them.
- `src/routes/<resource>.ts` — one file per resource. Exports an `OpenAPIHono` sub-app with typed bindings and request variables.
- `src/db/schema.ts` — Drizzle schema. `src/db/queries/` — typed query functions.
- `src/middleware/` — auth, rate limiting, logging.
- Every route handler does: validate → authorize → query → respond. No business logic in handlers — extract to `src/services/`.

# API conventions
- JSON only. Error shape: `{ error: { code, message, details? } }`. Codes are SCREAMING_SNAKE strings.
- Versioning via path: `/v1/...`. Never break v1.
- Pagination: cursor-based, `?cursor=...&limit=20`. Response includes `{ data, nextCursor }`.
- Auth via `Authorization: Bearer <token>`. Validate in middleware, attach `c.set('user', user)`.
- Rate limit with Cloudflare's built-in rate limiting binding. Different limits per route group.

# OpenAPI
- Define request and response schemas with `createRoute` and `z` from `@hono/zod-openapi`. Register handlers with `app.openapi()`, read validated input via `c.req.valid()` and map validation errors to the shared error envelope. Serve the generated spec at `/openapi.json` and point Scalar or Swagger UI at it from `/docs`.

# Operational
- Structured JSON logs via a tiny logger middleware. Include request id (`crypto.randomUUID()`) on every log line and in response headers.
- `/health` returns `{ ok: true, version }`. Used by uptime checks.
- Commit the SQL migrations. For D1 use `cf d1 migrations apply --help` to confirm the local target and migration directory, then run with `--local`. Document the production database ID and separate remote step. For PlanetScale, use a development branch and deploy request.

# First ask me what to build
Before creating files, ask what HTTP API I want to build in plain English.

Also ask:
- Who or what will consume the API.
- The core resources, actions, and relationships.
- What auth model is needed: API keys, user sessions, service tokens, or public endpoints.
- Whether it needs rate limits, webhooks, background jobs, or third-party integrations.
- Which database target I prefer, if I already know: D1 or PlanetScale.

Ask only follow-up questions that unblock you. You are the engineering expert: make reasonable product and implementation decisions when the answer is obvious or low-risk. Once you have enough detail, summarize the resource list and schema. Get sign-off, then implement one resource end-to-end with tests before moving on.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, which Cloudflare bindings/secrets to configure, what to test, what to deploy, and what to build next.
