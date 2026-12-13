import { ReactNode, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ElectronNetworkCanvas } from './ElectronNetworkCanvas';
import { CodeStreamCanvas } from './CodeStreamCanvas';
import { SpaceTextureCanvas } from './SpaceTextureCanvas';
import { HexMeshCanvas } from './HexMeshCanvas';
import { QuantumFieldCanvas } from './QuantumFieldCanvas';
import { BlueprintGridCanvas } from './BlueprintGridCanvas';
import { BootSequence } from './BootSequence';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/work', label: 'Work' },
  { to: '/internships', label: 'Internships' },
  { to: '/research', label: 'Research' },
  { to: '/resume', label: 'CV' },
];

function XLogoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function SubpageBackground({ pathname }: { pathname: string }) {
  switch (pathname) {
    case '/about':
      return <ElectronNetworkCanvas />;
    case '/skills':
      return <CodeStreamCanvas />;
    case '/work':
      return <SpaceTextureCanvas />;
    case '/internships':
      return <HexMeshCanvas />;
    case '/research':
      return <QuantumFieldCanvas />;
    case '/resume':
      return <BlueprintGridCanvas />;
    default:
      return null;
  }
}

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { identity } = PORTFOLIO_DATA;

  return (
    <div className="app-shell">
      <BootSequence />
      <SubpageBackground pathname={pathname} />

      <header className="site-header no-print">
        <div className="container nav-inner">
          <Link to="/" className="brand-mark" onClick={() => setMobileOpen(false)}>
            <span className="brand-glyph">[{'>'}_]</span>
            <span>{identity.handle}</span>
            <span className="status-dot" title={identity.availability} />
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <div>
            <span className="text-accent">~/</span> {identity.name} &middot;{' '}
            <span>{identity.availability}</span>
          </div>
          <div className="footer-links" aria-label="Social Links">
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={identity.x}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
              aria-label="X"
              title="X"
            >
              <XLogoIcon />
            </a>
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={`mailto:${identity.email}`}
              className="footer-icon-btn"
              aria-label="Email"
              title="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
