import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number; // depth layer 0.3 .. 1.0
  size: number;
  twinklePhase: number;
}

/**
 * Page 4 (/work) background: subtle cosmic starfield, faint orbital arcs,
 * and gentle pointer parallax space texture.
 */
export function SpaceTextureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    let animId = 0;
    let time = 0;
    const targetOffset = { x: 0, y: 0 };
    const currentOffset = { x: 0, y: 0 };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(76, Math.max(32, Math.floor((width * height) / 24000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.25 + Math.random() * 0.75,
        size: 0.65 + Math.random() * 1.1,
        twinklePhase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      currentOffset.x += (targetOffset.x - currentOffset.x) * 0.045;
      currentOffset.y += (targetOffset.y - currentOffset.y) * 0.045;

      // Subtle deep-space emerald nebula wash
      const cx = width * 0.72 + currentOffset.x * 10;
      const cy = height * 0.3 + currentOffset.y * 10;
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.45);
      glow.addColorStop(0, 'rgba(32, 201, 120, 0.042)');
      glow.addColorStop(0.5, 'rgba(28, 51, 38, 0.024)');
      glow.addColorStop(1, 'rgba(8, 13, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle orbital rings
      ctx.strokeStyle = 'rgba(32, 201, 120, 0.042)';
      ctx.lineWidth = 0.85;
      for (const r of [180, 310, 450]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Stars with parallax
      for (const s of stars) {
        const px = (s.x + currentOffset.x * s.z * 14 + width) % width;
        const py = (s.y + currentOffset.y * s.z * 14 + height) % height;
        const twinkle = prefersReducedMotion ? 0.38 : 0.24 + 0.24 * Math.sin(time + s.twinklePhase);
        const alpha = Math.min(0.45, Math.max(0.08, twinkle * s.z));

        ctx.fillStyle = s.z > 0.78 ? `rgba(57, 255, 136, ${alpha.toFixed(3)})` : `rgba(230, 241, 233, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fill();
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
      targetOffset.x = (e.clientX / width - 0.5) * 2;
      targetOffset.y = (e.clientY / height - 0.5) * 2;
    };
    const onResize = () => {
      init();
      draw();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="subpage-bg-canvas no-print" aria-hidden="true" />;
}
