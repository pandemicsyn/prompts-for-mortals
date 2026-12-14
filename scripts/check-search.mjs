import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { matchesPrompt, searchTerms } from "../src/search.ts";

const dir = new URL("../src/content/incantations/", import.meta.url);
const catalog = readdirSync(dir).filter(name => name.endsWith(".md")).map(name => {
  const source = readFileSync(new URL(name, dir), "utf8");
  return { kind: "spell", aliases: [], ...parse(source.split(/^---\s*$/m, 2)[1]) };
});
for (const [query, expected] of Object.entries({
  gam: ["game", "roblox"],
  app: ["desktop", "mobile", "web"],
  game: ["game", "roblox"],
  games: ["game", "roblox"],
  "  GaMe   ROBLOX  ": ["roblox"],
  "browser game": ["game"],
  "three.js": ["game"],
  "video games": ["game", "roblox"],
  video: ["video"],
  "3D model": ["blender"],
  "drum machine": ["music"],
  "AI": ["agent"],
  "Go": ["cli"],
  "art": ["art"],
  "platformer": ["roblox"],
})) {
  const terms = searchTerms(query);
  const ids = catalog.filter(item => matchesPrompt(item, terms)).map(item => item.id);
  assert.deepEqual(ids.sort(), expected, query);
}
console.log("Catalog search checks passed.");
