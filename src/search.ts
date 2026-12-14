import type { CollectionEntry } from "astro:content";

export function searchTerms(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function matchesPrompt(prompt: CollectionEntry<"incantations">["data"], terms: string[]) {
  const fields = [
    prompt.id, prompt.title, prompt.subtitle, prompt.kind, prompt.school,
    prompt.rarity, ...prompt.topics, ...prompt.stack,
  ];
  const words = searchTerms(fields.join(" "));
  const description = searchTerms([prompt.userLevel, prompt.summary, prompt.effect].join(" "));
  const query = terms.join(" ");
  for (const alias of prompt.aliases) {
    const parts = searchTerms(alias);
    // A phrase like "video game" shouldn't surface every game for "video".
    if (parts.length === 1) words.push(parts[0]);
    else if (parts.join(" ") === query) return true;
  }
  // Keep short names like Go out of prose and avoid matching "app" in "apprentice".
  return terms.every(term => {
    const matches = (word: string) => word === term || term === word + "s" || word === term + "s";
    return words.some(word => matches(word) || (term.length >= 3 && word.startsWith(term))) ||
      (term.length >= 3 && description.some(matches));
  });
}
