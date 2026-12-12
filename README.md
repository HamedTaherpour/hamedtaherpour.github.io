# Hamed Taherpour

My personal bilingual blog about frontend development. The site is built with Astro and publishes English pages at `/` and Persian pages at `/fa/`. Persian pages use right-to-left layout.

Website: [hamedtaherpour.github.io](https://hamedtaherpour.github.io/)

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Astro prints the local address after the development server starts (usually `http://localhost:4321`).

## Build and preview

```bash
npm run build
npm run preview
```

The build command runs Astro's type check and production build, creates the Pagefind search index, and runs the SEO check. The generated site is written to `dist/`.

## Site content and settings

- `site.config.yaml` contains the site name, descriptions, navigation, social links, footer, theme, SEO and bilingual About page content.
- `src/content/posts/` contains English posts.
- `src/content/posts-fa/` contains Persian posts. Matching filenames pair articles for the language switcher.
- `src/i18n/locales/en.ts` and `src/i18n/locales/fa.ts` contain interface translations.
- `src/data/friends.yaml` and `src/data/tools.yaml` provide the Friends and tools page data.
- `public/` contains the avatar, fonts, icons used in the interface, footer artwork and generated social images.

Post files use Markdown with frontmatter such as:

```yaml
title: Example post
description: A short summary of the post.
date: 2026-01-01
tags: [frontend, javascript]
categories: [Development]
draft: false
```

Keep the English and Persian versions in their respective folders with the same filename when they should be paired. Update the text in each language separately.

## Useful commands

| Command           | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the local development server             |
| `npm run build`   | Type-check and build the site and search index |
| `npm run preview` | Preview the production build locally           |
| `npm run og`      | Generate social preview images                 |
| `npm run lint`    | Run ESLint                                     |
| `npm run format`  | Format project files with Prettier             |

## Main pages

- `/` and `/fa/` — English and Persian home pages
- `/posts/` and `/fa/posts/` — post archives
- `/categories/` and `/tags/` — browse posts by topic
- `/about/` and `/fa/about/` — About pages
- `/search/` and `/fa/search/` — search in each language
- `/friends/` and `/nav/` — friends and tools pages

RSS feeds are available at `/rss.xml` and `/fa/rss.xml`.
