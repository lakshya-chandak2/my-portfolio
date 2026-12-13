import { useEffect, useRef } from 'react';

interface CodeToken {
  x: number;
  y: number;
  vy: number;
  text: string;
  opacity: number;
}

const TOKENS = [
  'const',
  'async',
  '0x3F',
  'TCP',
  'SQL',
  'SHA',
  'TLS',
  '=>',
  '&&',
  '!=',
  '::',
  'fn()',
  '[]',
  '{}',
  'chmod',
  'SELECT',
  'JOIN',
  'grep',
  'ping',
  'struct',
];

/**
 * Page 3 (/skills) background: subtle drifting code & syntax token stream
 * that illuminates tokens near the pointer.
 */
export function CodeStreamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let items: CodeToken[] = [];
    let animId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(14, Math.floor((width * height) / 46000)));
      items = Array.from({ length: count }, () => ({
        x: Math.random() * (width - 60) + 20,
        y: Math.random() * height,
        vy: 0.13 + Math.random() * 0.19,
        text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
        opacity: 0.055 + Math.random() * 0.065,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 12px "JetBrains Mono", monospace';

      for (const item of items) {
        if (!prefersReducedMotion) {
          item.y += item.vy;
          if (item.y > height + 24) {
            item.y = -18;
            item.x = Math.random() * (width - 60) + 20;
            item.text = TOKENS[Math.floor(Math.random() * TOKENS.length)];
          }
        }

        let alpha = item.opacity;
        if (pointer.active) {
          const dist = Math.hypot(pointer.x - item.x, pointer.y - item.y);
          if (dist < 140) {
            alpha += (1 - dist / 140) * 0.15;
          }
        }

        ctx.fillStyle = `rgba(57, 255, 136, ${alpha.toFixed(3)})`;
        ctx.fillText(item.text, item.x, item.y);
      }
    };

    init();
    draw();

    const loop = () => {
      draw();
      animId = window.requestAnimationFrame(loop);
    };

    if (!prefersReducedMotion) {
      animId = window.requestAnimationFrame(loop);
    }

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onResize = () => {
      init();
      draw();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="subpage-bg-canvas no-print" aria-hidden="true" />;
}
