# Yifan Yang — Personal Website

A personal portfolio and writing site for Yifan Yang. It brings together a short biography, selected analytics work, independent projects, blog posts, and contact links.

The site is built as a static website. Page content lives mainly in Markdown files under `draft/`, while the page layouts and visual design live in `client/src/`.

## What’s on the site

- **Home** — introduction, approach to analytics, selected work, and topics being explored.
- **About** — biography, education, career path, selected work, languages, and tools.
- **Projects** — independently built products and tools, including Shining.
- **Blog** — articles and notes on analytics, business domains, product work, and AI.
- **Contact** — email and professional profile links.
- **Work pages** — case studies for professional roles, linked from About and the home page.

## Run locally

You need Node.js and pnpm. From the repository root:

```bash
pnpm install
pnpm dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The development server updates the site as you edit files.

## Update the content

Most public content is kept in `draft/` so it can be edited without changing page components.

| To update | Edit |
| --- | --- |
| Home page wording and section labels | `client/src/content/home.ts` and `client/src/content/pages.ts` |
| Biography and career path | `draft/about.md` |
| Job case study | The matching file in `draft/projects/` |
| Project such as Shining | The matching file in `draft/projects/` |
| Email, LinkedIn, GitHub, languages, or tools | `draft/profile.json` |
| Blog post | Add a Markdown file in `draft/notes/` |
| Page layout or navigation | Files in `client/src/pages/` and `client/src/components/` |
| Colors, typography, and spacing | `client/src/styles/tokens.css` and `client/src/styles/` |

### Add a project

Copy an existing file in `draft/projects/`, give the copy a descriptive filename, and set `kind: project` in its front matter. The filename becomes the page address, for example `draft/projects/my-tool.md` becomes `/projects/my-tool`.

### Add a blog post

Create a Markdown file in `draft/notes/` with a title, description, and date:

```md
---
title: A clear title
description: A short summary of the post.
date: 2026-12-18
draft: true
---

Write the post here.
```

Keep `draft: true` while the post is unfinished. Remove that line when it is ready to appear on the Blog page.

For fuller editing guidance, see [`docs/editing.md`](docs/editing.md).

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local development site |
| `pnpm check` | Check TypeScript for errors |
| `pnpm test` | Run content and route checks |
| `pnpm build` | Create the static production site in `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm format` | Format project files with Prettier |

## Project structure

```text
client/
  public/             Static images and icons
  src/
    components/       Shared site and home page components
    content/          Home page copy, page labels, and routes
    pages/            Page views
    styles/           Global styles and design tokens
docs/
  editing.md          Detailed content editing guide
draft/
  about.md            Biography and career path
  projects/           Work case studies and independent projects
  notes/              Blog posts and the post template
  profile.json        Contact details, languages, and tools
scripts/              Content loading and static page generation
tests/                Content checks
```

## Build and deployment

`pnpm build` generates the static site in `dist/`. The deployment settings are in [`vercel.json`](vercel.json); the configured build command is `pnpm build` and the output folder is `dist`.

## Links

- Website: add the public URL here when deployment is ready.
- GitHub repository: [yifan611/personal_website](https://github.com/yifan611/personal_website)
