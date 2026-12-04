// run with: bun scripts/generate-og-images.ts
// Writes public/og.png and any missing blog ogImage files (1200x630).

import * as fs from "fs";
import * as path from "path";
import matter from "gray-matter";
import sharp from "sharp";
import { user } from "../data/general";

const WIDTH = 1200;
const HEIGHT = 630;
const PUBLIC_DIR = path.join(process.cwd(), "public");
const BLOG_DIR = path.join(process.cwd(), "content/blog");

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const NO_BREAK_SPACE = " ";

function keepArrowWithPreviousWord(text: string): string {
  return text.replace(/ →/g, `${NO_BREAK_SPACE}→`);
}

function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of keepArrowWithPreviousWord(text).split(/[^\S ]+/)) {
    if ((line + " " + word).trim().length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function textBlock(
  lines: string[],
  { x, y, size, lineHeight, weight = 400, opacity = 1, family = "Georgia, serif" }: {
    x: number;
    y: number;
    size: number;
    lineHeight: number;
    weight?: number;
    opacity?: number;
    family?: string;
  }
): string {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * lineHeight}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="#111" fill-opacity="${opacity}">${escapeXml(line)}</text>`
    )
    .join("");
}

function frame(inner: string): string {
  return `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f7f5f0"/>
  <rect x="40" y="40" width="${WIDTH - 80}" height="${HEIGHT - 80}" fill="none" stroke="#111" stroke-opacity="0.15"/>
  ${inner}
  <text x="80" y="${HEIGHT - 80}" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#111" fill-opacity="0.6">sarthakb.xyz</text>
</svg>`;
}

async function render(svg: string, outPath: string) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(outPath);
  console.log("wrote", path.relative(process.cwd(), outPath));
}

async function siteImage() {
  const name = user.name.replace(/\b\w/g, (c) => c.toUpperCase());
  const inner =
    textBlock([name], { x: 80, y: 220, size: 96, lineHeight: 100 }) +
    textBlock([user.hero.subtitle], { x: 80, y: 290, size: 40, lineHeight: 48, opacity: 0.75 }) +
    textBlock(wrap(user.hero.userExcerpt, 62), {
      x: 80,
      y: 380,
      size: 28,
      lineHeight: 40,
      opacity: 0.7,
      family: "Helvetica, Arial, sans-serif",
    });
  await render(frame(inner), path.join(PUBLIC_DIR, "og.png"));
}

async function blogImages() {
  for (const file of fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"))) {
    const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf-8"));
    if (!data.ogImage) continue;
    const outPath = path.join(PUBLIC_DIR, data.ogImage);
    if (fs.existsSync(outPath)) continue;
    const titleLines = wrap(data.title, 34).slice(0, 4);
    const inner =
      textBlock(titleLines, { x: 80, y: 170, size: 54, lineHeight: 66 }) +
      textBlock([`writes · ${data.date}`], {
        x: 80,
        y: 170 + titleLines.length * 66 + 40,
        size: 26,
        lineHeight: 32,
        opacity: 0.6,
        family: "Helvetica, Arial, sans-serif",
      });
    await render(frame(inner), outPath);
  }
}

await siteImage();
await blogImages();
