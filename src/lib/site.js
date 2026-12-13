export const SITE_NAME = "Alessandro Linzi, PhD";
export const SITE_URL = "https://linzialessandro.github.io/PersonalWebsite";

export function getBasename() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base || undefined;
}

/** Canonical URL of a page. GitHub Pages serves every page as a directory, so it always ends in a slash. */
export function absoluteUrl(pathname = "/") {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${SITE_URL}${path}`;
}

export function pageTitle(title) {
  return title ? `${title} | ${SITE_NAME}` : SITE_NAME;
}
