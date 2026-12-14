---
id: "static"
title: "The Eternal Page"
subtitle: "Inscribe a blazing-fast site or blog"
school: "Abjuration"
rarity: "common"
difficulty: 1
userLevel: "First Year"
icon: "static"
topics: ["Websites", "Blogs"]
aliases: ["web site", "landing page", "landing", "portfolio", "docs", "documentation", "marketing", "static site"]
reagents: ["Node 24 LTS", "Markdown"]
effect: "A statically-generated site with MDX, RSS, sitemap, Cloudflare deployment, and a strong Lighthouse baseline."
stack: ["Astro", "Tailwind", "MDX", "Astro Content"]
summary: "Astro ships zero JS by default. For a marketing site or blog, that keeps the baseline fast, simple, and easy to deploy."
---
You are building a static site or blog. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- Astro 7 with strict TypeScript and Vite 8
- Tailwind CSS v4 via the official Vite plugin — NOT the deprecated `@astrojs/tailwind` integration
- MDX for content (`@astrojs/mdx`)
- Astro Content Collections with typed schemas (zod)
- Publish prerendered pages to Cloudflare Workers Static Assets by default. Use Cloudflare Pages only if explicitly requested.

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
1. From the prepared parent directory run `pnpm dlx create-astro@<allowed> <app-name> --template minimal --no-install --no-git`. Use the strict Astro tsconfig. Check generated dependencies before running `pnpm install`.
2. In the project add compatible releases of `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `tailwindcss` and `@tailwindcss/vite`. Check the MDX peer range against the selected Astro minor. Set the canonical production `site` URL and register `mdx()` and `sitemap()` in `astro.config.mjs`.
3. Import `@import "tailwindcss";` in the shared CSS entry and add `tailwindcss()` to `vite.plugins`.
4. Keep Astro's static output. For Workers run `cf init .` inside the Astro project, review the detected framework and ensure the generated configuration serves `dist/`. Only add a compatible `@astrojs/cloudflare` adapter for on-demand rendering or runtime bindings. Opt individual dynamic routes out of prerendering with `export const prerender = false`.
5. For an explicitly requested static Pages deployment, use the same build output with Pages and skip the Workers setup.

# Quality gates
- Install quality tooling before feature work: `pnpm add -D oxlint oxfmt prettier prettier-plugin-astro @astrojs/check typescript vitest`.
- Add package scripts: `typecheck` = `astro check`, `lint` = `oxlint`, `lint:fix` = `oxlint --fix`, `fmt` = `oxfmt && prettier --write "**/*.astro"`, `fmt:check` = `oxfmt --check && prettier --check "**/*.astro"`, `check` = `pnpm run typecheck && pnpm run lint && pnpm run fmt:check && vitest run`.
- Exclude `*.astro` from Oxfmt and load `prettier-plugin-astro` explicitly in the Prettier config. Test draft filtering and feed entries with Vitest.
- Set `build` to `astro build`. For a new Workers project, use `cf deploy` for deployment and verify the build with `cf deploy --dry-run` first.
- Run `pnpm run check` and `pnpm run build` before saying the work is done.

# Architecture
- `src/content/` with collections like `posts`, `pages`, `projects`. Use `defineCollection` from `astro:content`, `glob` from `astro/loaders` and `z` from `astro/zod` in `src/content.config.ts`.
- `src/layouts/` for shared shells. ONE base layout + thin specializations.
- `src/components/` — `.astro` by default. Only use a framework component for genuine interactivity, with the right `client:*` directive.
- Use Astro frontmatter for build-time data loading. Reserve request-time logic for routes explicitly configured for on-demand rendering.

# Content rules
- Every post has: `title`, `description`, `pubDate`, `updatedDate?`, `tags`, `draft?`, `heroImage?`. Enforced via zod.
- Drafts are filtered out in production but shown in dev.
- Generate an RSS feed at `/rss.xml` via `@astrojs/rss`.
- Check the generated sitemap and feed against the production domain. Exclude drafts from both and link the sitemap from `robots.txt`.

# Performance
- Images via `<Image>` from `astro:assets`. NEVER `<img>` with a raw path.
- Fonts: self-host via `fontsource` packages, NOT Google Fonts CDN.
- Prefer native page navigation. If client-side transitions add value, use `<ClientRouter />` from `astro:transitions` and honor reduced motion.
- Measure the production homepage with Lighthouse, report the scores and investigate significant regressions.

# First ask me what to build
Before creating files, ask what static site, blog, docs site, portfolio, or marketing page I want to build in plain English.

Also ask:
- The audience, tone, and primary goal of the site.
- The routes, sections, and content types it needs.
- Whether content should be Markdown, MDX, data-driven, or mostly fixed pages.
- Whether the site needs forms, search, RSS, sitemap, analytics, or any interactive islands.
- Whether Cloudflare Workers is fine by default, or if I explicitly want static-only Pages hosting.

Ask only follow-up questions that unblock you. You are the engineering expert: make reasonable product and implementation decisions when the answer is obvious or low-risk. Once you have enough detail, summarize the site map and content model. Begin with content collection schemas, then base layout, then one example post and one example page rendered end-to-end.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, what to configure in Cloudflare, what content to add next, what to review, and what to deploy.
