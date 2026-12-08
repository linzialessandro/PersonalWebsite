import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown, ExternalLink } from "lucide-react";
import PageShell from "../components/PageShell";
import PageMeta from "../components/PageMeta";
import PageHeader from "../components/PageHeader";
import TocLayout from "../components/TocLayout";
import DownloadCard from "../components/DownloadCard";
import ExternalTextLink from "../components/ExternalTextLink";
import CopyButton from "../components/CopyButton";
import { useOpenOnHash } from "../hooks/useOpenOnHash";
import {
  aiGuides,
  aiHowTo,
  aiLastChecked,
  aiPrompts,
  aiToolGroups,
} from "../data/aiGuide";
import {
  leanGuide,
  leanIntro,
  leanLastChecked,
  leanResources,
} from "../data/leanGuide";
import {
  codingResources,
  competitionResources,
  everydayResources,
  firstTexUrl,
  italianLatexGuides,
  latexGuides,
  learningResources,
  teachingApps,
  teachingBook,
  teachingNav,
  visualizationResources,
} from "../data/teaching";

const DASH_SEPARATOR = " \u2014 ";

function splitSuffix(suffix) {
  if (!suffix) return { inline: null, description: null };
  const index = suffix.indexOf(DASH_SEPARATOR);
  if (index === -1) return { inline: suffix, description: null };
  const before = suffix.slice(0, index);
  const after = suffix.slice(index + DASH_SEPARATOR.length);
  return {
    inline: before || null,
    description: after || null,
  };
}

const ResourceLinkList = ({ items, columns = false }) => (
  <ul
    className={
      columns ? "resource-list resource-list-columns" : "resource-list"
    }
  >
    {items.map((item) => {
      const { inline, description } = splitSuffix(item.suffix);
      return (
        <li key={item.url} className="resource-item">
          <div>
            <ExternalTextLink href={item.url}>{item.label}</ExternalTextLink>
            {item.extra ? (
              <>
                {" "}
                and{" "}
                <ExternalTextLink href={item.extra.url}>
                  {item.extra.label}
                </ExternalTextLink>
              </>
            ) : null}
            {inline ? (
              <span className="text-muted-foreground">{inline}</span>
            ) : null}
          </div>
          {description ? (
            <span className="resource-desc">{description}</span>
          ) : null}
        </li>
      );
    })}
  </ul>
);

function toggleAllDetails(containerRef, nextOpen, setOpen) {
  const detailsList = containerRef.current?.querySelectorAll("details") ?? [];
  for (const el of detailsList) {
    el.open = nextOpen;
  }
  setOpen(nextOpen);
}

function syncAllDetails(containerRef, setOpen) {
  const detailsList = Array.from(
    containerRef.current?.querySelectorAll("details") ?? []
  );
  setOpen(detailsList.length > 0 && detailsList.every((el) => el.open));
}

