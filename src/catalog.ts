import { getCollection } from "astro:content";

export const siteName = "Prompts for Mere Mortals";

export function promptLinks(id: string) {
  return {
    pageUrl: `/prompts/${id}/`,
    markdownUrl: `/prompts/${id}.md`,
    promptUrl: `/api/incantations/${id}.json`,
  };
}

export async function findPrompt(id?: string) {
  return (await getCollection("incantations")).find(entry => entry.data.id === id);
}
