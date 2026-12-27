# Editing the site

Install once from the repo root, then start the local site:

```bash
pnpm install
pnpm dev
```

Open http://127.0.0.1:5173/

## Where wording lives

Everything about Yifan lives in the private file `draft/me.md`. The site reads that file when it starts and again when it builds. Homepage sentences, About, jobs, JobLight, contact facts, and `llms.txt` all come from it. The public repository shows `draft/SOURCE.md` instead of the full source.

`client/src/pages/Home.tsx` only chooses the order of the homepage sections. Each section’s layout is the matching component in `client/src/components/home/`.

Page titles and short labels that are not personal facts live in `client/src/content/pages.ts`.

Writing reminders live at the top of `draft/me.md` and in `docs/content.md`.

## Add a page

- Job or project: add an entry in `draft/me.md`, with a matching `<!-- entry:slug -->` section. A job appears at `/work/<slug>`. Set `kind: project` to serve it at `/projects/<slug>`.
- Note: add `draft/notes/<file-name>.md` with `title`, `description`, and `date`. Leave `draft: true` until it should be public. It appears at `/notes/<file-name>`.

`/work` still opens About at the work list. `/work/joblight` still opens `/projects/joblight`.

## Check the result

```bash
pnpm check
pnpm test
pnpm build
pnpm preview
```

`pnpm format` rewrites code formatting. It leaves `draft/` alone.
