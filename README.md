# sarthakb.xyz

My personal site: selected post-training work, writing, projects and a photo gallery.
Next.js + Tailwind. A fork of [Ankur Gajurel](https://github.com/ankurgajurel)'s
portfolio template, MIT licensed — see LICENSE.

## Features

- Responsive Design: Fully responsive layout that looks great on desktop, tablet, and mobile.
- Smooth Animations: Powered by Framer Motion for a premium user experience.
- Dark Mode: Built-in theme switching with next-themes.
- Blog & Projects: Dynamic routing for blog posts and project showcases.
- Gallery: optional photo gallery, enabled when GALLERY_JSON_ENDPOINT is set.
- Console: hidden terminal easter egg (press "console"), with themes.
- Analytics & SEO: PostHog, Vercel Analytics, JSON-LD, sitemap, /llms.txt.
- Tech Stack: Next.js 16 (App Router), Tailwind CSS 4, TypeScript, Zustand, and Radix UI.

## Tech Stack

- Framework: [Next.js](https://nextjs.org/)
- Package Manager: [Bun](https://bun.sh/)
- Styling: [Tailwind CSS](https://tailwindcss.com/)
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

Create a .env.local file in the root directory and add the following:

```env
GALLERY_JSON_ENDPOINT=your_gallery_endpoint_url
```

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

## Customization

Most of the personal information is centralized in the data/ and config/ directories for easy updates.

### Personal Info
Update data/general.ts with your name, role, socials, and hobbies.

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
- `bun scripts/generate-post-charts.ts` renders the charts used in blog posts.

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

---

Template by [Ankur Gajurel](https://github.com/ankurgajurel) (MIT).
Content and modifications © 2026 Sarthak Biswas.
