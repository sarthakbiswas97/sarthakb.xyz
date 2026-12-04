# sarthakb.xyz

My personal site: selected post-training work, writing, projects and a photo gallery.
Next.js + Tailwind, MIT licensed — see LICENSE.

## Features

- Responsive layout for desktop and mobile.
- Dark mode with next-themes; post charts have a dark variant.
- Blog posts from Markdown in content/blog/, plus project pages.
- Gallery: optional photo gallery, enabled when GALLERY_JSON_ENDPOINT is set.
- Console: hidden terminal easter egg (press "console"), with themes.
- Analytics & SEO: PostHog, Vercel Analytics, JSON-LD, sitemap, /llms.txt.

## Tech Stack

- Framework: [Next.js](https://nextjs.org/)
- Package Manager: [Bun](https://bun.sh/)
- Styling: [Tailwind CSS](https://tailwindcss.com/)
- Language: TypeScript
- Animations: [Framer Motion](https://www.framer.com/motion/)
- State Management: [Zustand](https://github.com/pmndrs/zustand)
- Icons: [Lucide React](https://lucide.dev/)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sarthakbiswas97/sarthakb.xyz.git
cd sarthakb.xyz
```

### 2. Install dependencies

You can use the provided Makefile or use bun directly:

```bash
make install
# or
bun install
```

### 3. Set up environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Every variable is optional:
the gallery, PostHog, Search Console verification, and the Cloudinary keys used by
`scripts/cloudinary-folder-urls.ts`.

### 4. Run the development server

Using the Makefile:

```bash
make fast
```

Or using bun directly:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 5. Check before committing

```bash
make lint      # or: bun run lint
bunx tsc --noEmit
```

The husky pre-commit hook runs both.

## Customization

Most of the personal information is centralized in the data/ and config/ directories for easy updates.

### Personal Info
Update data/general.ts with your name, role and socials.

### Projects, Experience & Work
- Edit data/projects.ts to showcase your projects.
- Edit data/experience.ts to list your professional history.
- Edit data/work.ts to choose the selected work shown on the home page and at /work.
- Edit data/skills.ts to highlight your technical expertise.
- Add Markdown posts to content/blog/.

### Site Configuration
Update config/siteConfig.ts for SEO metadata, URL, and OpenGraph settings.

### Images
- `bun scripts/generate-og-images.ts` creates the site and blog preview images.
- `bun scripts/generate-post-charts.ts` renders the charts used in blog posts, each with a `-dark.png` variant.

## Project Structure

```text
├── app/              # Next.js App Router (pages & layouts)
├── components/       # Reusable UI & Home section components
├── config/           # Site-wide configuration & SEO
├── data/             # Content files (Projects, Skills, Experience)
├── lib/              # Blog and gallery utilities
├── public/           # Static assets (images, icons)
├── store/            # Zustand state management
└── providers/        # Theme provider
```

## License

Distributed under the MIT License. See LICENSE for more information.
