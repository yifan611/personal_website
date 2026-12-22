export type Profile = {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  languages: string[];
  tools: string[];
};

export type AboutStop = {
  name: string;
  detail: string;
  href?: string;
  current?: boolean;
};

export type About = {
  title: string;
  description: string;
  intro: string;
  motto: string;
  mottoText: string;
  span: string[];
  path: AboutStop[];
  body: string;
};

export type WorkKind = "work" | "project";

export type WorkEntry = {
  slug: string;
  title: string;
  description: string;
  label: string;
  place: string;
  role: string;
  order: number;
  kind: WorkKind;
  summary: string;
  tools: string[];
  status: string;
  body: string;
};

export type Note = {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
};

export type SiteContent = {
  profile: Profile;
  about: About;
  home: HomeContent;
  entries: WorkEntry[];
  notes: Note[];
  facts: string;
};

export type TextPart = string | { text: string; href: string };

export type HomeContent = {
  title: string;
  description: string;
  hero: {
    kicker: string;
    headline: string;
    actions: { label: string; href: string }[];
  };
  introduction: string;
  now: {
    id: string;
    currentTitle: string;
    previousTitle: string;
    action: { label: string; href: string };
  };
  work: {
    id: string;
    kicker: string;
    title: string;
    lead: TextPart[];
  };
  approach: {
    id: string;
    kicker: string;
    title: string;
    steps: { name: string; text: string }[];
  };
  exploring: {
    kicker: string;
    title: string;
    lead: TextPart[];
    topics: { title: string; text: string }[];
  };
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
};
