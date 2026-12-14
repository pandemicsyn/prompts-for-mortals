import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

// Use the site's own fonts even on build servers with no system fonts.
for (const [family, weight] of [["titan-one", 400], ["nunito", 900]]) {
  const font = import.meta.resolve(`@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`);
  if (!GlobalFonts.registerFromPath(fileURLToPath(font), family)) throw new Error(`Missing ${family}`);
}

const template = await readFile("public/og-image.svg", "utf8");
const artwork = template.replace(/<text\b[^>]*>[^<]*<\/text>/g, "");

async function customPreview(id) {
  const path = `src/assets/social/${id}.png`;
  try {
    const bytes = await readFile(path);
    if (!bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) {
      throw new Error("Expected a PNG");
    }
    const image = await loadImage(bytes);
    if (image.width !== 1200 || image.height !== 630) throw new Error("Expected 1200 × 630 pixels");
    return bytes;
  } catch (error) {
    if (error.code !== "ENOENT") console.warn(`${path}: ${error.message}. Using generated preview.`);
    return null;
  }
}

async function preview(path, first, second, subtitle, footer, cantrip = false) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  const svg = cantrip ? artwork.replace("#17d0a4", "#ffc52d") : artwork;
  ctx.drawImage(await loadImage(Buffer.from(svg)), 0, 0);
  ctx.textAlign = "center";
  ctx.fillStyle = "#12051f";

  function line(text, size, x, y, width, font = "titan-one") {
    ctx.font = `${size}px "${font}"`;
    const fit = Math.min(size, Math.floor(size * width / ctx.measureText(text).width));
    ctx.font = `${fit}px "${font}"`;
    ctx.fillText(text, x, y);
  }

  line(first, 90, 692, 194, 710);
  line(second, 84, 692, 288, 710);
  line(subtitle, 42, 600, 372, 940, "nunito");
  line(footer, 44, 600, 488, 940);
  await writeFile(path, await canvas.encode("png"));
}

await preview("public/og-image.png", "Prompts", "for Mere Mortals",
  "Opinionated coding prompts for Claude and Codex", "promptsformortals.com");

const directory = "src/content/incantations";
await mkdir("public/og", { recursive: true });
for (const file of await readdir(directory, { recursive: true })) {
  if (!file.endsWith(".md")) continue;
  const source = await readFile(`${directory}/${file}`, "utf8");
  const { id, title, subtitle, kind } = parse(source.split(/^---\s*$/m, 2)[1]);
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Invalid prompt ID in ${file}`);
  const output = `public/og/${id}.png`;
  const custom = await customPreview(id);
  if (custom) {
    await writeFile(output, custom);
    continue;
  }
  const words = title.split(" ");
  const last = words.pop();
  const cantrip = kind === "cantrip";
  await preview(output, words.join(" "), last, subtitle,
    `${cantrip ? "Cantrip" : "Spell"}  •  Prompts for Mere Mortals`, cantrip);
}
