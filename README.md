# prompts-for-mortals

Prompts for Mere Mortals is an Astro site that packages the supplied grimoire design as an interactive prompt catalog.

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

The collection also powers `/llms.txt` and `/sitemap.xml`. The dev and build commands generate social previews at `/og/<id>.png` from prompt metadata. Restart the dev server after changing preview text.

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
