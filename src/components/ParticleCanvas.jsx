// ============================================================
//  ParticleCanvas.jsx  –  Live floating particle network
// ============================================================

import { useEffect, useRef } from 'react';
import './ParticleCanvas.css';

const COLORS  = ['#4f46e5', '#ec4899', '#06b6d4', '#f59e0b'];
const COUNT   = 90;
const MAX_DIST = 130;

class Particle {
  constructor(W, H) {
    this.W = W; this.H = H;
    this.reset();
  }
  reset() {
    this.x     = Math.random() * this.W;
    this.y     = Math.random() * this.H;
    this.vx    = (Math.random() - 0.5) * 0.4;
    this.vy    = (Math.random() - 0.5) * 0.4;
    this.r     = Math.random() * 1.8 + 0.5;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.alpha = Math.random() * 0.5 + 0.2;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > this.W || this.y < 0 || this.y > this.H) this.reset();
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle   = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export default function ParticleCanvas() {
  const canvasRef   = useRef(null);
  const stateRef    = useRef({ particles: [], rafId: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let W, H;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      stateRef.current.particles = Array.from({ length: COUNT }, () => new Particle(W, H));
    };
    resize();
    window.addEventListener('resize', resize);

    const drawLines = (particles) => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / MAX_DIST) * 0.12;
            ctx.strokeStyle = particles[i].color;
            ctx.lineWidth   = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      stateRef.current.particles.forEach((p) => { p.update(); p.draw(ctx); });
      drawLines(stateRef.current.particles);
      stateRef.current.rafId = requestAnimationFrame(loop);
    };
    stateRef.current.rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(stateRef.current.rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}
