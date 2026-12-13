import { useEffect, useRef } from 'react';

/**
 * Page 6 (/resume) background: subtle architectural drafting dot matrix
 * with gentle illumination near the cursor.
 */
export function BlueprintGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animId = 0;
    let tick = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.012;
      const gap = 42;

      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          let radius = 0.9;
          let alpha = 0.09;

          if (pointer.active) {
            const dist = Math.hypot(pointer.x - x, pointer.y - y);
            if (dist < 135) {
              const factor = 1 - dist / 135;
              radius += factor * 0.85;
              alpha += factor * 0.16;
            }
          } else if (!prefersReducedMotion) {
            alpha += Math.sin(tick + x * 0.015 + y * 0.015) * 0.02;
          }

          ctx.fillStyle = `rgba(32, 201, 120, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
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
