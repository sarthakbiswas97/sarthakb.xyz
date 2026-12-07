import { siteConfig } from "@/config/siteConfig";
import { getAllPostsMeta } from "@/lib/blog";
import { projects } from "@/data/projects";
import { user } from "@/data/general";
import { experiences } from "@/data/experience";
import { work } from "@/data/work";

export function GET() {
  const posts = getAllPostsMeta();

  const content = `# ${user.name}

> ${siteConfig.description}

## About

${user.hero.userExcerpt}

- Location: ${user.location}
- Role: ${user.role}
- Website: ${siteConfig.url}

## Links

- LinkedIn: ${user.socials.linkedin}
- GitHub: ${user.socials.github}
- Twitter: ${user.socials.twitter}
- Email: ${user.socials.mail}
- Hugging Face: ${user.socials.huggingface}

## Experience

${[...experiences]
  .sort((a, b) => b.id - a.id)
  .flatMap((exp) =>
    exp.roles.map(
      (role) =>
        `- ${role.title}, ${exp.company} (${role.period}): ${role.description}${
          role.details?.length
            ? "\n" + role.details.map((d) => `  - ${d.title}: ${d.description}`).join("\n")
            : ""
        }`
    )
  )
  .join("\n")}

## Selected Work

${work.map((item) => `- [${item.title}](${siteConfig.url}/blog/${item.slug}) (${item.period}, ${item.result}): ${item.summary}`).join("\n")}

## Blog Posts

${posts.map((post) => `- [${post.title}](${siteConfig.url}/blog/${post.id}): ${post.excerpt}`).join("\n")}

## Projects

${projects.map((p) => `- [${p.name}](${siteConfig.url}/projects/${p.slug}): ${p.content || p.description || ""}`).join("\n")}
${
  process.env.GALLERY_JSON_ENDPOINT
    ? `
## Gallery

- [Photo Gallery](${siteConfig.url}/gallery)
`
    : ""
}`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
