import { useEffect, useRef } from 'react';

/**
 * Lightweight HTML Canvas falling binary rain ('0' and '1' only).
 * Tuned with crisp leading bits and balanced trail opacity for clear visibility
 * without compromising hero text readability.
 */
export function BinaryRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fontSize = 14;
    const columnWidth = 22;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let animId = 0;
    let lastTick = 0;
    const frameInterval = 54; // ~18fps calm, understated cadence

    const setup = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.max(1, Math.floor(width / columnWidth));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * (height / fontSize)));
      speeds = Array.from({ length: columns }, () => 0.42 + Math.random() * 0.48);

      ctx.fillStyle = '#080D0A';
      ctx.fillRect(0, 0, width, height);
    };

    const drawFrame = () => {
      // Trail fade into #080D0A
      ctx.fillStyle = 'rgba(8, 13, 10, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const bit = Math.random() > 0.5 ? '1' : '0';
        const x = i * columnWidth + 3;
        const y = drops[i] * fontSize;

        const isHead = Math.random() > 0.88;
        ctx.fillStyle = isHead
          ? 'rgba(57, 255, 136, 0.32)'
          : 'rgba(32, 201, 120, 0.14)';

        ctx.fillText(bit, x, y);

        if (y > height && Math.random() > 0.96) {
          drops[i] = 0;
        } else {
          drops[i] += speeds[i];
        }
      }
    };

    setup();

    if (prefersReducedMotion) {
      for (let i = 0; i < 24; i++) {
        drawFrame();
      }
      return;
    }

    const animate = (timestamp: number) => {
      if (timestamp - lastTick >= frameInterval) {
        drawFrame();
        lastTick = timestamp;
      }
      animId = window.requestAnimationFrame(animate);
    };

    animId = window.requestAnimationFrame(animate);

    const handleResize = () => {
      setup();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
