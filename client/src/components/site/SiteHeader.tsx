import { useLocation } from "wouter";
import { navigation } from "@/content/pages";
import { site } from "@/content/site";
import { SiteLink } from "./SiteLink";

function current(path: string, href: string, work: boolean) {
  if (href === "/") return path === "/";
  if (path === href || path.startsWith(`${href}/`)) return true;
  return work && path.startsWith("/work/");
}

export function SiteHeader() {
  const [location] = useLocation();
  const path = location.split("?")[0];

  return (
    <header className="site-header">
      <div className="shell site-header-bar">
        <SiteLink className="mark" href="/">
          {site.profile.name}
        </SiteLink>
        <nav className="nav" aria-label="Primary">
          {navigation.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              aria-current={current(path, item.href, item.work) ? "page" : undefined}
            >
              {item.label}
            </SiteLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
