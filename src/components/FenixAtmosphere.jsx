import { useEffect, useRef } from 'react';

// Atmósfera viva Fénix Digital: brasas de fuego y chispas cian neón con profundidad 3D
export default function FenixAtmosphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = width < 768 ? 26 : 48;
    const particles = Array.from({ length: count }, (_, i) => {
      const isFire = i % 3 !== 0; // 2/3 brasas fuego, 1/3 chispas cian neón
      const depth = 0.4 + Math.random() * 0.9; // profundidad 3D aparente
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (1.4 + Math.random() * 2.8) * depth,
        vy: -(0.35 + Math.random() * 0.95) * depth,
        vx: (Math.random() - 0.5) * 0.45,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.015 + Math.random() * 0.025,
        alpha: 0.35 + Math.random() * 0.6,
        color: isFire
          ? Math.random() > 0.4
            ? '#ff6a1a'
            : '#facc15'
          : '#00d4ff',
        glow: isFire ? 'rgba(255, 90, 31, 0.9)' : 'rgba(0, 212, 255, 0.9)',
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.35;
        p.y += p.vy;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = p.r * 5.5;
        ctx.shadowColor = p.glow;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full opacity-80"
    />
  );
}
