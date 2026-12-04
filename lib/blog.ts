import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import rehypePrettyCode from "rehype-pretty-code";
import sharp from "sharp";
import type { Element, Root } from "hast";

const contentDir = path.join(process.cwd(), "content/blog");
const publicDir = path.join(process.cwd(), "public");

type ImageInParent = { parent: Root | Element; image: Element };

function collectImages(node: Root | Element, found: ImageInParent[]) {
  for (const child of node.children) {
    if (child.type !== "element") continue;
    if (child.tagName === "img") found.push({ parent: node, image: child });
    else collectImages(child, found);
  }
}

function localImagePath(src: string): string | null {
  if (!src.startsWith("/")) return null;
  const file = path.join(publicDir, src);
  return file.startsWith(publicDir + path.sep) && fs.existsSync(file) ? file : null;
}

/**
 * Gives local post images their intrinsic size (no layout shift), lazy loading, and a dark-mode
 * twin when `<name>-dark.png` exists. Both twins are rendered; globals.css shows the one that
 * matches the site's theme class.
 */
function rehypePostImages() {
  return async (tree: Root) => {
    const found: ImageInParent[] = [];
    collectImages(tree, found);

    for (const { parent, image } of found) {
      const src = String(image.properties.src ?? "");
      image.properties.loading = "lazy";
      image.properties.decoding = "async";

      const file = localImagePath(src);
      if (!file) continue;
      const { width, height } = await sharp(file).metadata();
      image.properties.width = width;
      image.properties.height = height;

      const darkSrc = src.replace(/\.png$/, "-dark.png");
      if (darkSrc === src || !localImagePath(darkSrc)) continue;
      image.properties.className = ["post-image-light"];
      const darkImage: Element = {
        ...image,
        properties: { ...image.properties, src: darkSrc, className: ["post-image-dark"] },
      };
      parent.children.splice(parent.children.indexOf(image) + 1, 0, darkImage);
    }
  };
}

export interface BlogPostMeta {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  ogImage?: string;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

export function getAllPostsMeta(): BlogPostMeta[] {
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"));

  const posts = files.map((filename) => {
    const id = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(contentDir, filename), "utf-8");
    const { data } = matter(raw);

    return {
      id,
      title: data.title,
      excerpt: data.excerpt,
      date: data.date,
      tags: data.tags ?? [],
      ogImage: data.ogImage,
    } as BlogPostMeta;
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  const filePath = path.join(contentDir, `${id}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, { theme: "github-light" })
    .use(rehypePostImages)
    .use(rehypeStringify)
    .process(content);

  return {
    id,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    tags: data.tags ?? [],
    ogImage: data.ogImage,
    contentHtml: String(result),
  };
}

export function getAllPostIds(): string[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}
