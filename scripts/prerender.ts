import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { metaFor, allRoutes, documentTitle } from "../client/src/content/routes";
import { loadDraft } from "./draft";
import { redirects } from "./redirects";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function escapeAttr(value: string) {
  return escapeText(value).replace(/"/g, "&quot;");
}

function applyTemplate(template: string, title: string, description: string, app: string) {
  const rootTag = '<div id="root"></div>';
  const descriptionTag = /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/;
  if (!template.includes(rootTag)) {
    throw new Error(`Built index.html is missing ${rootTag}`);
  }
  if (!descriptionTag.test(template)) {
    throw new Error("Built index.html is missing the description meta");
  }
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(documentTitle(title))}</title>`)
    .replace(
      descriptionTag,
      `<meta name="description" content="${escapeAttr(description)}" />`,
    )
    .replace(rootTag, `<div id="root">${app}</div>`);
}

function writePage(urlPath: string, html: string) {
  const relative = urlPath === "/" ? "index.html" : path.join(urlPath.slice(1), "index.html");
  const file = path.join(dist, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

function writeRedirect(from: string, to: string) {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="/favicon.png?v=3" type="image/png" sizes="256x256" />
    <title>${escapeText(documentTitle("Yifan Yang"))}</title>
    <link rel="canonical" href="${escapeAttr(to)}" />
    <meta http-equiv="refresh" content="0; url=${escapeAttr(to)}" />
    <script>location.replace(${JSON.stringify(to)})</script>
  </head>
  <body>
    <p><a href="${escapeAttr(to)}">Continue</a></p>
  </body>
</html>
`;
  writePage(from, html);
}

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { site } = loadDraft(root);
const server = await import(pathToFileURL(path.join(dist, "server", "entry-server.js")).href);
const routes = allRoutes(site);

for (const route of routes) {
  const rendered = await server.render(route.path);
  if (!rendered.html.includes('id="content"')) {
    throw new Error(`Render for ${route.path} did not include the page`);
  }
  writePage(route.path, applyTemplate(template, route.title, route.description, rendered.html));
}

const missing = metaFor(site, "/404");
const notFound = await server.render("/404");
fs.writeFileSync(
  path.join(dist, "404.html"),
  applyTemplate(template, missing.title, missing.description, notFound.html),
);

for (const redirect of redirects) writeRedirect(redirect.from, redirect.to);
fs.copyFileSync(path.join(root, "draft", "llms.txt"), path.join(dist, "llms.txt"));

console.log(`Prerendered ${routes.length} pages, ${redirects.length} redirects, and llms.txt.`);
