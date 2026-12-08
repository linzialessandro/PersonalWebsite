import { Download } from "lucide-react";
import PageShell from "../components/PageShell";
import PageMeta from "../components/PageMeta";
import PageHeader from "../components/PageHeader";
import TocLayout from "../components/TocLayout";
import ExternalTextLink from "../components/ExternalTextLink";
import Timeline from "../components/Timeline";
import { serviceLink } from "../lib/cvDisplay";
import { credentials, cvData, education, positions, service } from "../data/cv";
import profilePhoto from "../assets/profile.jpg";

const cvNav = [
  { id: "appointments", label: "Appointments" },
  { id: "education", label: "Education" },
  { id: "qualification", label: "Teaching qualification" },
  { id: "editorial", label: "Editorial work" },
];

const ServiceEntry = ({ item }) => {
  const link = serviceLink(item);
  return (
    <li className="py-1.5">
      <span>{item.text}</span>
      {link ? (
        <>
          {". "}
          <ExternalTextLink href={link.href}>{link.detail}</ExternalTextLink>
        </>
      ) : null}
    </li>
  );
};

const CV = () => {
  return (
    <PageShell>
      <PageMeta
        title="Curriculum Vitae"
        description="Appointments, education, qualifications, and CV download for Alessandro Linzi."
      />
      <div className="flex flex-col sm:flex-row sm:items-start gap-6">
        <img
          src={profilePhoto}
          alt="Alessandro Linzi"
          width={104}
          height={104}
          className="portrait-sm"
        />
        <div className="min-w-0 flex-1">
          <PageHeader
            kicker="Curriculum Vitae"
            title="Appointments and education"
          >
            A short record of teaching and academic posts, degrees, and
            qualifications. The full document is available as a PDF.
          </PageHeader>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
        <a
          href={cvData.pdfUrl}
          download="cv-alessandro-linzi.pdf"
          className="btn btn-primary"
        >
          <Download size={16} aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <TocLayout items={cvNav}>
        <div className="content-stack">
          <section id="appointments" className="content-block">
            <h2>Appointments</h2>
            <Timeline items={positions} />
          </section>

          <section id="education" className="content-block">
            <h2>Education</h2>
            <Timeline items={education} />
          </section>

          <section id="qualification" className="content-block">
            <h2>Teaching qualification</h2>
            <ul className="plain-list prose-quiet prose-measure m-0">
              {credentials.map((item) => (
                <li key={item} className="py-1.5">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="editorial" className="content-block">
            <h2>Editorial work</h2>
            <ul className="plain-list prose-quiet prose-measure m-0">
              {service.map((item) => (
                <ServiceEntry key={item.text} item={item} />
              ))}
            </ul>
          </section>

          <p className="text-sm text-muted-foreground m-0">
            An experimental conversational interface over this material is{" "}
            <ExternalTextLink href={cvData.aiCvLink}>
              available here
            </ExternalTextLink>
            .
          </p>
        </div>
      </TocLayout>
    </PageShell>
  );
};

export default CV;
