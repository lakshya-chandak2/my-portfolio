import { Download, Github, Linkedin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/pdfGenerator';

type SkillCategoryDisplay = {
  code?: string;
  tag?: string;
  title: string;
  skills: { id: string; name: string }[];
};

export function ResumePage() {
  const { identity, about, resume, research, internships, projects } = PORTFOLIO_DATA;
  const skillCategories = PORTFOLIO_DATA.skillCategories as unknown as SkillCategoryDisplay[];
  const technicalProjects = projects.filter(
    (p) => (p.domain as string) !== 'Event Volunteering'
  );

  return (
    <>
      <PageHeader
        breadcrumb="~/portfolio/cv — curriculum vitae"
        title="Resume / CV"
        subtitle=""
      />

      <section className="container">
        <div className="resume-toolbar no-print">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => downloadResumePdf()}
          >
            <Download size={16} />
            <span>Download CV (PDF)</span>
          </button>
        </div>

        <div className="resume-paper-wrap">
          <article className="resume-sheet" aria-label="Curriculum Vitae Preview">
            <header className="cv-header">
              <div className="cv-header-info">
                <h2 className="cv-name">{identity.name}</h2>
                <p className="cv-tagline">
                  {identity.roleTitle} &mdash; {identity.disciplines}
                </p>
                <div className="cv-meta-lines">
                  <span>
                    {identity.email} &bull; {identity.location}
                  </span>
                  <div className="cv-contact-row">
                    <span>{identity.availability}</span>
                    <div className="cv-social-badges" aria-label="Profile Badges">
                      <span className="cv-social-badge cv-badge-mono" title="LinkedIn">
                        <Linkedin size={12} />
                      </span>
                      <span className="cv-social-badge cv-badge-mono-circle" title="GitHub">
                        <Github size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            <section className="cv-section">
              <h3 className="cv-section-title">Profile &amp; Objective</h3>
              <p className="cv-text">{resume.objective}</p>
            </section>

            <section className="cv-section">
              <h3 className="cv-section-title">Education</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div>
                  <div className="cv-item-header">
                    <span className="cv-item-title">{about.education.college.degree}</span>
                    <span className="cv-item-meta">{about.education.college.period}</span>
                  </div>
                  <p className="cv-text" style={{ fontSize: '0.84rem', color: '#32423a' }}>
                    {about.education.college.institution} &bull; Focus: {about.education.college.focus}
                  </p>
                </div>

                <div>
                  <div className="cv-item-header">
                    <span className="cv-item-title">{about.education.school.level}</span>
                    <span className="cv-item-meta">{about.education.school.period}</span>
                  </div>
                  <p className="cv-text" style={{ fontSize: '0.84rem', color: '#32423a' }}>
                    {about.education.school.institution} &bull; {about.education.school.stream}
                  </p>
                </div>

                <div>
                  <div className="cv-item-header">
                    <span className="cv-item-title">
                      Design &amp; Visualization &mdash; {about.designAndVisualization.source}
                    </span>
                    <span className="cv-item-meta">{about.designAndVisualization.period}</span>
                  </div>
                  <p className="cv-text" style={{ fontSize: '0.84rem', color: '#32423a' }}>
                    {about.designAndVisualization.description}
                  </p>
                </div>
              </div>
            </section>

            <section className="cv-section">
              <h3 className="cv-section-title">Technical &amp; Design Skills</h3>
              <div className="cv-two-col">
                {skillCategories.map((cat) => (
                  <div key={cat.title}>
                    <div className="cv-item-title" style={{ fontSize: '0.84rem', marginBottom: '2px' }}>
                      {cat.code ? `${cat.code}. ` : ''}
                      {cat.title}
                    </div>
                    <p className="cv-text" style={{ fontSize: '0.82rem', color: '#32423a' }}>
                      {cat.skills.map((s) => s.name).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cv-section">
              <h3 className="cv-section-title">Internships</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {internships.map((item) => (
                  <div key={item.id}>
                    <div className="cv-item-header">
                      <span className="cv-item-title">{item.title}</span>
                      <span className="cv-item-meta">{item.duration}</span>
                    </div>
                    <div
                      className="cv-text"
                      style={{ fontStyle: 'italic', color: '#3b4d44', fontSize: '0.83rem' }}
                    >
                      {item.organizations.join(' · ')}
                    </div>
                    <p className="cv-text" style={{ fontSize: '0.83rem', marginTop: '2px' }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cv-section">
              <h3 className="cv-section-title">Research &amp; Publications</h3>
              <div className="cv-item-header">
                <span className="cv-item-title">{research.title}</span>
                <span className="cv-item-meta">{research.publicationDate}</span>
              </div>
              <p className="cv-text" style={{ fontSize: '0.83rem', color: '#32423a' }}>
                {research.publicationName} &bull; Author: {research.authors.primary} &bull; DOI:{' '}
                {research.doi}
              </p>
            </section>

            <section className="cv-section">
              <h3 className="cv-section-title">Selected Projects</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {technicalProjects.map((project) => (
                  <div key={project.id}>
                    <div className="cv-item-header">
                      <span className="cv-item-title">{project.title}</span>
                      <span className="cv-item-meta">{project.status}</span>
                    </div>
                    <p className="cv-text" style={{ fontSize: '0.83rem', color: '#32423a' }}>
                      {project.summary} ({project.stack.join(', ')})
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
