import { useEffect, useRef } from 'react';

/**
 * Page 5 (/research) background: quantum wave-interference field
 * with flowing harmonic probability curves and subtle cursor phase ripples.
 */
export function QuantumFieldCanvas() {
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
    let phase = 0;
    const pointer = { x: width * 0.5, y: height * 0.5, active: false };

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
      phase += 0.011;

      const waveCount = 5;
      const stepX = 20;

      // Interference wave lines
      for (let w = 0; w < waveCount; w++) {
        const baseY = (height / (waveCount + 1)) * (w + 1);
        const alpha = 0.055 + (w % 2) * 0.03;
        ctx.strokeStyle = `rgba(57, 255, 136, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();

        for (let x = 0; x <= width; x += stepX) {
          const primary = Math.sin(x * 0.008 + phase + w * 0.7) * 14;
          const harmonic = Math.cos(x * 0.015 - phase * 0.8 + w) * 7;

          let pointerPerturb = 0;
          if (pointer.active) {
            const dist = Math.hypot(x - pointer.x, baseY - pointer.y);
            if (dist < 190) {
              pointerPerturb = Math.sin(dist * 0.05 - phase * 1.8) * (1 - dist / 190) * 10;
            }
          }

          const y = baseY + primary + harmonic + pointerPerturb;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Quantum orbital nodes around pointer when active
      if (pointer.active) {
        for (let r = 1; r <= 2; r++) {
          const radius = r * 44 + Math.sin(phase * 1.3 + r) * 4;
          ctx.strokeStyle = `rgba(32, 201, 120, ${(0.11 / r).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
          ctx.stroke();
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
