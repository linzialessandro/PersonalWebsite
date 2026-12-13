/** Returns true when a legacy #/path URL was rewritten, so the served HTML belongs to a different page. */
export function redirectLegacyHashRoute() {
  const { hash } = window.location;
  if (!hash.startsWith("#/")) return false;

  const path = hash.slice(1);
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  window.history.replaceState(null, "", `${base}${path}`);
  return true;
}
