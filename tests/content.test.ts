import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { allRoutes, documentTitle } from "../client/src/content/routes";
import { loadDraft } from "../scripts/draft";
import { redirects } from "../scripts/redirects";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("site content", () => {
  test("keeps the homepage thesis", () => {
    const { site } = loadDraft(root);
    expect(site.home.hero.headline).toBe("Yifan Yang");
    expect(documentTitle(site.home.title)).toBe("Yifan Yang");
    expect(documentTitle("About")).toBe("About · Yifan Yang");
  });

  test("builds a route for every published draft page", () => {
    const { site } = loadDraft(root);
    const paths = allRoutes(site).map((route) => route.path);
    const files = site.entries.map((entry) => entry.slug);

    expect(paths).toEqual(
      expect.arrayContaining(["/", "/about", "/projects", "/notes", "/contact"]),
    );
    expect(site.about.motto).toBe("Make the path visible.");
    expect(site.profile.github).toBe("https://github.com/yifan611");
    expect(paths).not.toContain("/notes/template");
    expect(paths).not.toContain("/work/joblight");
    expect(paths).not.toContain("/work/shining");
    expect(paths).toContain("/projects/joblight");

    for (const slug of files) {
      const entry = site.entries.find((item) => item.slug === slug);
      expect(entry, slug).toBeTruthy();
      const prefix = entry?.kind === "project" ? "/projects/" : "/work/";
      expect(paths).toContain(`${prefix}${slug}`);
    }
  });

  test("keeps the previous redirects and the facts file", () => {
    expect(redirects).toEqual([
      { from: "/work", to: "/about#work" },
      { from: "/work/joblight", to: "/projects/joblight" },
      { from: "/work/shining", to: "/projects/joblight" },
      { from: "/projects/shining", to: "/projects/joblight" },
    ]);
    const { site } = loadDraft(root);
    expect(site.facts).toContain("Do not invent");
  });
});
