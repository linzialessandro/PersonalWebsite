import { useEffect } from "react";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function openHashTarget(rawHash) {
  if (typeof document === "undefined" || !rawHash) return;
  const trimmed = rawHash.startsWith("#") ? rawHash.slice(1) : rawHash;
  if (!trimmed) return;

  let id = trimmed;
  try {
    id = decodeURIComponent(trimmed);
  } catch {
    // Keep raw hash fragment if percent-decoding fails.
  }

  const target = document.getElementById(id);
  if (!target) return;

  let node = target;
  while (node) {
    if (node.tagName === "DETAILS") {
      node.open = true;
    }
    node = node.parentElement;
  }

  if (typeof target.scrollIntoView === "function") {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }
}

export function useOpenOnHash(hash) {
  useEffect(() => {
    const initialHash =
      hash || (typeof window !== "undefined" ? window.location.hash : "");
    openHashTarget(initialHash);

    if (typeof window === "undefined") return undefined;

    const onHashChange = () => {
      openHashTarget(window.location.hash);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [hash]);
}
