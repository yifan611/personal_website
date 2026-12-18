import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { WorkList } from "@/components/WorkList";
import { pages } from "@/content/pages";
import { projectsOf } from "@/content/routes";
import { site } from "@/content/site";

export function ProjectsPage() {
  const projects = projectsOf(site);

  return (
    <>
      <DocumentTitle title={pages.projects.title} description={pages.projects.description} />
      <header className="shell page-intro projects-page">
        <SiteLink className="back" href="/">
          {pages.labels.home}
        </SiteLink>
        <p className="kicker">{pages.projects.kicker}</p>
        <h1 className="chapter">{pages.projects.heading}</h1>
      </header>
      <section className="shell section projects-page">
        {projects.length > 0 ? (
          <WorkList entries={projects} hrefBase="/projects" />
        ) : (
          <p>{pages.projects.empty}</p>
        )}
      </section>
    </>
  );
}
