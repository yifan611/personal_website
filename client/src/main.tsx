import { createRoot, hydrateRoot } from "react-dom/client";
import { Router } from "wouter";
import { App } from "./App";
import "./styles/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

const app = (
  <Router>
    <App />
  </Router>
);

if (root.childElementCount > 0) hydrateRoot(root, app);
else createRoot(root).render(app);
