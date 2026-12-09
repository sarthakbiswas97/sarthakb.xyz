import type { NextConfig } from "next";
import { projects } from "./data/projects";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'video-downloads.googleusercontent.com',
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // Keep old links working: project pages used to live at numeric ids (/projects/1),
  // and the /work page was folded into /writes.
  async redirects() {
    return [
      ...projects.map((project) => ({
        source: `/projects/${project.id}`,
        destination: `/projects/${project.slug}`,
        permanent: true,
      })),
      { source: "/work", destination: "/writes", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
