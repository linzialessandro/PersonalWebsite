// Post-build step: writes dist/<route>/index.html with the page body and its own head tags.
// Run after `vite build` and `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const { renderRoute, PAGE_ROUTES, NOT_FOUND_ROUTE } = await import(
  pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href
);

const template = await readFile(resolve(dist, "index.html"), "utf8");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function replaceOnce(source, pattern, replacement) {
  const matches = source.match(new RegExp(pattern.source, "g")) ?? [];
  if (matches.length !== 1) {
    throw new Error(
      `Expected exactly one match for ${pattern}, found ${matches.length}`
    );
  }
  return source.replace(pattern, () => replacement);
}

function fillTemplate({ html, title, description, url }, { indexable }) {
  let out = replaceOnce(
    template,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeText(title)}</title>`
  );
  out = replaceOnce(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  const canonical = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/;
  const ogUrl = /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/;
  if (indexable) {
    out = replaceOnce(out, canonical, `<link rel="canonical" href="${url}" />`);
    out = replaceOnce(
      out,
      ogUrl,
      `<meta property="og:url" content="${url}" />`
    );
  } else {
    out = replaceOnce(
      out,
      canonical,
      '<meta name="robots" content="noindex" />'
    );
    out = replaceOnce(out, ogUrl, "");
  }
  return replaceOnce(
    out,
    /<div id="root"><\/div>/,
    `<div id="root">${html}</div>`
  );
}

async function write(file, contents) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
}

for (const route of PAGE_ROUTES) {
  const page = await renderRoute(route);
  if (!page.description) throw new Error(`No meta description for ${route}`);
  const file = route === "/" ? "index.html" : `${route.slice(1)}/index.html`;
  await write(resolve(dist, file), fillTemplate(page, { indexable: true }));
  console.log(`prerendered ${route} -> ${file}`);
}

// GitHub Pages serves 404.html for unknown paths; the router shows the not-found page there.
const notFound = await renderRoute(NOT_FOUND_ROUTE);
await write(
  resolve(dist, "404.html"),
  fillTemplate(notFound, { indexable: false })
);
console.log("prerendered 404.html");
