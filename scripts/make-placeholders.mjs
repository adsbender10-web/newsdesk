// Draws neutral placeholder photographs so layout and loading speed can be judged
// before real photographs are approved. Run: pnpm placeholders
import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";

const list = JSON.parse(
  await readFile(new URL("../src/content/sample/image-list.json", import.meta.url), "utf8"),
);
const outDir = new URL("../public/images/", import.meta.url);
await mkdir(outDir, { recursive: true });

const W = 1600;
const H = 900;

let written = 0;
for (const [index, { id, by }] of list.entries()) {
  if (by) continue; // a real photograph; never overwrite it
  written += 1;
  const hue = (index * 47) % 360;
  const horizon = 380 + ((index * 53) % 220);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="hsl(${hue},18%,62%)"/>
    <rect y="${horizon}" width="${W}" height="${H - horizon}" fill="hsl(${hue},20%,38%)"/>
    <circle cx="${300 + ((index * 131) % 1000)}" cy="${horizon - 90}" r="120" fill="hsl(${hue},22%,74%)"/>
    <text x="800" y="840" font-family="sans-serif" font-size="44" fill="#fff" text-anchor="middle">Placeholder: ${id}</text>
  </svg>`;
  const grain = await sharp({
    create: { width: W, height: H, channels: 3, noise: { type: "gaussian", mean: 128, sigma: 14 } },
  })
    .png()
    .toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: grain, blend: "soft-light" }])
    .jpeg({ quality: 70, mozjpeg: true })
    .toFile(new URL(`${id}.jpg`, outDir).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
}
console.log(`Wrote ${written} placeholder images.`);
