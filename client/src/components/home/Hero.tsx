import { buttonVariants } from "@/components/ui/button";
import { SiteLink } from "@/components/site/SiteLink";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="shell hero" aria-labelledby="thesis">
      <div className="hero-title">
        <div className="hero-portrait">
          <img src="/portrait.png?v=2" alt="Yifan Yang" width="819" height="819" />
        </div>
        <div className="hero-heading">
          <h1 className="display" id="thesis">
            {site.home.hero.headline}
          </h1>
          <p className="kicker">{site.home.hero.kicker}</p>
          <div className="lead prose">
            <p>{site.home.introduction}</p>
          </div>
          <div className="actions">
            {site.home.hero.actions.map((action) => (
              <SiteLink
                key={action.href}
                className={buttonVariants({ variant: "quiet" })}
                href={action.href}
              >
                {action.label}
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
