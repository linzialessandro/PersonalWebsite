import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PageContents from "./PageContents";

const sampleItems = [
  { id: "materials", label: "Materials" },
  {
    id: "students",
    label: "For students",
    children: [
      { id: "students-everyday", label: "Everyday tools" },
      { id: "students-lean", label: "Lean" },
    ],
  },
  { id: "ai", label: "Working with AI" },
];

describe("PageContents", () => {
  it("renders section and subsection links inside an On this page landmark", () => {
    render(<PageContents items={sampleItems} />);

    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(
      within(nav).getByRole("link", { name: "Materials" })
    ).toHaveAttribute("href", "#materials");
    expect(
      within(nav).getByRole("link", { name: "For students" })
    ).toHaveAttribute("href", "#students");
    expect(
      within(nav).getByRole("link", { name: "Everyday tools" })
    ).toHaveAttribute("href", "#students-everyday");
    expect(within(nav).getByRole("link", { name: "Lean" })).toHaveAttribute(
      "href",
      "#students-lean"
    );
    expect(
      within(nav).getByRole("link", { name: "Working with AI" })
    ).toHaveAttribute("href", "#ai");
  });

  it("marks the active top-level section when activeId is provided", () => {
    render(<PageContents items={sampleItems} activeId="students" />);

    const active = screen.getByRole("link", { name: "For students" });
    const inactive = screen.getByRole("link", { name: "Materials" });

    expect(active).toHaveAttribute("aria-current", "location");
    expect(active).toHaveClass("toc-link", "toc-link-active");
    expect(inactive).not.toHaveAttribute("aria-current");
    expect(inactive).not.toHaveClass("toc-link-active");
  });

  it("marks both the active subsection and its parent when activeId targets a child", () => {
    render(<PageContents items={sampleItems} activeId="students-lean" />);

    const activeChild = screen.getByRole("link", { name: "Lean" });
    const parent = screen.getByRole("link", { name: "For students" });
    const unrelated = screen.getByRole("link", { name: "Materials" });

    expect(activeChild).toHaveAttribute("aria-current", "location");
    expect(activeChild).toHaveClass("toc-sublink", "toc-sublink-active");
    expect(parent).not.toHaveAttribute("aria-current");
    expect(parent).toHaveClass("toc-link", "toc-link-parent-active");
    expect(unrelated).not.toHaveClass("toc-link-parent-active");
  });

  it("renders a collapsible mobile Contents disclosure that closes when a link is clicked", () => {
    const { container } = render(<PageContents items={sampleItems} />);

    const details = container.querySelector("details.page-contents-details");
    expect(details).not.toBeNull();
    expect(details.open).toBe(false);
    expect(details.querySelector("summary")).toHaveTextContent("Contents");

    details.open = true;
    fireEvent.click(screen.getByRole("link", { name: "Lean" }));
    expect(details.open).toBe(false);
  });

  it("tracks the last section or subsection above the 30% viewport line", async () => {
    const { container } = render(
      <div>
        <PageContents items={sampleItems} />
        <section id="materials" />
        <section id="students">
          <div id="students-everyday" />
          <div id="students-lean" />
        </section>
        <section id="ai" />
      </div>
    );

    const rects = {
      materials: -500,
      students: -200,
      "students-everyday": -80,
      "students-lean": 120,
      ai: 600,
    };

    for (const [id, top] of Object.entries(rects)) {
      const el = container.querySelector(`#${id}`);
      el.getBoundingClientRect = () => ({
        top,
        bottom: top + 100,
        left: 0,
        right: 300,
        width: 300,
        height: 100,
      });
    }

    fireEvent.scroll(window);

    await waitFor(() => {
      const leanLink = screen.getByRole("link", { name: "Lean" });
      const studentsLink = screen.getByRole("link", { name: "For students" });
      expect(leanLink).toHaveAttribute("aria-current", "location");
      expect(leanLink).toHaveClass("toc-sublink-active");
      expect(studentsLink).not.toHaveAttribute("aria-current");
      expect(studentsLink).toHaveClass("toc-link-parent-active");
    });
  });

  it("degrades gracefully when IntersectionObserver is unavailable", () => {
    const original = globalThis.IntersectionObserver;
    Object.defineProperty(globalThis, "IntersectionObserver", {
      value: undefined,
      configurable: true,
    });

    try {
      render(<PageContents items={sampleItems} />);
      expect(screen.getByRole("link", { name: "Materials" })).toHaveAttribute(
        "aria-current",
        "location"
      );
    } finally {
      Object.defineProperty(globalThis, "IntersectionObserver", {
        value: original,
        configurable: true,
      });
    }
  });
});
