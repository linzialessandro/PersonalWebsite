import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App.jsx";
import { PAGE_ROUTES } from "./data/routes.js";
import { MetaSinkContext } from "./lib/metaSink.js";
import { absoluteUrl, getBasename, pageTitle } from "./lib/site.js";

export { PAGE_ROUTES };

/** A path no page matches, so the router renders the 404 page. */
export const NOT_FOUND_ROUTE = "/404";

function renderToHtml(element) {
  return new Promise((resolve, reject) => {
    const decoder = new TextDecoder();
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += decoder.decode(chunk, { stream: true });
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    const stream = renderToPipeableStream(element, {
      onAllReady: () => stream.pipe(sink),
      onShellError: reject,
      onError: reject,
    });
  });
}

/** Renders one route to its body HTML and the metadata PageMeta declared for it. */
export async function renderRoute(route) {
  const meta = {};
  const html = await renderToHtml(
    <MetaSinkContext.Provider value={meta}>
      <StaticRouter
        location={`${getBasename() ?? ""}${route}`}
        basename={getBasename()}
      >
        <AppRoutes />
      </StaticRouter>
    </MetaSinkContext.Provider>
  );
  return {
    html,
    title: pageTitle(meta.title),
    description: meta.description,
    url: absoluteUrl(route),
  };
}
