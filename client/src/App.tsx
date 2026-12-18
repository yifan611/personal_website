import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { redirects } from "../../scripts/redirects";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { HomePage } from "./pages/Home";
import { NotePage } from "./pages/Note";
import { NotesPage } from "./pages/Notes";
import { NotFoundPage } from "./pages/NotFound";
import { ProjectPage } from "./pages/Project";
import { ProjectsPage } from "./pages/Projects";
import { WorkPage } from "./pages/Work";

function Redirect({ href }: { href: string }) {
  const [, navigate] = useLocation();
  useEffect(() => {
    if (href.includes("#")) {
      window.location.replace(href);
      return;
    }
    navigate(href, { replace: true });
  }, [href, navigate]);
  return null;
}

export function App() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/projects" component={ProjectsPage} />
          <Route path="/projects/:slug" component={ProjectPage} />
          <Route path="/notes" component={NotesPage} />
          <Route path="/notes/:slug" component={NotePage} />
          <Route path="/contact" component={ContactPage} />
          {redirects.map((redirect) => (
            <Route key={redirect.from} path={redirect.from}>
              <Redirect href={redirect.to} />
            </Route>
          ))}
          <Route path="/work/:slug" component={WorkPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </main>
      <SiteFooter />
    </>
  );
}
