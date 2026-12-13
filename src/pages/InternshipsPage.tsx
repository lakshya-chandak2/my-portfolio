import { Award, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { InternshipItem, PORTFOLIO_DATA } from '../data/portfolioData';

export function InternshipsPage() {
  const internships: InternshipItem[] = PORTFOLIO_DATA.internships;

  return (
    <div className="internships-page-shell">
      <PageHeader
        breadcrumb="~/portfolio/internships — training & experience"
        title="Internships"
        subtitle=""
      />

      <section className="container internships-section">
        <div className="internships-grid">
          {internships.map((item) => (
            <article key={item.id} className="panel panel-interactive internship-card">
              <div className="internship-card-body">
                <div className="card-title-row internship-card-top">
                  <span className="chip chip-accent">
                    {item.index} {'>'}_ Experience
                  </span>
                  <span className="chip">{item.duration}</span>
                </div>

                <h2 className="card-heading internship-title">{item.title}</h2>

                <div className="font-mono internship-orgs">
                  {item.organizations.join(' · ')}
                </div>

                <p className="text-muted internship-desc">{item.description}</p>

                <div className="font-mono internship-impact-label">
                  Execution &amp; Impact
                </div>
                <ul className="clean-list internship-impact-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="internship-card-footer">
                <div className="internship-skills">
                  {item.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="font-mono text-muted internship-cert-bar">
                  <Award size={15} className="text-accent" />
                  {item.certificateUrl ? (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent internship-cert-link"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span
                      title="Add your Google Drive certificate URL in src/data/portfolioData.ts"
                      className="internship-cert-link"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={13} className="text-accent" />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
