import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { promptLinks, siteName } from "../catalog";

export const GET: APIRoute = async ({ site }) => {
  const entries = (await getCollection("incantations"))
    .map(entry => entry.data)
    .sort((a, b) => a.title.localeCompare(b.title));
  const lines = [
    `# ${siteName}`,
    "",
    "> AI coding prompts for Claude and Codex. Spells scaffold full projects. Cantrips are short prompts for focused builds. Each Markdown link contains the complete copyable prompt.",
    "",
    `[All complete prompts in one file](${new URL("/llms-full.txt", site)})`,
  ];
  for (const kind of ["spell", "cantrip"]) {
    lines.push("", kind === "spell" ? "## Spells" : "## Cantrips", "");
    for (const entry of entries.filter(item => item.kind === kind)) {
      const url = new URL(promptLinks(entry.id).markdownUrl, site);
      lines.push(`- [${entry.title}](${url}): ${entry.subtitle}. Stack: ${entry.stack.join(", ")}.`);
    }
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
