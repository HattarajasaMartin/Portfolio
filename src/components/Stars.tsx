'use client';

import { useEffect, useRef } from 'react';

export default function Stars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    let W: number, H: number;
    let stars: { x: number; y: number; r: number; speed: number; phase: number }[] = [];
    let meteors: { x: number; y: number; len: number; speed: number; a: number }[] = [];
    let animId: number;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.3,
        speed: Math.random() * 0.004 + 0.002,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    const meteorInterval = setInterval(() => {
      meteors.push({
        x: Math.random() * W,
        y: -80,
        len: Math.random() * 80 + 60,
        speed: Math.random() * 5 + 5,
        a: 1,
      });
    }, 1800);

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      t += 0.016;

      for (const s of stars) {
        const alpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed * 60 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.fill();
      }

      meteors = meteors.filter((m) => m.a > 0.02);
      for (const m of meteors) {
        const grad = ctx.createLinearGradient(m.x, m.y, m.x + m.len * 0.5, m.y + m.len);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, `rgba(255,255,255,${m.a.toFixed(2)})`);
        grad.addColorStop(1, `rgba(78,205,196,${(m.a * 0.6).toFixed(2)})`);
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + m.len * 0.5, m.y + m.len);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        m.x += m.speed * 0.5;
        m.y += m.speed;
        m.a *= 0.97;
      }

      animId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(meteorInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}
    />
  );
}