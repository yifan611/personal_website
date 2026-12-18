# personal_branding

Public personal site for Yifan Yang. Biography, jobs, projects, and notes stay in `draft/`. The site renders them; it does not keep a second copy of that wording.

## Layout

| Path | Job |
| --- | --- |
| `client/src/pages/` | Route pages. The home page only sets section order. |
| `client/src/components/home/` | Homepage sections. |
| `client/src/components/site/` | Header, footer, and links. |
| `client/src/components/ui/` | Shared interface components. |
| `client/src/content/` | Typed homepage and page chrome. |
| `client/public/` | Static images and fonts, when there are any. |
| `draft/` | About, projects, notes, profile, and `llms.txt`. |
| `scripts/` | Reads `draft/` at build time and writes one HTML file per route. |
| `tests/` | Checks that routes still match the draft files. |
| `docs/` | How to edit a page. |

## Scripts

From `~/personal_branding`:

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local site at http://127.0.0.1:5173/ |
| `pnpm check` | TypeScript check |
| `pnpm test` | Route and content checks |
| `pnpm build` | Check, then production build with one HTML file per page |
| `pnpm preview` | Serve the production build at http://127.0.0.1:4173/ |
| `pnpm format` | Format the project with Prettier |

`pnpm install` once, before the first `pnpm dev`.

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

A job file is served at `/work/<file-name>`. Set `kind: project` to serve it at `/projects/<file-name>` instead. A note needs `title`, `description`, and `date`. `draft: true` keeps it off the site.

More detail is in `docs/editing.md`.

## Deploy

The production build is static HTML in `dist/`. Vercel uses `vercel.json`: build with `pnpm build`, publish `dist/`. Do not commit `node_modules/` or `dist/`.
