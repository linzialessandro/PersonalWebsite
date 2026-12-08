import PageContents from "./PageContents";

const TocLayout = ({ items, activeId, title, children }) => {
  return (
    <div className="toc-layout">
      <aside className="toc-sidebar">
        <PageContents items={items} activeId={activeId} title={title} />
      </aside>
      <div className="toc-main">{children}</div>
    </div>
  );
};

export default TocLayout;
