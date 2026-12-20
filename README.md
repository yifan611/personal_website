# Yifan Yang

The personal website of Yifan Yang.

The site is organized around one line: **I turn business and customer questions into measurable problems, clearer decisions, and better products.** The public thread is **AI × Business × Data × Product**. The shorter form of that commitment is **Make the path visible**: analysis should help someone decide what to do next, not only describe what already happened.

The path on the site is the one in the record. Yifan studied financial management at Donghua University and luxury brand management at Rennes School of Business, then the data analyst program at Hyper Island. Since 2023 the analytics work has been in Stockholm, from contract analysis through e-commerce, measurement implementation, and product analysis. Each job page says what was done, which tools were used, and where a result is unpublished. JobLight, a personal product in progress, is the current work and is not an employer.

The homepage states the idea and points to the work. About holds the biography and the path. Jobs, the project, and notes stay in `draft/` so the site does not keep a second copy of that wording.

Repository: [github.com/yifan611/personal_website](https://github.com/yifan611/personal_website)

The live address is added here when the site is deployed.

## Public pages

**Home.** The headline, a portrait, what Yifan does now and previously, selected work, the working method (Frame, Measure, Interpret, Enable), and questions that are not yet essays. The header and footer are shared with the other pages.

**About** (`/about`). Biography, the path from study through the Stockholm roles to JobLight, selected work, and languages and tools. The homepage points here. This page holds the detail.

**Work** (`/work/<name>`). One page for each role: Volvo Group, Data Edge, Circulaire, Rocket Revenue, and Brite Payments. `/work` opens the work list on About. A page stays at the level that is safe to share. Where a source states an outcome without a figure, the page does not add a number.

**Projects** (`/projects` and `/projects/<name>`). Things Yifan is building. JobLight is the published project and is marked in progress. `/work/joblight` redirects to `/projects/joblight`.

**Blog** (`/notes` and `/notes/<name>`). The navigation label is Blog. A note is a markdown file in `draft/notes/`. `draft: true` keeps it off the site. No note is published yet. The questions on the homepage are the list until one is written.

**Contact** (`/contact`). Email, LinkedIn, and GitHub for product analytics and business analytics roles.

**llms.txt** (`/llms.txt`). A factual index for search and AI assistants, generated from the same draft files as the pages.

## Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS v4, and a small shadcn-style button
- Routing: Wouter, with one static HTML file per route written at build time
- Content: Markdown and `profile.json` in `draft/`, read at dev and build time
- Deployment: static output in `dist/`, published with the settings in `vercel.json`
- Checks: `pnpm check` for TypeScript, `pnpm test` for routes and draft content

## Local development

From the repository root:

```bash
pnpm install
pnpm dev        # http://127.0.0.1:5173/
```

| Command | What it does |
| --- | --- |
| `pnpm check` | TypeScript check |
| `pnpm test` | Route and content checks |
| `pnpm build` | Check, then a production build with one HTML file per page |
| `pnpm preview` | Serve that build at http://127.0.0.1:4173/ |
| `pnpm format` | Format code with Prettier. It leaves `draft/` alone |

Before treating a change as ready, run `pnpm check` and `pnpm test`. Use `pnpm build` when the change affects a page, a route, or the build itself, then open the changed URL with `pnpm preview`.

## Project structure

```
client/src/pages/         Home, About, Projects, Blog, Contact, job pages
client/src/components/home/   One homepage section each
client/src/components/site/   Header, footer, and links
client/src/content/       Homepage wording and page labels
client/public/            Portrait and tab icon
draft/                    About, jobs, projects, notes, profile, llms.txt
scripts/                  Reads draft/ and writes one HTML file per route
tests/                    Checks that routes still match the draft files
docs/editing.md           Where to edit a page
```

## Edit a page

| Change | Edit |
| --- | --- |
| Homepage thesis, method, questions | `client/src/content/home.ts` |
| Homepage section order | `client/src/pages/Home.tsx` |
| Section layout | The matching file in `client/src/components/home/` |
| Biography | `draft/about.md` |
| A job or project | `draft/projects/<name>.md` |
| A note | `draft/notes/<name>.md` |
| Email, LinkedIn, languages, tools | `draft/profile.json` |
| Colour, type scale, spacing | `client/src/styles/tokens.css` |

A job file is served at `/work/<file-name>`. Set `kind: project` to serve it at `/projects/<file-name>` instead. A note needs `title`, `description`, and `date`.

`node_modules/` and `dist/` are not part of the repository. Vercel builds with `pnpm build` and publishes `dist/`.
