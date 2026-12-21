import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { formalization } from "../data/formalization";
import { preprints, publications } from "../data/publications";
import Publications from "./Publications";

describe("Publications page", () => {
  it("renders every listed paper and preprint", () => {
    render(
      <MemoryRouter>
        <Publications />
      </MemoryRouter>
    );

    for (const item of [...publications, ...preprints]) {
      expect(
        screen.getByText(item.title, { exact: false })
      ).toBeInTheDocument();
    }

    expect(
      screen.getAllByRole("link", { name: /doi|arxiv|^link$/i })
    ).toHaveLength(
      [...publications, ...preprints].filter((item) => item.link).length
    );

    expect(
      screen.queryByRole("heading", { name: "Submitted" })
    ).not.toBeInTheDocument();
    expect(document.getElementById("submitted")).not.toBeInTheDocument();
  });

  it("offers BibTeX copy only where a stored entry exists", () => {
    render(
      <MemoryRouter>
        <Publications />
      </MemoryRouter>
    );

    const withBibtex = [...publications, ...preprints].filter(
      (item) => item.bibtex
    );
    expect(screen.getAllByRole("button", { name: "BibTeX" })).toHaveLength(
      withBibtex.length
    );
  });

  describe("Formalized mathematics section", () => {
    const renderPage = () =>
      render(
        <MemoryRouter>
          <Publications />
        </MemoryRouter>
      );

    it("is linked from the TOC and comes after Preprints", () => {
      renderPage();
      expect(
        screen.getByRole("link", { name: "Formalized mathematics" })
      ).toHaveAttribute("href", "#formalization");
      const heading = screen.getByRole("heading", {
        name: "Formalized mathematics",
      });
      const preprintsHeading = screen.getByRole("heading", {
        name: "Preprints",
      });
      expect(
        preprintsHeading.compareDocumentPosition(heading) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
      const sections = document.querySelectorAll(".content-block");
      expect(sections[sections.length - 1]).toContainElement(heading);
    });

    it("states the project facts", () => {
      renderPage();
      const text = document.getElementById("formalization").textContent;
      for (const fact of [
        "ValuationTheory",
        "valuation theory",
        "algebraic extensions of valued fields",
        "Kuhlmann",
        "ValuativeRel",
        "no sorry",
        "standard axioms",
        "upstreaming",
        "Lean 4.36 (rc1), Mathlib",
      ]) {
        expect(text).toContain(fact);
      }
    });

    it("renders the inequality accessibly", () => {
      renderPage();
      const math = screen.getByRole("math");
      expect(math.textContent).toBe("e(L/K) f(L/K) \u2264 [L:K]");
      expect(math).toHaveAttribute("aria-label", formalization.inequalityLabel);
    });

    it("lists the key results", () => {
      renderPage();
      const items = screen.getAllByRole("listitem").map((li) => li.textContent);
      for (const result of [
        "Fundamental inequality e(L/K) f(L/K) \u2264 [L:K], multiplicativity in towers, immediate-extension criterion, and equality over complete discretely valued fields",
        "Henselian fields, unique valuation extension in arbitrary rank, and the henselization with its universal property",
        "Ostrowski\u2019s sum \u2211 e(w) f(w) \u2264 [L:K] in arbitrary rank and characteristic",
        "Defect, defectless fields, Ostrowski\u2019s Lemma (defect as a power of p), and Artin\u2013Schreier defect extensions",
        "Ramification theory: decomposition, inertia, and ramification groups and fields (Z, T, V and K\u2071, K\u02b3)",
        "Tame and purely wild extensions, Artin\u2013Schreier and Kummer extensions, and tame fields (in progress)",
      ]) {
        expect(items).toContain(result);
      }
    });

    it("links externally to the repository and the book", () => {
      renderPage();
      expect(
        screen.getByRole("link", { name: "ValuationTheory on GitHub" })
      ).toHaveAttribute(
        "href",
        "https://github.com/linzialessandro/ValuationTheory"
      );
      for (const href of [
        "https://github.com/linzialessandro/ValuationTheory",
        "https://www.fvkuhlmann.de/Fvkbook.htm",
      ]) {
        const links = Array.from(
          document.querySelectorAll(`a[href="${href}"]`)
        );
        expect(links.length).toBeGreaterThan(0);
        for (const a of links) {
          expect(a).toHaveAttribute("target", "_blank");
          expect(a).toHaveAttribute("rel", expect.stringContaining("noopener"));
        }
      }
    });

    it("does not mention Tau Ceti", () => {
      renderPage();
      expect(document.body.textContent).not.toMatch(/tau ceti/i);
    });
  });
});
