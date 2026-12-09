import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { getAllPostsMeta } from "@/lib/blog";
import { projects } from "@/data/projects";
import { parseProjectMonth } from "@/lib/dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const posts = getAllPostsMeta();
  const latestPost = posts[0];
  const latestPostDate = latestPost ? new Date(latestPost.date) : undefined;

  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectDates = projects.map((project) => parseProjectMonth(project.date));
  const latestProjectDate = new Date(Math.max(...projectDates.map((date) => date.getTime())));

  const projectPages = projects.map((project, index) => ({
    url: `${baseUrl}/projects/${project.slug}`,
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
