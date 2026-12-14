#!/usr/bin/env node
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const contentDir = fileURLToPath(new URL("../../../src/content/incantations/", import.meta.url));
const reference = readFileSync(new URL("../references/incantations.md", import.meta.url), "utf8");
const rows = new Map();
const errors = [];

for (const line of reference.split("\n")) {
  const match = line.match(/^\|\s*`([a-z0-9-]+)`\s*\|/);
  if (!match) continue;
  const id = match[1];
  if (rows.has(id)) errors.push(`Duplicate matrix row for ${id}`);
  const [, , title, cues, stack, target] = line.split("|").map(cell => cell.trim());
  if (!cues || !stack || !target) errors.push(`Incomplete matrix row for ${id}`);
  rows.set(id, { title, stack, target });
}

const sections = new Map();
let kind;
for (const line of reference.split("\n")) {
  if (line.startsWith("## ")) kind = { "## Starter Defaults": "spell", "## Cantrip Defaults": "cantrip" }[line];
  const id = line.match(/^### `([a-z0-9-]+)`$/)?.[1];
  if (!id) continue;
  if (sections.has(id)) errors.push(`Duplicate defaults for ${id}`);
  sections.set(id, kind);
}

const ids = new Set();
for (const file of readdirSync(contentDir, { recursive: true })) {
  if (!file.endsWith(".md")) continue;
  const source = readFileSync(join(contentDir, file), "utf8");
  const { id, title, stack, kind = "spell" } = parse(source.split(/^---\s*$/m, 2)[1]);
  if (!id || ids.has(id)) errors.push(`Missing or duplicate ID in ${file}`);
  ids.add(id);
  const row = rows.get(id);
  if (row?.title !== title) errors.push(`${id}: expected matrix title "${title}"`);
  if (sections.get(id) !== kind) errors.push(`${id}: missing ${kind} defaults`);
  for (const tool of stack) {
    if (!`${row?.stack}, ${row?.target}`.includes(tool)) errors.push(`${id}: missing ${tool} in matrix`);
  }
}
for (const id of new Set([...rows.keys(), ...sections.keys()])) {
  if (!ids.has(id)) errors.push(`Missing from website: ${id}`);
}
if (errors.length || !ids.size) {
  console.error(errors.join("\n") || "No prompts found");
  process.exit(1);
}
console.log(`Incantation sync OK: ${ids.size} starters with matching titles, stack coverage and defaults.`);
