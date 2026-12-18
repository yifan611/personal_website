import { useEffect } from "react";
import { documentTitle } from "@/content/routes";

const iconHref = "/favicon.png?v=3";

export function DocumentTitle({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = documentTitle(title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.type = "image/png";
    icon.setAttribute("sizes", "256x256");
    icon.href = iconHref;
  }, [title, description]);
  return null;
}
