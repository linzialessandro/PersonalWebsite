import { useEffect, useState } from "react";

function pickActiveId(elements) {
  const hasLayout = elements.some((el) => {
    const rect = el.getBoundingClientRect();
    return rect.height > 0 || rect.width > 0 || rect.top !== 0;
  });

  if (!hasLayout) return null;

  const viewportHeight =
    typeof window !== "undefined" ? window.innerHeight || 800 : 800;
  const threshold = viewportHeight * 0.3;

  let current = elements[0].id;
  for (const el of elements) {
    if (el.getBoundingClientRect().top <= threshold) {
      current = el.id;
    }
  }
  return current;
}

export function useActiveSection(ids, disabled = false) {
  const [activeId, setActiveId] = useState(null);
  const idsKey = ids.join(",");

  useEffect(() => {
    if (disabled || !idsKey || typeof document === "undefined") {
      return undefined;
    }

    const idList = idsKey.split(",").filter(Boolean);
    const elements = idList
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    let rafId = null;
    const update = () => {
      rafId = null;
      const next = pickActiveId(elements);
      if (next) {
        setActiveId(next);
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      if (
        typeof window !== "undefined" &&
        typeof window.requestAnimationFrame === "function"
      ) {
        rafId = window.requestAnimationFrame(update);
      } else {
        update();
      }
    };

    update();

    let observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(scheduleUpdate, {
        rootMargin: "-30% 0px -70% 0px",
        threshold: 0,
      });
      for (const el of elements) {
        observer.observe(el);
      }
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [idsKey, disabled]);

  return [activeId, setActiveId];
}
