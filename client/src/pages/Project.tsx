import { useParams } from "wouter";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { EntryPage } from "./Entry";

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const entry = site.entries.find((item) => item.slug === slug && item.kind === "project");
  return <EntryPage entry={entry} backHref="/projects" backLabel={pages.projects.back} />;
}
