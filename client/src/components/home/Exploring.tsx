import { RichText } from "@/components/RichText";
import { site } from "@/content/site";

export function Exploring() {
  return (
    <section className="shell section" aria-labelledby="explore-title">
      <div className="section-head">
        <p className="kicker">{site.home.exploring.kicker}</p>
        <h2 className="chapter" id="explore-title">
          {site.home.exploring.title}
        </h2>
        <p>
          <RichText parts={site.home.exploring.lead} />
        </p>
      </div>
      <ul className="explore">
        {site.home.exploring.topics.map((topic) => (
          <li key={topic.title}>
            <strong>{topic.title}</strong>
            <span>{topic.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
