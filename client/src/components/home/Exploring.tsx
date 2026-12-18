import { RichText } from "@/components/RichText";
import { home } from "@/content/home";

export function Exploring() {
  return (
    <section className="shell section" aria-labelledby="explore-title">
      <div className="section-head">
        <p className="kicker">{home.exploring.kicker}</p>
        <h2 className="chapter" id="explore-title">
          {home.exploring.title}
        </h2>
        <p>
          <RichText parts={home.exploring.lead} />
        </p>
      </div>
      <ul className="explore">
        {home.exploring.topics.map((topic) => (
          <li key={topic.title}>
            <strong>{topic.title}</strong>
            <span>{topic.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
