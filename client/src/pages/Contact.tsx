import { DocumentTitle } from "@/components/site/DocumentTitle";
import { SiteLink } from "@/components/site/SiteLink";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export function ContactPage() {
  const { profile } = site;
  const links = [
    profile.email ? { href: `mailto:${profile.email}`, label: profile.email } : null,
    profile.linkedin ? { href: profile.linkedin, label: pages.contact.linkedin } : null,
    profile.github ? { href: profile.github, label: pages.contact.github } : null,
  ].filter((link): link is { href: string; label: string } => link !== null);

  return (
    <>
      <DocumentTitle title={pages.contact.title} description={pages.contact.description} />
      <header className="shell page-intro">
        <SiteLink className="back" href="/">
          {pages.labels.home}
        </SiteLink>
        <p className="kicker">{pages.contact.kicker}</p>
        <h1 className="chapter">{pages.contact.heading}</h1>
        <p className="lead">
          {pages.contact.description} {profile.location}.
        </p>
        <div className="contact-links">
          {links.length > 0 ? (
            links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))
          ) : (
            <p className="placeholder">{pages.contact.empty}</p>
          )}
        </div>
      </header>
    </>
  );
}
