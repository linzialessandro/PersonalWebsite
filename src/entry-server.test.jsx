import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGE_ROUTES } from "./data/routes";
import { NOT_FOUND_ROUTE, renderRoute } from "./entry-server";
import { SITE_NAME, SITE_URL } from "./lib/site";

const canonical = (route) =>
  route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;

describe("renderRoute", () => {
  it("renders the page body, description, and canonical URL for every route", async () => {
    for (const route of PAGE_ROUTES) {
      const page = await renderRoute(route);
      expect(page.html).toContain("<main");
      expect(page.html).not.toContain("Loading…");
      expect(page.description).toBeTruthy();
      expect(page.url).toBe(canonical(route));
    }
  });

  it("gives the home page the bare site name and subpages a suffixed title", async () => {
    expect((await renderRoute("/")).title).toBe(SITE_NAME);
    expect((await renderRoute("/cv")).title).toBe(
      `${"Curriculum Vitae"} | ${SITE_NAME}`
    );
  });

  it("renders real links to the other pages", async () => {
    const { html } = await renderRoute("/");
    for (const route of PAGE_ROUTES.filter((route) => route !== "/")) {
      expect(html).toContain(`href="${route}"`);
    }
  });

  it("renders the not-found page for an unknown path", async () => {
    const page = await renderRoute(NOT_FOUND_ROUTE);
    expect(page.html).toContain("This page is not here");
  });
});

describe("sitemap", () => {
  it("lists exactly the prerendered pages in their canonical form", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.sort()).toEqual(PAGE_ROUTES.map(canonical).sort());
  });
});
