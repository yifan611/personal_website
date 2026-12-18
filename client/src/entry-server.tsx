import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { App } from "./App";

export function render(url: string) {
  const path = url.split("?")[0].split("#")[0] || "/";
  const html = renderToString(
    <Router ssrPath={path === "/404" ? "/__not_found__" : path}>
      <App />
    </Router>
  );
  return { html };
}
