---
id: "web"
title: "The Web of Pixels"
subtitle: "Weave a full-stack web app with auth, db, and payments"
school: "Evocation"
rarity: "legendary"
difficulty: 4
userLevel: "Practitioner"
icon: "web"
topics: ["Web apps", "SaaS"]
aliases: ["fullstack", "dashboard", "website", "login", "subscriptions", "database", "payments"]
reagents: ["Node 24 LTS", "D1 or PlanetScale", "Stripe & Resend keys"]
effect: "A production-grade TanStack Start app: auth, database, billing, transactional email, deployed on Cloudflare Workers."
stack: ["TanStack Start", "Cloudflare Workers", "Drizzle", "Better Auth", "Stripe", "Resend"]
summary: "TanStack Start gives you full-stack React without betting the app on a single host. Workers, D1, PlanetScale, and Drizzle keep the deployment honest."
---
You are building a full-stack web application. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- TanStack Start with React and TanStack Router — NOT Next.js, NOT Remix, NOT a separate API
- TypeScript, strict mode
- Tailwind CSS + shadcn/ui (copy components in, don't install a kit)
- Drizzle ORM — NOT Prisma
- Better Auth for authentication — NOT NextAuth/Auth.js
- Stripe for payments (subscriptions via Customer Portal)
- Resend + React Email for transactional mail
- Hosted on Cloudflare Workers. Use Pages only when the app is truly static and has no server behavior.
- Database: Cloudflare D1 by default; PlanetScale for production relational workloads that need managed scale, branching, or MySQL compatibility. Do not use Neon.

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
1. From the prepared parent directory run `pnpm dlx @tanstack/cli@<allowed> create --help`. Scaffold a React TanStack Start project with pnpm, strict TypeScript and Tailwind using the installed CLI's options. Skip hosting add-ons and automatic installs. Review the manifest and run `pnpm install`.
2. Run `cf init .` in the app. Verify Cloudflare detected the full-stack project. Check the Cloudflare Vite plugin targets the `ssr` environment, runs before the TanStack Start plugin and uses `@tanstack/react-start/server-entry` unless you need a custom Worker entry. Verify a server route runs in the Workers runtime before adding authentication. Enable `nodejs_compat` for server dependencies that need Node APIs.
3. Initialize shadcn/ui in the existing project with `pnpm dlx shadcn@<allowed> init`. Check the CSS entry, aliases and theme variables before adding components.
4. Install `better-auth`, `@t3-oss/env-core`, `sonner`, `stripe`, `resend`, `react-email`, `zod`, `drizzle-orm` and dev dependency `drizzle-kit`. Add `@planetscale/database` only when targeting PlanetScale MySQL.
5. Configure D1 as a local Worker binding by default. Generate the Better Auth schema for the selected Drizzle provider and include it in migration generation. Mount the auth handler for GET and POST at `src/routes/api/auth/$.ts`. Verify sign-in, session cookies and sign-out on a protected route.

# Quality gates
- Install quality tooling before feature work: `pnpm add -D oxlint oxfmt vitest typescript`.
- Add package scripts: `typecheck` = `tsc --noEmit`, `lint` = `oxlint`, `lint:fix` = `oxlint --fix`, `fmt` = `oxfmt`, `fmt:check` = `oxfmt --check`, `test` = `vitest run`, `test:watch` = `vitest`, `check` = `pnpm run typecheck && pnpm run lint && pnpm run fmt:check && pnpm run test`.
- Keep `build`, `preview`, and `deploy` scripts explicit. For new Workers projects run `cf deploy --dry-run` before publishing with `cf deploy`. Test access denial, duplicate Stripe webhook delivery and a failed email using test credentials or fixtures.
- Run the TanStack dev server or build once before raw `tsc --noEmit` so `src/routeTree.gen.ts` exists.
- Run `pnpm run check` and `pnpm run build` before saying the work is done.

# Architecture
- Routes in `src/routes/`. Group authed app routes under a clear path/layout boundary that checks the Better Auth session server-side and redirects if missing.
- Marketing pages live in their own route group or layout boundary with no app chrome.
- Server functions live next to the route that uses them in an `actions.ts` or `server.ts` file. Validate input with `zod`. Always return a `{ ok, data?, error? }` shape.
- DB queries live in `src/db/queries/`. Components never import `db` directly.
- Database modules are split by driver: D1 uses Drizzle SQLite tables and Worker bindings; PlanetScale uses Drizzle MySQL tables and `@planetscale/database`.
- Better Auth lives in `src/lib/auth.ts` and uses `drizzleAdapter(db, { provider: "sqlite" })` for D1 or `provider: "mysql"` for PlanetScale. Add `tanstackStartCookies()` as the final Better Auth plugin.

# UI conventions
- Prefer server functions for mutations and loaders for route data. Keep client state local unless it must be shared.
- Pending states use skeletons or disabled controls that match the final layout.
- Errors render friendly recovery UI. NEVER a raw stack trace.
- Toasts via `sonner`. Modals via shadcn `Dialog`. Never `alert()`.

# Production checklist
- Env vars typed via `@t3-oss/env-core`. App refuses to start if any required binding or secret is missing.
- Rate limit auth + payment routes with Cloudflare rate limiting/WAF where available, or Upstash Ratelimit if the app needs an app-level fallback.
- Set up `pnpm db:generate` and `pnpm db:migrate` scripts. For D1, point the CLI at the generated SQL migrations directory and apply locally first using `cf d1 migrations apply` with `--local`. Require an explicit production target for remote changes. For PlanetScale, migrations target the PlanetScale branch workflow. Migrations are checked into git.
- Use Stripe Checkout for new subscriptions and the Customer Portal for management. Verify webhook signatures over the raw body, deduplicate event IDs and update entitlements server-side. Keep private keys in Worker secrets.
- Add a `/api/health` route and exercise it against the production build locally.

# First ask me what to build
Before creating files, ask what full-stack web app I want to build in plain English.

Also ask:
- Who the app is for and the first core workflow.
- Whether it needs users, teams, roles, invitations, permissions, or admin surfaces.
- Whether billing, subscriptions, transactional email, uploads, or notifications are needed.
- The main data objects and relationships.
- Whether D1 is acceptable by default, or if I already know I need PlanetScale.
- What should exist in the first usable version versus later.

Ask only follow-up questions that unblock you. You are the engineering expert: make reasonable product and implementation decisions when the answer is obvious or low-risk. Once you have enough detail, summarize the product scope and data model. Begin with the schema, then auth, then one full vertical slice (UI + action + query) end-to-end before adding more.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, what to configure, what to review, what to deploy to Cloudflare, and what to build next.
