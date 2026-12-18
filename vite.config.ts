import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vitest/config";
import { draftContentPlugin } from "./scripts/draft-plugin";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");

function siteServer(): Plugin {
  return {
    name: "site-server",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pathname = req.url?.split("?")[0] ?? "/";
        if (
          pathname.startsWith("/@") ||
          pathname.startsWith("/__") ||
          pathname.startsWith("/src/") ||
          pathname.startsWith("/node_modules/") ||
          path.extname(pathname)
        ) {
          next();
          return;
        }
        req.url = "/index.html";
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const raw = req.url ?? "/";
        const query = raw.indexOf("?");
        const pathname = query === -1 ? raw : raw.slice(0, query);
        const search = query === -1 ? "" : raw.slice(query);
        if (pathname === "/") {
          req.url = `/index.html${search}`;
        } else if (!pathname.endsWith("/") && !path.extname(pathname)) {
          const index = path.join(dist, pathname, "index.html");
          if (fs.existsSync(index)) req.url = `${pathname}/index.html${search}`;
        }
        next();
      });
      return () => {
        server.middlewares.use((_req, res) => {
          res.statusCode = 404;
          res.setHeader("content-type", "text/html; charset=utf-8");
          res.end(fs.readFileSync(path.join(dist, "404.html")));
        });
      };
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  root: path.join(root, "client"),
  appType: "mpa",
  plugins: [react(), tailwindcss(), draftContentPlugin(root), siteServer()],
  resolve: {
    alias: {
      "@": path.join(root, "client/src"),
    },
  },
  build: {
    outDir: isSsrBuild ? path.join(root, "dist/server") : path.join(root, "dist"),
    emptyOutDir: !isSsrBuild,
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
  test: {
    root,
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
}));
