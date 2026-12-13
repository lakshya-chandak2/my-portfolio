import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const BOOT_SESSION_KEY = 'portfolio_boot_shown_v1';

/**
 * Brief terminal boot sequence displayed only while the site initially loads,
 * then automatically dismissed so the main hero stays clean and uncluttered.
 */
export function BootSequence() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(BOOT_SESSION_KEY) !== 'true';
    } catch {
      return false;
    }
  });
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);

  const logs = PORTFOLIO_DATA.identity.terminalLogs;

  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(false);
      try {
        sessionStorage.setItem(BOOT_SESSION_KEY, 'true');
      } catch {
        // Ignore
      }
      return;
    }

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStep(1), 260));
    timers.push(window.setTimeout(() => setStep(2), 560));
    timers.push(window.setTimeout(() => setStep(3), 860));
    timers.push(window.setTimeout(() => setFading(true), 1250));
    timers.push(
      window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem(BOOT_SESSION_KEY, 'true');
        } catch {
          // Ignore
        }
      }, 1550)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [visible]);

  const dismissNow = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, 'true');
    } catch {
      // Ignore
    }
  };

  if (!visible) return null;

  return (
    <div className={`boot-overlay ${fading ? 'fading' : ''}`} role="status" aria-live="polite">
      <div className="boot-terminal-box">
        <div className="boot-terminal-bar">
          <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
            kali@portfolio:~
          </span>
          <button type="button" className="boot-skip-btn" onClick={dismissNow}>
            skip
          </button>
        </div>

        <div className="boot-lines">
          {logs.map((line, idx) => (
            <div
              key={line}
              className={`boot-line ${idx < step ? 'shown' : ''}`}
            >
              <span className="text-accent">&gt;</span>
              <span>{line}</span>
              {idx === step - 1 && step < 3 && <span className="terminal-cursor boot-cursor" />}
            </div>
          ))}
        </div>

        <div className="boot-progress-track">
          <div
            className="boot-progress-fill"
            style={{ width: `${Math.min(100, (step / logs.length) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
