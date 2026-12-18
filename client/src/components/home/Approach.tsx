import { home } from "@/content/home";

export function Approach() {
  return (
    <section className="shell section" id={home.approach.id} aria-labelledby="approach-title">
      <div className="section-head">
        <p className="kicker">{home.approach.kicker}</p>
        <h2 className="chapter" id="approach-title">
          {home.approach.title}
        </h2>
      </div>
      <ol className="method">
        {home.approach.steps.map((step, index) => (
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
