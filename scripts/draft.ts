import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  About,
  HomeContent,
  Note,
  Profile,
  SiteContent,
  TextPart,
  WorkEntry,
  WorkKind,
} from "../client/src/content/types";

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

function parts(value: unknown, file: string): TextPart[] {
  if (!Array.isArray(value)) throw new Error(`${file} is missing a text list`);
  return value.map((item, index) => {
    if (typeof item === "string") return item;
    const record = asRecord(item, `${file} text ${index + 1}`);
    return { text: text(record, "text", file), href: text(record, "href", file) };
  });
}

function section(body: string, marker: string, file: string) {
  const token = `<!-- ${marker} -->`;
  const start = body.indexOf(token);
  if (start < 0) throw new Error(`${file} is missing ${token}`);
  const after = body.slice(start + token.length);
  const next = after.search(/\n<!-- (?:about|llms|entry:[a-z0-9-]+) -->/);
  return (next === -1 ? after : after.slice(0, next)).trim();
}

function loadMe(file: string): Omit<SiteContent, "notes"> {
  const parsed = matter(read(file));
  const data = asRecord(parsed.data, file);
  const profileData = asRecord(data.profile, file);
  const aboutData = asRecord(data.about, file);
  const homeData = asRecord(data.home, file);
  const hero = asRecord(homeData.hero, file);
  const now = asRecord(homeData.now, file);
  const nowAction = asRecord(now.action, file);
  const work = asRecord(homeData.work, file);
  const approach = asRecord(homeData.approach, file);
  const exploring = asRecord(homeData.exploring, file);
  const pathValue = aboutData.path;
  if (!Array.isArray(pathValue)) throw new Error(`${file} is missing path`);
  if (!Array.isArray(data.entries)) throw new Error(`${file} is missing entries`);
  if (!Array.isArray(hero.actions)) throw new Error(`${file} is missing home actions`);
  if (!Array.isArray(approach.steps)) throw new Error(`${file} is missing method steps`);
  if (!Array.isArray(exploring.topics)) throw new Error(`${file} is missing questions`);

  const profile: Profile = {
    name: text(profileData, "name", file),
    email: text(profileData, "email", file),
    linkedin: text(profileData, "linkedin", file),
    github: text(profileData, "github", file),
    location: text(profileData, "location", file),
    languages: strings(profileData, "languages", file),
    tools: strings(profileData, "tools", file),
  };
  const about: About = {
    title: text(aboutData, "title", file),
    description: text(aboutData, "description", file),
    intro: text(aboutData, "intro", file),
    motto: text(aboutData, "motto", file),
    mottoText: text(aboutData, "mottoText", file),
    span: strings(aboutData, "span", file),
    path: pathValue.map((stop, index) => {
      const item = asRecord(stop, `${file} path ${index + 1}`);
      return {
        name: text(item, "name", file),
        detail: text(item, "detail", file),
        href: typeof item.href === "string" ? item.href : undefined,
        current: item.current === true,
      };
    }),
    body: section(parsed.content, "about", file),
  };
  const home: HomeContent = {
    title: text(homeData, "title", file),
    description: text(homeData, "description", file),
    hero: {
      kicker: text(hero, "kicker", file),
      headline: text(hero, "headline", file),
      actions: hero.actions.map((action, index) => {
        const item = asRecord(action, `${file} action ${index + 1}`);
        return { label: text(item, "label", file), href: text(item, "href", file) };
      }),
    },
    introduction: text(homeData, "introduction", file),
    now: {
      id: text(now, "id", file),
      currentTitle: text(now, "currentTitle", file),
      previousTitle: text(now, "previousTitle", file),
      action: { label: text(nowAction, "label", file), href: text(nowAction, "href", file) },
    },
    work: {
      id: text(work, "id", file),
      kicker: text(work, "kicker", file),
      title: text(work, "title", file),
      lead: parts(work.lead, file),
    },
    approach: {
      id: text(approach, "id", file),
      kicker: text(approach, "kicker", file),
      title: text(approach, "title", file),
      steps: approach.steps.map((step, index) => {
        const item = asRecord(step, `${file} step ${index + 1}`);
        return { name: text(item, "name", file), text: text(item, "text", file) };
      }),
    },
    exploring: {
      kicker: text(exploring, "kicker", file),
      title: text(exploring, "title", file),
      lead: parts(exploring.lead, file),
      topics: exploring.topics.map((topic, index) => {
        const item = asRecord(topic, `${file} topic ${index + 1}`);
        return { title: text(item, "title", file), text: text(item, "text", file) };
      }),
    },
  };
  const entries: WorkEntry[] = data.entries.map((entry, index) => {
    const item = asRecord(entry, `${file} entry ${index + 1}`);
    const slug = text(item, "slug", file);
    const kindValue = item.kind ?? "work";
    if (kindValue !== "work" && kindValue !== "project") {
      throw new Error(`${file} has an unknown kind for ${slug}`);
    }
    const order = item.order;
    if (typeof order !== "number") throw new Error(`${file} is missing order for ${slug}`);
    return {
      slug,
      title: text(item, "title", file),
      description: text(item, "description", file),
      label: text(item, "label", file),
      place: text(item, "place", file),
      role: text(item, "role", file),
      order,
      kind: kindValue as WorkKind,
      summary: text(item, "summary", file),
      tools: strings(item, "tools", file),
      status: text(item, "status", file),
      body: section(parsed.content, `entry:${slug}`, file),
    };
  });

  return { profile, about, home, entries, facts: section(parsed.content, "llms", file) };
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
  const meFile = path.join(draft, "me.md");
  const noteFiles = markdownFiles(path.join(draft, "notes"));
  const notes = noteFiles
    .map(loadNote)
    .filter((note): note is Note => note !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
  const me = loadMe(meFile);

  return {
    site: { ...me, notes },
    files: [meFile, ...noteFiles],
  };
}
