# Editing the site

Install once from the repo root, then start the local site:

```bash
pnpm install
pnpm dev
```

Open http://127.0.0.1:5173/

## Where wording lives

Homepage sentences live in `client/src/content/home.ts`. `client/src/pages/Home.tsx` only chooses the order of the sections. Each section’s layout is the matching component in `client/src/components/home/`.

About, each job, each project, and each note live in `draft/`. The site reads those files when it starts and again when it builds. Do not paste the same paragraph into a component.

Page titles and short labels that are not part of a case study live in `client/src/content/pages.ts`.

Contact details, languages, and tools live in `draft/profile.json`.

## Add a page

- Job: copy a file in `draft/projects/`, keep `kind` unset or set it to `work`, and give it the next `order`. It appears at `/work/<file-name>` and in the selected-work lists.
- Project: same folder, with `kind: project`. It appears at `/projects/<file-name>`.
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
