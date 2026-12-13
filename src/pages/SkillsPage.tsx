import { Award, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PORTFOLIO_DATA, SkillStage, STAGE_LABELS } from '../data/portfolioData';

export function SkillsPage() {
  const { skillCategories, certifications } = PORTFOLIO_DATA;

  return (
    <div className="skills-page-shell">
      <PageHeader
        breadcrumb="~/portfolio/skills — technical stack & credentials"
        title="Skills & Expertise"
        subtitle=""
      />

      <section className="container skills-page-section">
        <div className="skills-categories-grid">
          {skillCategories.map((category) => (
            <article key={category.code} className="panel panel-interactive skill-category-card">
              <div className="skill-card-head">
                <span className="chip chip-accent">
                  {category.code} {'>'}_ {category.tag}
                </span>
                <h2 className="card-heading" style={{ marginTop: '10px' }}>
                  {category.title}
                </h2>
              </div>

              <div className="skill-items-list">
                {category.skills.map((skill) => (
                  <div key={skill.id} className="skill-row">
                    <div className="skill-row-top">
                      <span className="skill-name">{skill.name}</span>

                      <div
                        className="segment-meter"
                        aria-label={`Stage ${skill.level} of 5: ${STAGE_LABELS[skill.level]}`}
                      >
                        {([1, 2, 3, 4, 5] as SkillStage[]).map((step) => (
                          <span
                            key={step}
                            className={`segment-pip ${step <= skill.level ? 'filled' : ''}`}
                          />
                        ))}
                        <span className="skill-stage-label">{STAGE_LABELS[skill.level]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="certifications-section">
          <div className="certifications-header">
            <span className="eyebrow" style={{ marginBottom: '4px' }}>
              {'>'}_ Verified Credentials
            </span>
            <h2 className="certifications-heading">Certifications</h2>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert) => (
              <article key={cert.id ?? cert.title} className="panel panel-interactive cert-card">
                <div>
                  <div className="card-title-row cert-card-meta">
                    <span className="chip chip-accent">{cert.issuer}</span>
                    <span className="chip">{cert.year}</span>
                  </div>
                  <h3 className="card-heading cert-card-title">{cert.title}</h3>
                </div>

                <div className="font-mono text-muted cert-card-footer">
                  <Award size={14} className="text-accent" />
                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent cert-card-link"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span
                      title="Add your Google Drive certificate URL in src/data/portfolioData.ts"
                      className="cert-card-link"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={12} className="text-accent" />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
