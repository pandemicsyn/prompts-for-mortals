[![Prompts for Mere Mortals — a wizard cat conjuring code from a spellbook](.github/assets/cover.jpg)](https://promptsformortals.com/)

# Prompts for Mere Mortals

[Browse the grimoire](https://promptsformortals.com/) for coding prompts you can copy into Claude or Codex. Each one picks a stack, sets constraints, and tells your agent how to test what it builds.

Try a **spell** to [start a blog with Astro](https://promptsformortals.com/prompts/static/) or [build a full-stack app](https://promptsformortals.com/prompts/web/). For a smaller project, cast a **cantrip** to [make a Three.js game](https://promptsformortals.com/prompts/game/) or [paint with p5.js](https://promptsformortals.com/prompts/art/).

## Cast in a sandbox

Your own provider, such as boxd or Freestyle, hosts the sandbox. Beachside is the CLI your agent uses to manage it.

Use [The Pocket Dimension](https://promptsformortals.com/prompts/sandbox/) for an existing project. On a website, web app, API, game or generative art prompt, **Copy with Beachside CLI** includes sandbox instructions for Claude or Codex. Copying creates no resources.

Agents can run `beachside skill` to read the installed CLI’s guide. If the CLI is missing, start with [Beachside setup](https://beachside.run/setup.md). To make the guide discoverable in future sessions, run `beachside skill setup` as described in [Beachside’s agent skills guide](https://beachside.run/docs/agents/skills/).

## Development

```sh
pnpm install
pnpm run dev
```

The local site runs at `http://localhost:4321/`.

## Prompt Content

Incantations are Astro Content Collection entries, one prompt per Markdown file:

```text
src/content/incantations/static.md
src/content/incantations/web.md
src/content/incantations/api.md
```

Add or edit prompts by changing those files. Frontmatter is validated in `src/content.config.ts`; the Markdown body becomes the copyable prompt text.

Use `kind: "cantrip"` for short, focused builds. Entries default to `spell`. Keep the frontmatter ID stable because it determines the public URLs. For example, The Pocket Arcade has three formats.

- `/prompts/game/` serves the shareable HTML page with the complete prompt and structured data.
- `/prompts/game.md` serves the copyable Markdown body without frontmatter.
- `/api/incantations/game.json` supplies the catalog quick view.

Use `topics` for short labels shown on cards and `aliases` for alternate search terms people might type.

The collection also powers the [prompt index](https://promptsformortals.com/llms.txt), [full prompt collection](https://promptsformortals.com/llms-full.txt), and [sitemap](https://promptsformortals.com/sitemap.xml).

### Social previews

Add a finished 1200 × 630 PNG at `src/assets/social/<id>.png` to customize a prompt's share card. The dev and build commands use that artwork when available. Missing, unreadable or incorrectly sized images fall back to a card generated from the prompt metadata. Both versions use the same `/og/<id>.png` URL. Restart the dev server after changing artwork or preview text.

## Companion Skill

Install the Prompts for Mere Mortals companion skill:

```sh
npx skills add pandemicsyn/prompts-for-mortals --skill prompts-for-mortals
```

For a global install:

```sh
npx skills add pandemicsyn/prompts-for-mortals --skill prompts-for-mortals -g
```

The `--skill` flag selects only the companion skill and skips the repo’s development tools.

## Checks

```sh
node skills/prompts-for-mortals/scripts/check-incantation-sync.mjs
pnpm run check
pnpm run build
```

## Cloudflare Workers

This project uses `@astrojs/cloudflare` with `output: "server"` and a `wrangler.jsonc` worker config.

```sh
pnpm run deploy
```

Before deploying to `promptsformortals.com`, add the domain to the Cloudflare account and attach the route/custom domain to the Worker.
