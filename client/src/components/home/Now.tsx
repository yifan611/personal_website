import { buttonVariants } from "@/components/ui/button";
import { SiteLink } from "@/components/site/SiteLink";
import { home } from "@/content/home";
import { site } from "@/content/site";
import type { AboutStop } from "@/content/types";

function RoleLine({ stop }: { stop: AboutStop }) {
  const name = stop.href ? <SiteLink href={stop.href}>{stop.name}</SiteLink> : <strong>{stop.name}</strong>;
  return (
    <li>
      {name}
      <span>{stop.detail}</span>
    </li>
  );
}

export function Now() {
  const stops = site.about.path;
  const current = stops.filter((stop) => stop.current);
  const previous = stops.filter((stop) => stop.href && !stop.current).slice().reverse();

  return (
    <section className="shell section now" id={home.now.id} aria-labelledby="now-title">
      <div className="now-list">
        {current.length > 0 ? (
          <>
            <h2 className="chapter" id="now-title">
              {home.now.currentTitle}
            </h2>
            <ul>
              {current.map((stop) => (
                <RoleLine key={stop.name} stop={stop} />
              ))}
            </ul>
          </>
        ) : null}
        {previous.length > 0 ? (
          <>
            <h2 className="chapter" id={current.length > 0 ? undefined : "now-title"}>
              {home.now.previousTitle}
            </h2>
            <ul>
              {previous.map((stop) => (
                <RoleLine key={stop.name} stop={stop} />
              ))}
            </ul>
          </>
        ) : null}
        <SiteLink className={buttonVariants({ variant: "quiet" })} href={home.now.action.href}>
          {home.now.action.label}
        </SiteLink>
      </div>
      <aside className="now-note">
        <p className="kicker">About</p>
        <SiteLink className="now-demo" href="/projects/joblight" aria-label="Open the JobLight project">
          <img
            src="/joblight-demo.jpg"
            alt="JobLight turns one job posting into a connected application journey, from the job post through tracking, a role summary, a cover letter, interview prep, and feedback."
            width="1024"
            height="576"
          />
        </SiteLink>
        <p className="now-motto">{site.about.motto}</p>
        <p>{site.about.mottoText}</p>
      </aside>
    </section>
  );
}
