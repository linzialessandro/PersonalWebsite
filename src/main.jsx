import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./assets/fonts/fonts.css";
import "./index.css";
import App from "./App.jsx";
import { redirectLegacyHashRoute } from "./lib/hashRedirect.js";
import { preloadPage } from "./lib/pageLoaders.js";

async function start() {
  const container = document.getElementById("root");
  const redirected = redirectLegacyHashRoute();
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  // A prerendered page hydrates; a redirected legacy URL or the dev server renders from scratch.
  if (container.hasChildNodes() && !redirected) {
    await preloadPage(window.location.pathname);
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}

start();
