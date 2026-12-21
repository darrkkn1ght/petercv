'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

/**
 * Refined architectural canvas: ultra-subtle static dot grid + soft diffused pointer light.
 * Zero distracting crosshairs or clutter behind typography.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const target = { x: -9999, y: -9999, active: false };
    const current = { x: -9999, y: -9999 };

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
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      if (!target.active) {
        current.x = target.x;
        current.y = target.y;
      }
      target.active = true;
    };

    const onPointerLeave = () => {
      target.active = false;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    const isDark = theme === 'dark';
    const dotColor = isDark ? 'rgba(244, 243, 239, 0.065)' : 'rgba(17, 17, 19, 0.075)';
    const arcColor = isDark ? 'rgba(244, 243, 239, 0.035)' : 'rgba(17, 17, 19, 0.045)';
    const spacing = 52;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle concentric editorial arcs anchored to right stage
      const cx = width * 0.78;
      const cy = height * 0.48;
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1;
      for (let r = 160; r <= 440; r += 90) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Soft diffused pointer glow
      if (target.active) {
        current.x += (target.x - current.x) * 0.08;
        current.y += (target.y - current.y) * 0.08;
        const grad = ctx.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          280
        );
        grad.addColorStop(
          0,
          isDark ? 'rgba(232, 93, 42, 0.085)' : 'rgba(200, 71, 26, 0.06)'
        );
        grad.addColorStop(1, 'rgba(232, 93, 42, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Quiet architectural dot matrix
      ctx.fillStyle = dotColor;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          ctx.beginPath();
          ctx.arc(col * spacing, row * spacing, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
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
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
