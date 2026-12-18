import { RichText } from "@/components/RichText";
import { WorkList } from "@/components/WorkList";
import { home } from "@/content/home";
import { jobsOf } from "@/content/routes";
import { site } from "@/content/site";

export function SelectedWork() {
  return (
    <section className="shell section" id={home.work.id} aria-labelledby="work-title">
      <div className="section-head">
        <p className="kicker">{home.work.kicker}</p>
        <h2 className="chapter" id="work-title">
          {home.work.title}
        </h2>
        <p>
          <RichText parts={home.work.lead} />
        </p>
      </div>
      <WorkList entries={jobsOf(site)} />
    </section>
  );
}
