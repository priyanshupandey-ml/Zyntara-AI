import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GLOBAL_CSS } from "./constants/theme";

// ─── Inject global CSS once ───────────────────────────────────────────────────
// Keyframes and resets live in theme.js so they stay co-located with the tokens
// that reference them, but they need to land in a <style> tag in the DOM.
const styleTag = document.createElement("style");
styleTag.textContent = GLOBAL_CSS;
document.head.appendChild(styleTag);

// ─── Mount ────────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
