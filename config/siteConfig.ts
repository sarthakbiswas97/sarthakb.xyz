import { user } from "@/data/general";
import { experiences } from "@/data/experience";
import { Metadata } from "next";

const UPPERCASE_WORDS = new Set(["ai"]);

/**
 * Structured data and search snippets use proper case; the site copy itself stays lowercase.
 */
function toProperCase(text: string): string {
  return text.replace(/\w+/g, (word) =>
    UPPERCASE_WORDS.has(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)
  );
}

const currentExperience = experiences.reduce((latest, experience) =>
  experience.id > latest.id ? experience : latest
);

const currentPosition = {
  jobTitle: toProperCase(currentExperience.roles[0].title),
  employer: { name: toProperCase(currentExperience.company), url: currentExperience.website },
};

export const siteConfig = {
  name: user.name,
  title: user.name + " - " + user.role,
  description: `${currentPosition.jobTitle}, most recently at ${currentPosition.employer.name}. Focused on LLM post-training, agent architecture and ML systems: model alignment, memory and retrieval infrastructure, evaluation frameworks, and production inference.`,
  url: "https://sarthakb.xyz",
  ogImage: "/og.png",
  currentPosition,
  links: {
    twitter: "https://x.com/sarthak_bisws",
    huggingface: "https://huggingface.co/sarthakbiswas",
    github: "https://github.com/sarthakbiswas97",
    linkedin: "https://linkedin.com/in/sarthak-biswas",
  },
  creator: "@sarthak_bisws",
  authors: [
    {
      name: "Sarthak Biswas",
      url: "https://sarthakb.xyz",
    },
  ],
  keywords: [
    "Sarthak Biswas",
    "AI Engineer",
    "Machine Learning Engineer",
    "Post-training",
    "LLM Post-Training",
    "LoRA",
    "DPO",
    "GRPO",
    "LLM Evaluation",
    "LLM-as-a-judge",
    "Synthetic Data",
    "Knowledge Distillation",
    "vLLM",
    "FP8 Quantization",
    "LLM Inference",
    "RAG",
    "Agent Memory",
    "Reinforcement Learning",
    "PyTorch",
    "Hugging Face",
    "Libra AI",
    "PromptAnim",
  ],
};

const DEFAULT_OG_IMAGE = {
  url: siteConfig.ogImage,
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} - ${siteConfig.description}`,
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  article?: { publishedTime: string; tags: string[] };
};

/**
 * Next merges `openGraph` and `twitter` shallowly, so every page that sets its own title
 * must also restate the url, image and site name, or previews fall back to the home card.
 */
export function pageMetadata({ title, description, path, image, article }: PageMetadataInput): Metadata {
  const ogImage = image ? { ...image, width: 1200, height: 630 } : DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: new URL(path, siteConfig.url).toString(),
      siteName: siteConfig.name,
      locale: "en_US",
      images: [ogImage],
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, tags: article.tags }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: siteConfig.creator,
      creator: siteConfig.creator,
      images: [ogImage.url],
    },
  };
}

/**
 * Serialises JSON-LD for a script tag; `<` is escaped so content cannot close the tag.
 */
export function toJsonLdHtml(jsonLd: object): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

export const siteMetadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    site: siteConfig.creator,
    creator: siteConfig.creator,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: "/favicon.ico",
  },
};
