import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Download, Mail, UserRound } from 'lucide-react';
import { BinaryRainCanvas } from '../components/BinaryRainCanvas';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/pdfGenerator';

export function HomePage() {
  const { identity, research } = PORTFOLIO_DATA;
  const fullName = identity.name;
  const [typedName, setTypedName] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedName(fullName);
      return;
    }

    let index = 0;
    setTypedName('');
    const timer = window.setInterval(() => {
      index += 1;
      setTypedName(fullName.slice(0, index));
      if (index >= fullName.length) {
        window.clearInterval(timer);
      }
    }, 85);

    return () => window.clearInterval(timer);
  }, [fullName]);

  return (
    <>
      <section className="hero-section" aria-label="Introduction">
        <BinaryRainCanvas />
        <div className="hero-vignette" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-content">
            <h1 className="hero-name-heading" aria-label={fullName}>
              <span>{typedName}</span>
              <span className="terminal-cursor" aria-hidden="true" />
            </h1>

            <div className="hero-role-stack">
              <span className="hero-role-kicker">{identity.roleTitle}</span>
              <span className="hero-disciplines">{identity.disciplines}</span>
            </div>

            <p className="hero-intro">{identity.intro}</p>

            <div className="hero-actions">
              <Link to="/work" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => downloadResumePdf()}
              >
                <Download size={16} />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          <aside className="hero-photo-slot" aria-label="Profile Photo">
            <div className="photo-frame">
              <span className="frame-corner frame-tl" aria-hidden="true" />
              <span className="frame-corner frame-tr" aria-hidden="true" />
              <span className="frame-corner frame-bl" aria-hidden="true" />
              <span className="frame-corner frame-br" aria-hidden="true" />

              <div className="photo-media-stage">
                {identity.photoUrl ? (
                  <img
                    src={identity.photoUrl}
                    alt={identity.name}
                    className="hero-portrait-img"
                  />
                ) : (
                  <div className="hero-portrait-placeholder">
                    <div className="portrait-icon-ring">
                      <UserRound size={42} className="text-accent" />
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--text-main)' }}>
                      [ Profile Photo Slot ]
                    </span>
                    <span
                      className="font-mono text-muted"
                      style={{ fontSize: '0.73rem', textAlign: 'center', maxWidth: '210px' }}
                    >
                      Add your image path to <code>identity.photoUrl</code> in{' '}
                      <code>portfolioData.ts</code>
                    </span>
                  </div>
                )}
              </div>

              <div className="photo-frame-footer">
                <span className="font-mono text-muted" style={{ fontSize: '0.72rem' }}>
                  {identity.photoLabel}
                </span>
                <span className="font-mono text-accent" style={{ fontSize: '0.72rem' }}>
                  ● ready
                </span>
              </div>
            </div>
          </aside>
        </div>

        <a href="#featured" className="scroll-dash-link" aria-label="Scroll to Featured">
          <span className="scroll-dash" />
        </a>
      </section>

      <section id="featured" className="home-highlight-strip">
        <div className="container">
          <h2 className="eyebrow" style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
            Featured
          </h2>
          <div className="home-highlight-grid">
            <div className="panel panel-interactive">
              <div className="card-title-row">
                <span className="eyebrow" style={{ margin: 0 }}>
                  Published Research
                </span>
                <BookOpen size={17} className="text-accent" />
              </div>
              <h3 className="card-heading" style={{ marginBottom: '10px', fontSize: '1.16rem' }}>
                {research.title}
              </h3>
              <p className="text-muted" style={{ fontSize: '0.92rem', margin: '0 0 18px' }}>
                {research.publicationName} &bull; {research.publicationDate}
              </p>
              <Link to="/research" className="font-mono text-accent" style={{ fontSize: '0.82rem' }}>
                Read abstract &amp; publication details →
              </Link>
            </div>

            <div
              className="panel panel-interactive"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div className="card-title-row">
                  <span className="eyebrow" style={{ margin: 0 }}>
                    Internship Status
                  </span>
                  <Mail size={17} className="text-accent" />
                </div>
                <h3 className="card-heading" style={{ marginBottom: '10px', fontSize: '1.16rem' }}>
                  {identity.availability}
                </h3>
                <p className="text-muted" style={{ fontSize: '0.92rem', margin: '0 0 18px' }}>
                  Interested in internships across software development, defensive cybersecurity, networking, digital forensics, and visual/digital media.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                <Link to="/resume" className="font-mono text-accent" style={{ fontSize: '0.82rem' }}>
                  View one-page CV →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
