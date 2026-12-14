import type { APIRoute } from "astro";
import { findPrompt, promptLinks } from "../../catalog";

export const GET: APIRoute = async ({ params, site }) => {
  const entry = await findPrompt(params.id);
  if (!entry) return new Response("Prompt not found", { status: 404 });

  const canonical = new URL(promptLinks(entry.data.id).pageUrl, site);
  return new Response((entry.body ?? "").trim(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${canonical}>; rel="canonical"`,
    },
  });
};
