import { site } from "@/content/site";

export function Approach() {
  return (
    <section className="shell section" id={site.home.approach.id} aria-labelledby="approach-title">
      <div className="section-head">
        <p className="kicker">{site.home.approach.kicker}</p>
        <h2 className="chapter" id="approach-title">
          {site.home.approach.title}
        </h2>
      </div>
      <ol className="method">
        {site.home.approach.steps.map((step, index) => (
          <li key={step.name}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step.name}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
