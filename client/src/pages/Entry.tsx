import { Markdown } from "@/components/Markdown";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { pages } from "@/content/pages";
import type { WorkEntry } from "@/content/types";
import { NotFoundPage } from "./NotFound";

export function EntryPage({
  entry,
  backHref,
  backLabel,
}: {
  entry: WorkEntry | undefined;
  backHref: string;
  backLabel: string;
}) {
  if (!entry) return <NotFoundPage />;

  return (
    <>
      <DocumentTitle title={entry.title} description={entry.description} />
      <header className="shell page-intro">
        <SiteLink className="back" href={backHref}>
          {backLabel}
        </SiteLink>
        <p className="kicker">
          {entry.label} · {entry.place}
        </p>
        <h1 className="chapter">{entry.title}</h1>
        <p className="lead">{entry.summary}</p>
        <dl className="facts">
          <div>
            <dt>{pages.labels.role}</dt>
            <dd>{entry.role}</dd>
          </div>
          <div>
            <dt>{pages.labels.tools}</dt>
            <dd>{entry.tools.join(" · ")}</dd>
          </div>
        </dl>
      </header>
      <article className="shell prose">
        <Markdown>{entry.body}</Markdown>
        <p className="status">{entry.status}</p>
      </article>
    </>
  );
}
