import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { About, Note, Profile, SiteContent, WorkEntry, WorkKind } from "../client/src/content/types";

export type LoadedDraft = {
  site: SiteContent;
  files: string[];
};

function read(file: string) {
  return fs.readFileSync(file, "utf8");
}

function asRecord(value: unknown, file: string): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  throw new Error(`${file} is missing frontmatter`);
}

function text(data: Record<string, unknown>, key: string, file: string) {
  const value = data[key];
  if (typeof value !== "string") throw new Error(`${file} is missing ${key}`);
  return value;
}

function strings(data: Record<string, unknown>, key: string, file: string) {
  const value = data[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${file} is missing ${key}`);
  }
  return value;
}

function dateStamp(value: unknown, file: string) {
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.valueOf())) throw new Error(`${file} has an invalid date`);
  return date.toISOString().slice(0, 10);
}

function loadProfile(file: string): Profile {
  const data = asRecord(JSON.parse(read(file)), file);
  return {
    name: text(data, "name", file),
    email: text(data, "email", file),
    linkedin: text(data, "linkedin", file),
    github: text(data, "github", file),
    location: text(data, "location", file),
    languages: strings(data, "languages", file),
    tools: strings(data, "tools", file),
  };
}

function loadAbout(file: string): About {
  const parsed = matter(read(file));
  const data = asRecord(parsed.data, file);
  const pathValue = data.path;
  if (!Array.isArray(pathValue)) throw new Error(`${file} is missing path`);
  return {
    title: text(data, "title", file),
    description: text(data, "description", file),
    intro: text(data, "intro", file),
    motto: text(data, "motto", file),
    mottoText: text(data, "mottoText", file),
    span: strings(data, "span", file),
    path: pathValue.map((stop, index) => {
      const item = asRecord(stop, `${file} path ${index + 1}`);
      return {
        name: text(item, "name", file),
        detail: text(item, "detail", file),
        href: typeof item.href === "string" ? item.href : undefined,
        current: item.current === true,
      };
    }),
    body: parsed.content.trim(),
  };
}

function loadWork(file: string): WorkEntry {
  const parsed = matter(read(file));
  const data = asRecord(parsed.data, file);
  const kindValue = data.kind ?? "work";
  if (kindValue !== "work" && kindValue !== "project") {
    throw new Error(`${file} has an unknown kind`);
  }
  const order = data.order;
  if (typeof order !== "number") throw new Error(`${file} is missing order`);
  return {
    slug: path.basename(file, ".md"),
    title: text(data, "title", file),
    description: text(data, "description", file),
    label: text(data, "label", file),
    place: text(data, "place", file),
    role: text(data, "role", file),
    order,
    kind: kindValue as WorkKind,
    summary: text(data, "summary", file),
    tools: strings(data, "tools", file),
    status: text(data, "status", file),
    body: parsed.content.trim(),
  };
}

function loadNote(file: string): Note | null {
  const parsed = matter(read(file));
  const data = asRecord(parsed.data, file);
  if (data.draft === true) return null;
  return {
    slug: path.basename(file, ".md"),
    title: text(data, "title", file),
    description: text(data, "description", file),
    date: dateStamp(data.date, file),
    body: parsed.content.trim(),
  };
}

function markdownFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => path.join(dir, name))
    .sort();
}

export function loadDraft(root: string): LoadedDraft {
  const draft = path.join(root, "draft");
  const profileFile = path.join(draft, "profile.json");
  const aboutFile = path.join(draft, "about.md");
  const llmsFile = path.join(draft, "llms.txt");
  const projectFiles = markdownFiles(path.join(draft, "projects"));
  const noteFiles = markdownFiles(path.join(draft, "notes"));
  const notes = noteFiles
    .map(loadNote)
    .filter((note): note is Note => note !== null)
    .sort((a, b) => b.date.localeCompare(a.date));

  return {
    site: {
      profile: loadProfile(profileFile),
      about: loadAbout(aboutFile),
      entries: projectFiles.map(loadWork),
      notes,
    },
    files: [profileFile, aboutFile, llmsFile, ...projectFiles, ...noteFiles],
  };
}
