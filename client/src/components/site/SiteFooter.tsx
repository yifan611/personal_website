import { site } from "@/content/site";
import { SiteLink } from "./SiteLink";

const year = 2026;

export function SiteFooter() {
  const { profile } = site;

  return (
    <footer className="site-foot">
      <div className="shell site-foot-inner">
        <div className="site-foot-row">
          <div className="site-foot-icons">
            {profile.linkedin ? (
              <a className="site-foot-icon" href={profile.linkedin} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"
                  />
                </svg>
              </a>
            ) : null}
            {profile.github ? (
              <a className="site-foot-icon" href={profile.github} aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z"
                  />
                </svg>
              </a>
            ) : null}
            <SiteLink className="site-foot-icon" href="/projects/joblight" aria-label="JobLight">
              <svg viewBox="5.14 5.04 53.71 53.71" width="16" height="16" aria-hidden="true">
                <g fill="currentColor" fillRule="evenodd" transform="translate(0 -1.7)">
                  <path d="M17 44V31.6C17 29.4 19.3 28.3 20.7 29.7L26.8 35.6 30.4 24.4C31 22.7 31.4 22.2 32 22.2 32.6 22.2 33 22.7 33.6 24.4L37.2 35.6 43.3 29.7C44.7 28.3 47 29.4 47 31.6V44H17zM15.6 45.3H48.4V47.7C48.4 48.6 47.7 49.3 46.8 49.3H17.2C16.3 49.3 15.6 48.6 15.6 47.7V45.3zM32 30.4 34.2 33.3 32 36.2 29.8 33.3z" />
                  <circle cx="32" cy="21.15" r="3.2" />
                  <circle cx="18.2" cy="30" r="2.8" />
                  <circle cx="45.8" cy="30" r="2.8" />
                </g>
              </svg>
            </SiteLink>
          </div>
          {profile.email ? (
            <a className="site-foot-mail" href={`mailto:${profile.email}`}>
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
                />
              </svg>
              {profile.email}
            </a>
          ) : null}
        </div>
        <p className="site-foot-copy">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
