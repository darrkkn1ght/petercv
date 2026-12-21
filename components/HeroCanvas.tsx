'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

/**
 * Lightweight HTML5 Canvas architectural coordinate grid & subtle vector field.
 * Replaces the heavy Three.js WebGL scene with crisp, zero-bloat interactive geometry.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    const spacing = 44;
    const isDark = theme === 'dark';
    const baseColor = isDark ? 'rgba(244, 243, 239, 0.11)' : 'rgba(17, 17, 19, 0.11)';
    const accentColor = isDark ? 'rgba(232, 93, 42, 0.65)' : 'rgba(200, 71, 26, 0.55)';
    const ringColor = isDark ? 'rgba(244, 243, 239, 0.05)' : 'rgba(17, 17, 19, 0.055)';

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Architectural concentric compass arcs in top-right quadrant
      const cx = width * 0.78;
      const cy = height * 0.42;
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1;
      for (let r = 110; r <= 390; r += 70) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Subtle interactive dot & crosshair field
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * spacing;
          const y = row * spacing;

          const dx = pointer.active ? pointer.x - x : 9999;
          const dy = pointer.active ? pointer.y - y : 9999;
          const dist = Math.hypot(dx, dy);
          const influence = pointer.active ? Math.max(0, 1 - dist / 190) : 0;

          const wave = prefersReduced
            ? 0
            : Math.sin((col * 0.35 + row * 0.25) + t) * 1.4;

          const px = x - dx * influence * 0.06;
          const py = y - dy * influence * 0.06 + wave;

          if (influence > 0.18) {
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 1;
            const arm = 3 + influence * 4;
            ctx.beginPath();
            ctx.moveTo(px - arm, py);
            ctx.lineTo(px + arm, py);
            ctx.moveTo(px, py - arm);
            ctx.lineTo(px, py + arm);
            ctx.stroke();
          } else {
            ctx.fillStyle = baseColor;
            ctx.beginPath();
            ctx.arc(px, py, 1.15, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReduced) {
        t += 0.012;
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
