import { Compass, GraduationCap, Layers, ShieldCheck, Target, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutPage() {
  const { about, identity } = PORTFOLIO_DATA;

  return (
    <>
      <PageHeader
        breadcrumb="~/portfolio/about — profile & background"
        title="About Me"
        subtitle=""
      />

      <section className="container" style={{ paddingBottom: '84px' }}>
        <div className="editorial-two-col">
          {/* Left Column */}
          <div className="stack-col">
            <article className="panel panel-interactive">
              <div className="card-title-row">
                <h2 className="card-heading card-heading-accent">Introduction</h2>
                <User size={19} className="text-accent" />
              </div>
              <p style={{ whiteSpace: 'pre-line', margin: '0 0 14px', color: 'var(--text-main)', fontSize: '0.98rem' }}>
                {about.professionalIntro}
              </p>
            </article>

            <article className="panel panel-interactive">
              <div className="card-title-row">
                <h2 className="card-heading card-heading-accent">Education</h2>
                <GraduationCap size={19} className="text-accent" />
              </div>

              {/* College */}
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '1rem' }}>
                  {about.education.college.degree}
                </div>
                <div
                  className="font-mono text-muted"
                  style={{ fontSize: '0.82rem', marginTop: '4px' }}
                >
                  {about.education.college.institution} &bull; {about.education.college.period}
                </div>
                <div style={{ color: 'var(--accent-secondary)', fontSize: '0.86rem', marginTop: '6px' }}>
                  {about.education.college.focus}
                </div>
              </div>

              <div className="edu-divider" aria-hidden="true">
                <span className="edu-divider-dash" />
              </div>

              {/* School */}
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '1rem' }}>
                  {about.education.school.level}
                </div>
                <div
                  className="font-mono text-muted"
                  style={{ fontSize: '0.82rem', marginTop: '4px' }}
                >
                  {about.education.school.institution} &bull; {about.education.school.period}
                </div>
                <div style={{ color: 'var(--accent-secondary)', fontSize: '0.86rem', marginTop: '6px' }}>
                  {about.education.school.stream}
                </div>
              </div>
            </article>

            <article className="panel panel-interactive">
              <div className="card-title-row">
                <h2 className="card-heading card-heading-accent">Design &amp; Visualization</h2>
                <Layers size={19} className="text-accent" />
              </div>
              <div
                className="font-mono text-muted"
                style={{ fontSize: '0.82rem', marginBottom: '12px' }}
              >
                {about.designAndVisualization.source} &bull; {about.designAndVisualization.period}
              </div>
              <p style={{ margin: '0 0 14px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {about.designAndVisualization.description}
              </p>
              <ul className="clean-list">
                {about.designAndVisualization.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          {/* Right Column */}
          <div className="stack-col">
            <article className="panel panel-interactive">
              <div className="card-title-row">
                <h2 className="card-heading card-heading-accent">Core Focus Areas</h2>
                <Compass size={19} className="text-accent" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {about.interests.map((interest) => (
                  <div
                    key={interest.label}
                    style={{
                      padding: '14px 16px',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(8, 13, 10, 0.65)',
                    }}
                  >
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.86rem',
                        color: 'var(--text-main)',
                        fontWeight: 500,
                        marginBottom: '4px',
                      }}
                    >
                      {interest.label}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {interest.detail}
                    </div>
                  </div>
                ))}
              </div>
            </article>
            <article className="panel panel-interactive">
              <div className="card-title-row">
                <h2 className="card-heading card-heading-accent">Goals</h2>
                <Target size={19} className="text-accent" />
              </div>
              <ul className="clean-list">
                {about.careerGoals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