const Teaching = () => {
  const { hash } = useLocation();
  useOpenOnHash(hash);

  const toolsListRef = useRef(null);
  const [allToolsOpen, setAllToolsOpen] = useState(false);

  const promptsListRef = useRef(null);
  const [allPromptsOpen, setAllPromptsOpen] = useState(false);

  return (
    <PageShell>
      <PageMeta
        title="Teaching"
        description="Course materials, student resources, and teaching projects."
      />
      <PageHeader kicker="Teaching" title="Materials and resources">
        A textbook, a short LaTeX guide, and a curated set of tools for students
        of mathematics.
      </PageHeader>

      <TocLayout items={teachingNav}>
        <div className="content-stack">
          <section id="materials" className="content-block">
            <h2>Materials</h2>
            <div className="grid-2">
              <article className="plate plate-featured justify-between gap-4">
                <div>
                  <p className="page-kicker mb-2">Textbook</p>
                  <h3 className="text-lg mt-0 mb-2">
                    <i>{teachingBook.title}</i>
                  </h3>
                  <p className="text-sm text-muted-foreground m-0 mb-3">
                    {teachingBook.authors}. {teachingBook.imprint}
                  </p>
                  <p className="prose-quiet m-0">{teachingBook.note}</p>
                </div>
                <div className="plate-footer pt-3 border-t border-border">
                  <ExternalTextLink href={teachingBook.url}>
                    Read online
                  </ExternalTextLink>
                </div>
              </article>

              <DownloadCard
                kicker="Notes"
                headingLevel="h3"
                title="LaTeX for a first paper"
                description="A short presentation on the essentials of writing mathematics in LaTeX."
                href={firstTexUrl}
                buttonLabel="Download"
                format="PDF"
              />
            </div>
          </section>

          <section id="projects" className="content-block">
            <h2>Projects</h2>
            <div className="grid-2">
              <article className="plate justify-between gap-4">
                <div>
                  <h3 className="text-lg mt-0 mb-2">SenzaTesto</h3>
                  <p className="prose-quiet m-0">
                    An open collection of AI-generated mathematics exercises for
                    Italian students and teachers.
                  </p>
                </div>
                <div className="plate-footer pt-3 border-t border-border">
                  <ExternalTextLink href={teachingApps.senzaTesto}>
                    Open SenzaTesto
                  </ExternalTextLink>
                </div>
              </article>

              <article className="plate justify-between gap-4">
                <div>
                  <h3 className="text-lg mt-0 mb-2">Mate-matician</h3>
                  <p className="prose-quiet m-0">
                    An experimental browser app for browsing MacTutor
                    biographies. It runs as a public preview on Google AI Studio
                    and needs a Google account.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-3 border-t border-border">
                  <a
                    href={teachingApps.mateStudio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline w-fit"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Open preview
                  </a>
                  <a
                    href={teachingApps.mateGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline w-fit"
                  >
                    GitHub
                  </a>
                </div>
              </article>
            </div>
          </section>

          <section id="students" className="content-block">
            <h2>For students</h2>

            <div className="resource-grid">
              <div id="students-everyday" className="resource-panel">
                <h3 className="resource-panel-title">Everyday tools</h3>
                <ResourceLinkList items={everydayResources} />
              </div>

              <div id="students-typesetting" className="resource-panel">
                <h3 className="resource-panel-title">Typesetting</h3>
                <ResourceLinkList items={latexGuides} />
                <p className="text-sm text-muted-foreground mt-4 mb-2">
                  Italian texts by Lorenzo Pantieri:
                </p>
                <ResourceLinkList items={italianLatexGuides} />
              </div>

              <div id="students-learning" className="resource-panel">
                <h3 className="resource-panel-title">Learn and practice</h3>
                <ResourceLinkList items={learningResources} />
              </div>

              <div id="students-computation" className="resource-panel">
                <h3 className="resource-panel-title">Computation</h3>
                <p className="text-sm text-muted-foreground mt-0 mb-3">
                  Python with NumPy, SymPy, and Matplotlib is enough to start.
                </p>
                <ResourceLinkList items={codingResources} />
              </div>

              <div id="students-visualization" className="resource-panel">
                <h3 className="resource-panel-title">Visualization</h3>
                <ResourceLinkList items={visualizationResources} />
              </div>

              <div id="students-problems" className="resource-panel">
                <h3 className="resource-panel-title">Problems</h3>
                <ResourceLinkList items={competitionResources} />
              </div>
            </div>

            <div
              id="students-lean"
              className="mt-8 pt-6 border-t border-border"
            >
              <h3 className="subsection-heading">
                Formalizing mathematics in Lean
              </h3>
              <div className="prose-quiet prose-measure mb-4">
                {leanIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-5">
                Last checked: {leanLastChecked}.
              </p>
              <ResourceLinkList items={leanResources} columns />
              <div className="mt-6 max-w-md">
                <DownloadCard
                  headingLevel="h4"
                  title={leanGuide.title}
                  description={leanGuide.description}
                  href={`${import.meta.env.BASE_URL}guides/${leanGuide.file}`}
                  buttonLabel="Download PDF"
                  ariaLabel={`Download ${leanGuide.title} (PDF)`}
                  format="PDF"
                />
              </div>
            </div>
          </section>

          <section id="ai" className="content-block">
            <h2>Working with AI</h2>
            <p className="prose-quiet prose-measure mb-8">
              If you are stuck, do not ask a model for the answer. Ask it to act
              as a Socratic tutor: explain the relevant idea and give a first
              hint.
            </p>

            <div id="ai-method" className="mb-10">
              <h3 className="subsection-heading">How to use it</h3>
              <ol className="list-decimal step-list">
                {aiHowTo.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong> {step.text}
                  </li>
                ))}
              </ol>
            </div>

            <div id="ai-tools" className="mb-10">
              <h3 className="subsection-heading">Tools by task</h3>
              <div className="disclosure-toolbar">
                <p className="text-sm text-muted-foreground m-0">
                  Last checked: {aiLastChecked}. These tools change quickly.
                </p>
                <button
                  type="button"
                  className="disclosure-toggle-all"
                  aria-pressed={allToolsOpen}
                  aria-controls="ai-tools-list"
                  onClick={() =>
                    toggleAllDetails(
                      toolsListRef,
                      !allToolsOpen,
                      setAllToolsOpen
                    )
                  }
                >
                  {allToolsOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>
              <div
                id="ai-tools-list"
                ref={toolsListRef}
                className="disclosure-list"
              >
                {aiToolGroups.map((group) => (
                  <details
                    key={group.id}
                    id={`ai-tools-${group.id}`}
                    className="disclosure-row"
                    onToggle={() =>
                      syncAllDetails(toolsListRef, setAllToolsOpen)
                    }
                  >
                    <summary className="disclosure-summary">
                      <span className="disclosure-summary-main">
                        <span className="disclosure-summary-title">
                          {group.title}
                        </span>
                        <span className="disclosure-summary-meta">
                          {group.tools.length === 1
                            ? "1 tool"
                            : `${group.tools.length} tools`}
                        </span>
                      </span>
                      <ChevronDown
                        size={18}
                        className="disclosure-chevron"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="disclosure-panel">
                      <ResourceLinkList items={group.tools} />
                      <div className="resource-caution-wrap">
                        <p className="resource-caution">{group.caution}</p>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div id="ai-prompts" className="mb-10">
              <h3 className="subsection-heading">Prompts to copy</h3>
              <div className="disclosure-toolbar">
                <p className="text-sm text-muted-foreground m-0">
                  Replace the parts in brackets before you send them.
                </p>
                <button
                  type="button"
                  className="disclosure-toggle-all"
                  aria-pressed={allPromptsOpen}
                  aria-controls="ai-prompts-list"
                  onClick={() =>
                    toggleAllDetails(
                      promptsListRef,
                      !allPromptsOpen,
                      setAllPromptsOpen
                    )
                  }
                >
                  {allPromptsOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>
              <div
                id="ai-prompts-list"
                ref={promptsListRef}
                className="disclosure-list"
              >
                {aiPrompts.map((p) => (
                  <details
                    key={p.id}
                    id={`ai-prompt-${p.id}`}
                    className="disclosure-row prompt-row"
                    onToggle={() =>
                      syncAllDetails(promptsListRef, setAllPromptsOpen)
                    }
                  >
                    <summary className="disclosure-summary prompt-summary">
                      <span className="prompt-summary-title">{p.title}</span>
                      <ChevronDown
                        size={18}
                        className="disclosure-chevron"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="disclosure-panel prompt-panel">
                      <blockquote className="prompt-body">{p.text}</blockquote>
                      <CopyButton
                        text={p.text}
                        label="Copy"
                        ariaLabel={`Copy prompt: ${p.title}`}
                        className="btn btn-outline w-fit"
                      />
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div id="ai-guides" className="mb-8">
              <h3 className="subsection-heading">Guides (PDF)</h3>
              <div className="grid-2">
                {aiGuides.map((g) => (
                  <DownloadCard
                    key={g.file}
                    headingLevel="h4"
                    title={g.title}
                    description={g.description}
                    href={`${import.meta.env.BASE_URL}guides/${g.file}`}
                    buttonLabel="Download PDF"
                    ariaLabel={`Download ${g.title} (PDF)`}
                    format="PDF"
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground m-0">
              Google’s{" "}
              <ExternalTextLink href={teachingApps.aiLiteracy}>
                AI Literacy Guide
              </ExternalTextLink>{" "}
              is a short, general introduction.
            </p>
          </section>
        </div>
      </TocLayout>
    </PageShell>
  );
};

export default Teaching;
