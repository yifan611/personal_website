import { buttonVariants } from "@/components/ui/button";
import { SiteLink } from "@/components/site/SiteLink";
import { home } from "@/content/home";

export function Hero() {
  return (
    <section className="shell hero" aria-labelledby="thesis">
      <div className="hero-title">
        <p className="kicker">{home.hero.kicker}</p>
        <div className="hero-portrait">
          <img src="/portrait.png?v=2" alt="Yifan Yang" width="819" height="819" />
        </div>
        <h1 className="display" id="thesis">
          {home.hero.headline}
        </h1>
        <div className="lead prose">
          <p>{home.introduction}</p>
        </div>
        <div className="actions">
          {home.hero.actions.map((action, index) => (
            <SiteLink
              key={action.href}
              className={buttonVariants({ variant: index === 0 ? "default" : "quiet" })}
              href={action.href}
            >
              {action.label}
            </SiteLink>
          ))}
        </div>
      </div>
    </section>
  );
}
