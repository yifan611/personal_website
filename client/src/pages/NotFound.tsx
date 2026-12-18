import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { pages } from "@/content/pages";

export function NotFoundPage() {
  return (
    <>
      <DocumentTitle title={pages.notFound.title} description={pages.notFound.description} />
      <header className="shell page-intro">
        <p className="kicker">{pages.notFound.kicker}</p>
        <h1 className="chapter">{pages.notFound.heading}</h1>
        <p className="lead">
          <SiteLink href="/">{pages.notFound.link}</SiteLink>
        </p>
      </header>
    </>
  );
}
