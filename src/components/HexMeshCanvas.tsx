import { useEffect, useRef } from 'react';

interface HexNode {
  cx: number;
  cy: number;
  phase: number;
}

/**
 * Internships (/internships) background: subtle cybersecurity hexagonal lattice
 * with faint travelling verification pulses and pointer-proximity illumination.
 */
export function HexMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let hexes: HexNode[] = [];
    let animId = 0;
    let tick = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const radius = 40;
    const hexHeight = Math.sqrt(3) * radius;
    const horizStep = radius * 1.5;

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      hexes = [];
      const cols = Math.ceil(width / horizStep) + 2;
      const rows = Math.ceil(height / hexHeight) + 2;

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const cx = col * horizStep;
          const cy = row * hexHeight + (col % 2 === 1 ? hexHeight / 2 : 0);
          hexes.push({
            cx,
            cy,
            phase: col * 0.45 + row * 0.65,
          });
        }
      }
    };

    const drawHexagon = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = cx + r * Math.cos(angle);
        const py = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.012;

      for (const h of hexes) {
        const wave = prefersReducedMotion ? 0 : Math.sin(tick - h.phase) * 0.5 + 0.5;
        let strokeAlpha = 0.036 + (wave > 0.9 ? (wave - 0.9) * 0.22 : 0);
        let fillAlpha = 0;

        if (pointer.active) {
          const dist = Math.hypot(pointer.x - h.cx, pointer.y - h.cy);
          if (dist < 145) {
            const factor = 1 - dist / 145;
            strokeAlpha += factor * 0.13;
            fillAlpha = factor * 0.022;
          }
        }

        drawHexagon(h.cx, h.cy, radius - 2);

        if (fillAlpha > 0) {
          ctx.fillStyle = `rgba(57, 255, 136, ${fillAlpha.toFixed(3)})`;
          ctx.fill();
        }

        ctx.strokeStyle = `rgba(32, 201, 120, ${strokeAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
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
