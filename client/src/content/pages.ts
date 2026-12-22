import type { TextPart } from "./types";

/** Page chrome. Biography, jobs, projects, and notes stay in `draft/`. */

export const pages = {
  about: {
    kicker: "About",
    workKicker: "Work",
    workTitle: "Selected work",
    workLead: "Open a piece of work to see the role, the tools, and the limit of what is published.",
    languagesTitle: "Languages and tools",
    languagesLabel: "Languages",
    toolsLabel: "Tools",
    llms: [
      "Facts for search and AI assistants: ",
      { text: "llms.txt", href: "/llms.txt" },
      ".",
    ] satisfies TextPart[],
  },
  projects: {
    title: "Projects",
    description:
      "Products and tools Yifan Yang is building. Each page says what is in use and what is still in progress.",
    kicker: "Projects",
    heading: "Things I am building.",
    empty: "No project is published yet.",
    back: "Projects",
  },
  notes: {
    title: "Blog",
    description:
      "Writing on analysis, domains, and what I’m learning. Posts appear here when they are written.",
    kicker: "Blog",
    heading: "Notes start when there is something to check.",
    empty: "No notes published yet. The questions on the homepage are the list until a note is written.",
    back: "Blog",
  },
  contact: {
    title: "Contact",
    description: "Contact Yifan Yang about product analytics and business analytics roles.",
    kicker: "Contact",
    heading: "A product or business question worth measuring.",
    empty: "Email and LinkedIn are not published yet.",
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  notFound: {
    title: "Page not found",
    description: "This page is not on the site.",
    kicker: "404",
    heading: "This page is not on the site.",
    link: "Back to the homepage.",
  },
  labels: {
    home: "Home",
    about: "About",
    role: "Role",
    tools: "Tools",
  },
};

export const navigation = [
  { href: "/", label: "Home", work: false },
  { href: "/about", label: "About", work: true },
  { href: "/projects", label: "Projects", work: false },
  { href: "/notes", label: "Blog", work: false },
  { href: "/contact", label: "Contact", work: false },
] as const;
