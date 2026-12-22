import { RichText } from "@/components/RichText";
import { WorkList } from "@/components/WorkList";
import { jobsOf } from "@/content/routes";
import { site } from "@/content/site";

export function SelectedWork() {
  return (
    <section className="shell section" id={site.home.work.id} aria-labelledby="work-title">
      <div className="section-head">
        <p className="kicker">{site.home.work.kicker}</p>
        <h2 className="chapter" id="work-title">
          {site.home.work.title}
        </h2>
        <p>
          <RichText parts={site.home.work.lead} />
        </p>
      </div>
      <WorkList entries={jobsOf(site)} />
    </section>
  );
}
