import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { promptLinks } from "../catalog";

export const GET: APIRoute = async ({ site }) => {
  const entries = await getCollection("incantations");
  const paths = ["/", ...entries.map(({ data }) => promptLinks(data.id).pageUrl)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${new URL(path, site)}</loc></url>`).join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
