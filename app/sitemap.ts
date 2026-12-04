import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { getAllPostsMeta } from "@/lib/blog";
import { projects } from "@/data/projects";
import { work } from "@/data/work";

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
] as const;

/**
 * Project dates are written as "april, 2026"; they mean the first of that month, in UTC.
 */
function parseProjectMonth(date: string): Date {
  const [month, year] = date.split(",").map((part) => part.trim().toLowerCase());
  const monthIndex = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  if (monthIndex === -1 || !/^\d{4}$/.test(year ?? "")) {
    throw new Error(`Project date "${date}" is not in the "month, yyyy" form`);
  }
  return new Date(Date.UTC(Number(year), monthIndex, 1));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const posts = getAllPostsMeta();
  const workSlugs = new Set(work.map((item) => item.slug));
  const latestPost = posts[0];
  const latestWorkPost = posts.find((post) => workSlugs.has(post.id));
  const latestPostDate = latestPost ? new Date(latestPost.date) : undefined;
  const latestWorkDate = latestWorkPost ? new Date(latestWorkPost.date) : undefined;

  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectDates = projects.map((project) => parseProjectMonth(project.date));
  const latestProjectDate = new Date(Math.max(...projectDates.map((date) => date.getTime())));

  const projectPages = projects.map((project, index) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: projectDates[index],
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: latestWorkDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/writes`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: latestProjectDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...(process.env.GALLERY_JSON_ENDPOINT
      ? [
          {
            url: `${baseUrl}/gallery`,
            changeFrequency: "weekly" as const,
            priority: 0.6,
          },
        ]
      : []),
    ...blogPosts,
    ...projectPages,
  ];
}
