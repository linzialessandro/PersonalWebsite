import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageMeta from "../components/PageMeta";
import SocialLinks from "../components/SocialLinks";
import { profile, researchThemes } from "../data/profile";
import { selectedPublications } from "../data/publications";

const Home = () => {
  return (
    <PageShell>
      <PageMeta description={profile.tagline} />

      <section className="monograph-hero">
        <div className="monograph-dossier">
          <div className="dossier-header">
            <p className="page-kicker">{profile.location}</p>
            <h1 className="hero-title">{profile.name}</h1>
            <p className="monograph-epigraph">{profile.tagline}</p>
          </div>
          <div className="dossier-actions">
            <SocialLinks size={18} />
          </div>
        </div>

        <aside className="seminar-index" aria-labelledby="areas-heading">
          <h2 id="areas-heading" className="seminar-index-heading">
            Areas of work
          </h2>
          <ul className="seminar-index-list">
            {researchThemes.map((theme) => (
              <li key={theme.title} className="seminar-index-item">
                <h3 className="seminar-index-title">{theme.title}</h3>
                <p className="seminar-index-text">{theme.text}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mt-16">
        <div className="section-heading-row">
          <h2>Selected papers</h2>
          <Link to="/publications" className="text-sm text-link">
            All publications
          </Link>
        </div>
        <div className="pub-list">
          {selectedPublications.map((pub) => (
            <article key={pub.id} className="pub-item">
              <div>
                <h3 className="pub-title">{pub.title}</h3>
                <p className="pub-journal">
                  {pub.venue}, {pub.year}
                </p>
              </div>
              {pub.link ? (
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pub-link"
                >
                  DOI
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default Home;
