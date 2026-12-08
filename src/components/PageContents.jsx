import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function isDesktopViewport() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_MEDIA_QUERY).matches
  );
}

function collectIds(items) {
  const ids = [];
  for (const item of items) {
    ids.push(item.id);
    if (item.children) {
      for (const child of item.children) {
        ids.push(child.id);
      }
    }
  }
  return ids;
}

const PageContents = ({ items, activeId, title = "Contents" }) => {
  const detailsRef = useRef(null);
  const ids = collectIds(items);
  const [observedId, setObservedId] = useActiveSection(
    ids,
    activeId !== undefined
  );
  const currentId = activeId ?? observedId ?? items[0]?.id ?? null;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return undefined;
    }

    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const syncOpen = () => {
      if (detailsRef.current) {
        detailsRef.current.open = mql.matches;
      }
    };

    syncOpen();

    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", syncOpen);
      return () => mql.removeEventListener("change", syncOpen);
    }
    return undefined;
  }, []);

  const handleLinkClick = (id) => {
    setObservedId(id);
    if (!isDesktopViewport() && detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <nav aria-label="On this page" className="page-contents">
      <p className="page-contents-title">{title}</p>
      <details ref={detailsRef} className="page-contents-details">
        <summary className="page-contents-summary">
          <span>{title}</span>
          <ChevronDown
            size={18}
            className="disclosure-chevron"
            aria-hidden="true"
          />
        </summary>
        <ul className="page-contents-list">
          {items.map((item) => {
            const hasActiveChild = Boolean(
              item.children?.some((child) => child.id === currentId)
            );
            const isDirectCurrent = currentId === item.id;
            const linkClass = isDirectCurrent
              ? "toc-link toc-link-active"
              : hasActiveChild
                ? "toc-link toc-link-parent-active"
                : "toc-link";

            return (
              <li key={item.id} className="page-contents-item">
                <a
                  href={`#${item.id}`}
                  aria-current={isDirectCurrent ? "location" : undefined}
                  className={linkClass}
                  onClick={() => handleLinkClick(item.id)}
                >
                  {item.label}
                </a>
                {item.children?.length ? (
                  <ul className="toc-sublist">
                    {item.children.map((child) => {
                      const isChildCurrent = currentId === child.id;
                      return (
                        <li key={child.id}>
                          <a
                            href={`#${child.id}`}
                            aria-current={
                              isChildCurrent ? "location" : undefined
                            }
                            className={
                              isChildCurrent
                                ? "toc-sublink toc-sublink-active"
                                : "toc-sublink"
                            }
                            onClick={() => handleLinkClick(child.id)}
                          >
                            {child.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
};

export default PageContents;
