import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { promptLinks, siteName } from "../catalog";

export const GET: APIRoute = async ({ site }) => {
  const entries = (await getCollection("incantations"))
    .sort((a, b) => a.data.title.localeCompare(b.data.title));
  const sections = entries.map(({ data, body }) => {
    const { pageUrl, markdownUrl } = promptLinks(data.id);
    return [
      `## ${data.title}`,
      data.subtitle,
      `[Prompt page](${new URL(pageUrl, site)}) · [Markdown](${new URL(markdownUrl, site)})`,
      (body ?? "").trim(),
    ].join("\n\n");
  });
  const introduction = `# ${siteName}\n\nEach section contains an independent coding prompt for Claude or Codex. Choose one for your project.`;
  return new Response([introduction, ...sections].join("\n\n---\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
