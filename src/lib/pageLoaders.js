import { getBasename } from "./site";

/** Dynamic imports for the pages that load on demand, keyed by their first URL segment. */
export const pageLoaders = {
  cv: () => import("../pages/CV"),
  publications: () => import("../pages/Publications"),
  teaching: () => import("../pages/Teaching"),
  "academic-net": () => import("../pages/AcademicNet"),
  "ai-gallery": () => import("../pages/AIGallery"),
};

/** Fetches the page chunk for a URL path so hydration finds the code ready. */
export function preloadPage(pathname) {
  const base = getBasename() ?? "";
  const segment = pathname.slice(base.length).split("/").filter(Boolean)[0];
  return (pageLoaders[segment]?.() ?? Promise.resolve()).catch(() => {});
}
