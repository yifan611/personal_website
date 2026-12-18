import { useParams } from "wouter";
import { Markdown } from "@/components/Markdown";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { NotFoundPage } from "./NotFound";

export function NotePage() {
  const { slug } = useParams<{ slug: string }>();
  const note = site.notes.find((item) => item.slug === slug);
  if (!note) return <NotFoundPage />;

  return (
    <>
      <DocumentTitle title={note.title} description={note.description} />
      <header className="shell page-intro">
        <SiteLink className="back" href="/notes">
          {pages.notes.back}
        </SiteLink>
        <p className="kicker">
          <time dateTime={note.date}>{note.date}</time>
        </p>
        <h1 className="chapter">{note.title}</h1>
        <p className="lead">{note.description}</p>
      </header>
      <article className="shell prose">
        <Markdown>{note.body}</Markdown>
      </article>
    </>
  );
}
