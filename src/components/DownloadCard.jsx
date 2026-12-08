import { Download } from "lucide-react";

const DownloadCard = ({
  kicker,
  title,
  description,
  href,
  buttonLabel = "Download PDF",
  ariaLabel,
  format = "PDF",
  headingLevel = "h4",
}) => {
  const Heading = headingLevel;
  const headingClass =
    headingLevel === "h3"
      ? "text-lg mt-0 mb-2"
      : "text-base font-semibold mt-0 mb-2";

  return (
    <article className="plate plate-featured download-card">
      <div>
        {kicker ? <p className="page-kicker mb-2">{kicker}</p> : null}
        <Heading className={headingClass}>{title}</Heading>
        <p className="prose-quiet m-0">{description}</p>
      </div>
      <div className="download-card-footer">
        <span className="download-card-format">{format}</span>
        <a
          href={href}
          download
          className="btn btn-outline download-card-btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          <Download size={16} aria-hidden="true" />
          {buttonLabel}
        </a>
      </div>
    </article>
  );
};

export default DownloadCard;
