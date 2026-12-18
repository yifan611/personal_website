import { home } from "./home";
import { pages } from "./pages";
import type { PageMeta, SiteContent } from "./types";

export function documentTitle(title: string) {
  return title === "Yifan Yang" ? "Yifan Yang" : `${title} · Yifan Yang`;
}

export function jobsOf(site: SiteContent) {
  return site.entries.filter((entry) => entry.kind !== "project").sort((a, b) => a.order - b.order);
}

export function projectsOf(site: SiteContent) {
  return site.entries.filter((entry) => entry.kind === "project").sort((a, b) => a.order - b.order);
}

export function allRoutes(site: SiteContent): PageMeta[] {
  return [
    { path: "/", title: home.title, description: home.description },
    { path: "/about", title: site.about.title, description: site.about.description },
    {
      path: "/projects",
      title: pages.projects.title,
      description: pages.projects.description,
    },
    ...projectsOf(site).map((entry) => ({
      path: `/projects/${entry.slug}`,
      title: entry.title,
      description: entry.description,
    })),
    { path: "/notes", title: pages.notes.title, description: pages.notes.description },
    ...site.notes.map((note) => ({
      path: `/notes/${note.slug}`,
      title: note.title,
      description: note.description,
    })),
    { path: "/contact", title: pages.contact.title, description: pages.contact.description },
    ...jobsOf(site).map((entry) => ({
      path: `/work/${entry.slug}`,
      title: entry.title,
      description: entry.description,
    })),
  ];
}

export function metaFor(site: SiteContent, path: string): PageMeta {
  return (
    allRoutes(site).find((route) => route.path === path) ?? {
      path,
      title: pages.notFound.title,
      description: pages.notFound.description,
    }
  );
}
