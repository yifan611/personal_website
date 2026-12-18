import { Markdown } from "@/components/Markdown";
import { RichText } from "@/components/RichText";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { WorkList } from "@/components/WorkList";
import { pages } from "@/content/pages";
import { jobsOf } from "@/content/routes";
import { site } from "@/content/site";

export function AboutPage() {
  const { about, profile } = site;

  return (
    <>
      <DocumentTitle title={about.title} description={about.description} />
      <section className="about-mast" aria-labelledby="about-name">
        <div className="shell">
          <div className="about-identity">
            <div className="about-person">
              <img src="/portrait.png?v=2" alt="" width="819" height="819" />
              <div>
                <p className="kicker">{pages.about.kicker}</p>
                <h1 className="about-name" id="about-name">
                  {profile.name}
                </h1>
              </div>
            </div>
            <div className="about-bio">
              <p>{about.intro}</p>
              <p>
                <strong>{about.motto}</strong> {about.mottoText}
              </p>
            </div>
          </div>
          <p className="about-span">
            {about.span.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <ol className="path">
            {about.path.map((stop) => (
              <li key={stop.name}>
                <span
                  className={stop.current ? "path-mark is-now" : "path-mark"}
                  aria-hidden="true"
                />
                {stop.href ? (
                  <SiteLink href={stop.href} aria-current={stop.current ? "true" : undefined}>
                    {stop.name}
                  </SiteLink>
                ) : (
                  <strong>{stop.name}</strong>
                )}
                <span className="path-detail">{stop.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell section" id="work" aria-labelledby="work-title">
        <div className="section-head">
          <p className="kicker">{pages.about.workKicker}</p>
          <h2 className="chapter" id="work-title">
            {pages.about.workTitle}
          </h2>
          <p>{pages.about.workLead}</p>
        </div>
        <WorkList entries={jobsOf(site)} />
      </section>
      <article className="shell prose">
        <Markdown>{about.body}</Markdown>
        <h2>{pages.about.languagesTitle}</h2>
        <dl className="facts">
          <div>
            <dt>{pages.about.languagesLabel}</dt>
            <dd>{profile.languages.join(" · ")}</dd>
          </div>
          <div>
            <dt>{pages.about.toolsLabel}</dt>
            <dd>{profile.tools.join(" · ")}</dd>
          </div>
        </dl>
        <p>
          <RichText parts={pages.about.llms} />
        </p>
      </article>
    </>
  );
}
