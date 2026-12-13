import { FolderGit2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';

export function WorkPage() {
  const projects: ProjectItem[] = PORTFOLIO_DATA.projects;

  return (
    <>
      <PageHeader
        breadcrumb="~/portfolio/work — builds"
        title="Selected Work & Experience"
        subtitle=""
      />

      <section className="container">
        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="panel panel-interactive"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}
            >
              <div>
                <div className="card-title-row">
                  <span className="chip chip-accent">
                    {project.index} {'>'}_ {project.domain}
                  </span>
                  <span className="chip">{project.status}</span>
                </div>
                <h2 className="card-heading" style={{ marginBottom: '10px' }}>
                  {project.title}
                </h2>
                <p className="text-muted" style={{ fontSize: '0.94rem', margin: '0 0 16px' }}>
                  {project.summary}
                </p>

                <div
                  className="font-mono text-muted"
                  style={{ fontSize: '0.74rem', textTransform: 'uppercase', marginBottom: '8px', color: '#ffffffec' }}
                >
                  Execution &amp; Impact
                </div>
                <ul className="clean-list">
                  {project.architectureNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                {/* // FOR GITHUB LINK TO BE POSTED SOON... */}
                {/* <div
                  className="font-mono text-muted"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.78rem',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <FolderGit2 size={15} className="text-accent" />
                  <span>{project.repoPlaceholder}</span>
                </div> */}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
