import { useEffect } from "react";
import { documentTitle } from "@/content/routes";

export function DocumentTitle({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = documentTitle(title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
  return null;
}
