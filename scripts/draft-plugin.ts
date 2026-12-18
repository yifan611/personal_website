import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { loadDraft } from "./draft";

const virtualId = "virtual:site-content";
const resolvedId = `\0${virtualId}`;

export function draftContentPlugin(root: string): Plugin {
  const draftDir = path.join(root, "draft");
  return {
    name: "draft-content",
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const loaded = loadDraft(root);
      for (const file of loaded.files) this.addWatchFile(file);
      return `export default ${JSON.stringify(loaded.site)}`;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0];
        if (url !== "/llms.txt") {
          next();
          return;
        }
        res.setHeader("content-type", "text/plain; charset=utf-8");
        res.end(fs.readFileSync(path.join(draftDir, "llms.txt")));
      });
    },
    handleHotUpdate(ctx) {
      if (!ctx.file.startsWith(draftDir)) return;
      const module = ctx.server.moduleGraph.getModuleById(resolvedId);
      if (!module) return;
      ctx.server.moduleGraph.invalidateModule(module);
      return [module];
    },
  };
}
