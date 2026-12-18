import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export function NotesPage() {
  return (
    <>
      <DocumentTitle title={pages.notes.title} description={pages.notes.description} />
      <header className="shell page-intro">
        <SiteLink className="back" href="/">
          {pages.labels.home}
        </SiteLink>
        <p className="kicker">{pages.notes.kicker}</p>
        <h1 className="chapter">{pages.notes.heading}</h1>
        <p className="lead">{pages.notes.description}</p>
      </header>
      <section className="shell section">
        {site.notes.length > 0 ? (
          <ol className="note-list">
            {site.notes.map((note) => (
              <li key={note.slug}>
                <SiteLink href={`/notes/${note.slug}`}>
                  <time className="proof-label" dateTime={note.date}>
                    {note.date}
                  </time>
                  <span>
                    <span className="claim">{note.title}</span>
                    <span className="proof-summary">{note.description}</span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ol>
        ) : (
          <p>{pages.notes.empty}</p>
        )}
      </section>
    </>
  );
}
