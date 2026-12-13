import { useState } from 'react';
import { BookOpen, Check, Copy, Download, ExternalLink, FileCheck2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { downloadResearchPaperPdf } from '../utils/pdfGenerator';

export function ResearchPage() {
  const { research } = PORTFOLIO_DATA;
  const [copiedBib, setCopiedBib] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(research.bibtexPlaceholder);
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <>
      <PageHeader
        breadcrumb="~/portfolio/research — academic record"
        title={research.heading}
        subtitle=""
      />

      <section className="container">
        <div className="research-layout">
          {/* Primary Academic Paper Record */}
          <article className="panel research-monograph">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <span className="chip chip-accent">
                <FileCheck2 size={13} />
                <span>{research.statusBadge}</span>
              </span>
              <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                {research.publicationDate}
              </span>
            </div>

            <h2 className="research-title">{research.title}</h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', fontSize: '0.93rem', color: 'var(--text-muted)' }}>
              <div>
                <span className="font-mono" style={{ color: 'var(--text-main)' }}>
                  Author:
                </span>{' '}
                {research.authors.primary} ({research.authors.affiliation})
              </div>
            </div>

            <div className="research-abstract-box">
              <div
                className="eyebrow"
                style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <BookOpen size={13} />
                <span>Abstract</span>
              </div>
              <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '0.97rem', lineHeight: 1.75 }}>
                {research.abstract}
              </p>
            </div>

            <div style={{ marginBottom: '26px' }}>
              <div
                className="font-mono text-muted"
                style={{ fontSize: '0.76rem', textTransform: 'uppercase', marginBottom: '10px' }}
              >
                Research Keywords
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {research.keywords.map((keyword) => (
                  <span key={keyword} className="chip">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => downloadResearchPaperPdf()}
              >
                <Download size={16} />
                <span>Download Research Paper PDF</span>
              </button>

              <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                Generates formatted PDF from metadata (or link your final journal PDF).
              </span>
            </div> */}
          </article>

          {/* Right Sidebar: Publication Metadata & Citation */}
          <aside className="stack-col">
            <div className="panel">
              <span className="eyebrow">Publication Metadata</span>
              <h3 className="card-heading" style={{ marginBottom: '16px' }}>
                Bibliographic Details
              </h3>

              <div className="research-meta-table">
                <div className="research-meta-row">
                  <div className="research-meta-key">Publication</div>
                  <div className="research-meta-val">{research.publicationName}</div>
                </div>
                <div className="research-meta-row">
                  <div className="research-meta-key">Date</div>
                  <div className="research-meta-val">{research.publicationDate}</div>
                </div>
                <div className="research-meta-row">
                  <div className="research-meta-key">Author</div>
                  <div className="research-meta-val">{research.authors.primary}</div>
                </div>
                <div className="research-meta-row">
                  <div className="research-meta-key">Affiliation</div>
                  <div className="research-meta-val">{research.authors.affiliation}</div>
                </div>
                <div className="research-meta-row">
                  <div className="research-meta-key">DOI</div>
                  <div className="research-meta-val font-mono" style={{ fontSize: '0.84rem' }}>
                    {research.doi}
                  </div>
                </div>
                <div className="research-meta-row">
                  <div className="research-meta-key">URL</div>
                  <a
                  href={research.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="research-meta-val font-mono hover:underline cursor-pointer"
                  style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: 'inherit' }}
                  >
                  <span>{research.publicationUrl}</span>
                  <ExternalLink size={13} className="text-accent" />
                  </a>
                </div>
              </div>
            </div>
            <div className="panel">
              <span className="eyebrow">Data Scope</span>
              <p className="text-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                {research.methodologyNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
