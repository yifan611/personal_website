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
  entries: WorkEntry[];
  notes: Note[];
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
};
