import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  layer: number;
  color: string;
}

interface DustParticle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  color: string;
  pulsePhase: number;
}

interface Asteroid {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  angle: number;
  rotSpeed: number;
  opacity: number;
  points: { r: number; a: number }[];
}

export const InMissionSpaceEnvironment: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const dustRef = useRef<DustParticle[]>([]);
  const asteroidsRef = useRef<Asteroid[]>([]);
  const satelliteRef = useRef<{ x: number; y: number; vx: number; vy: number; blinkPhase: number }>({
    x: -100,
    y: 120,
    vx: 0.25,
    vy: 0.05,
    blinkPhase: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initScene();
    };

    const initScene = () => {
      const W = canvas.width;
      const H = canvas.height;

      // 1. Stars (3 Parallax Layers)
      const starColors = ['#ffffff', '#00d4ff', '#a78bfa', '#f472b6', '#fbbf24'];
      const starCount = Math.floor((W * H) / 3500);
      starsRef.current = Array.from({ length: starCount }, () => {
        const layer = Math.random() < 0.6 ? 1 : Math.random() < 0.85 ? 2 : 3;
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          size: layer === 1 ? Math.random() * 1.2 + 0.5 : layer === 2 ? Math.random() * 1.8 + 1 : Math.random() * 2.5 + 1.5,
          opacity: Math.random() * 0.7 + 0.3,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinklePhase: Math.random() * Math.PI * 2,
          layer,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        };
      });

      // 2. Cosmic Dust Particles
      const dustColors = ['rgba(0, 212, 255, ', 'rgba(139, 92, 246, ', 'rgba(244, 114, 182, ', 'rgba(251, 191, 36, '];
      dustRef.current = Array.from({ length: 45 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.4 + 0.1,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15 - 0.05,
        color: dustColors[Math.floor(Math.random() * dustColors.length)],
        pulsePhase: Math.random() * Math.PI * 2,
      }));

      // 3. Tiny Drifting Asteroids
      asteroidsRef.current = Array.from({ length: 6 }, () => {
        const size = Math.random() * 8 + 4;
        const numPoints = Math.floor(Math.random() * 4) + 6;
        const points = Array.from({ length: numPoints }, (_, i) => ({
          r: size * (0.7 + Math.random() * 0.6),
          a: (i * Math.PI * 2) / numPoints,
        }));
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          size,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          angle: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.01,
          opacity: Math.random() * 0.35 + 0.15,
          points,
        };
      });
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      time += 0.016;
      const W = canvas.width;
      const H = canvas.height;

      // Smooth subtle camera float drift
      const camX = Math.sin(time * 0.2) * 12;
      const camY = Math.cos(time * 0.15) * 8;

      ctx.clearRect(0, 0, W, H);

      // --- LAYER 1: Deep Cosmic Space Gradient Background ---
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#03030d');
      bgGrad.addColorStop(0.5, '#070618');
      bgGrad.addColorStop(1, '#02020a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // --- LAYER 2: Large Glowing Purple & Blue Nebulae ---
      ctx.save();
      // Nebula 1 (Upper Right Deep Purple/Magenta Glow)
      const neb1X = W * 0.75 + camX * 0.5;
      const neb1Y = H * 0.3 + camY * 0.5;
      const neb1Grad = ctx.createRadialGradient(neb1X, neb1Y, 10, neb1X, neb1Y, W * 0.5);
      neb1Grad.addColorStop(0, 'rgba(139, 92, 246, 0.22)');
      neb1Grad.addColorStop(0.4, 'rgba(168, 85, 247, 0.12)');
      neb1Grad.addColorStop(0.7, 'rgba(236, 72, 153, 0.05)');
      neb1Grad.addColorStop(1, 'transparent');
      ctx.fillStyle = neb1Grad;
      ctx.fillRect(0, 0, W, H);

      // Nebula 2 (Lower Left Deep Cyan/Blue Glow)
      const neb2X = W * 0.2 + camX * 0.3;
      const neb2Y = H * 0.7 + camY * 0.3;
      const neb2Grad = ctx.createRadialGradient(neb2X, neb2Y, 20, neb2X, neb2Y, W * 0.55);
      neb2Grad.addColorStop(0, 'rgba(0, 212, 255, 0.2)');
      neb2Grad.addColorStop(0.5, 'rgba(59, 130, 246, 0.1)');
      neb2Grad.addColorStop(1, 'transparent');
      ctx.fillStyle = neb2Grad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // --- LAYER 3: Distant Slowly Rotating Planets & Moon ---
      ctx.save();

      // Planet A: Distant Gas Giant (Upper Right)
      const p1X = W * 0.82 + camX * 0.2;
      const p1Y = H * 0.22 + camY * 0.2;
      const p1Radius = Math.min(W, H) * 0.08;

      // Planet A Atmosphere Outer Glow
      const p1Glow = ctx.createRadialGradient(p1X, p1Y, p1Radius * 0.8, p1X, p1Y, p1Radius * 1.6);
      p1Glow.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
      p1Glow.addColorStop(1, 'transparent');
      ctx.fillStyle = p1Glow;
      ctx.beginPath();
      ctx.arc(p1X, p1Y, p1Radius * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Planet A Sphere Gradient
      const p1Grad = ctx.createRadialGradient(p1X - p1Radius * 0.3, p1Y - p1Radius * 0.3, p1Radius * 0.1, p1X, p1Y, p1Radius);
      p1Grad.addColorStop(0, '#c084fc');
      p1Grad.addColorStop(0.5, '#7e22ce');
      p1Grad.addColorStop(1, '#3b0764');
      ctx.fillStyle = p1Grad;
      ctx.beginPath();
      ctx.arc(p1X, p1Y, p1Radius, 0, Math.PI * 2);
      ctx.fill();

      // Planet A Subtle Ring
      ctx.save();
      ctx.translate(p1X, p1Y);
      ctx.rotate(-0.35);
      ctx.scale(1, 0.25);
      ctx.beginPath();
      ctx.arc(0, 0, p1Radius * 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
      ctx.lineWidth = p1Radius * 0.2;
      ctx.stroke();
      ctx.restore();

      // Planet B: Nearby Detailed Moon (Upper Left)
      const p2X = W * 0.12 + camX * 0.4;
      const p2Y = H * 0.2 + camY * 0.4;
      const p2Radius = Math.min(W, H) * 0.05;

      const p2Glow = ctx.createRadialGradient(p2X, p2Y, p2Radius, p2X, p2Y, p2Radius * 1.5);
      p2Glow.addColorStop(0, 'rgba(0, 212, 255, 0.25)');
      p2Glow.addColorStop(1, 'transparent');
      ctx.fillStyle = p2Glow;
      ctx.beginPath();
      ctx.arc(p2X, p2Y, p2Radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      const p2Grad = ctx.createRadialGradient(p2X - p2Radius * 0.3, p2Y - p2Radius * 0.3, p2Radius * 0.1, p2X, p2Y, p2Radius);
      p2Grad.addColorStop(0, '#e2e8f0');
      p2Grad.addColorStop(0.5, '#94a3b8');
      p2Grad.addColorStop(1, '#1e293b');
      ctx.fillStyle = p2Grad;
      ctx.beginPath();
      ctx.arc(p2X, p2Y, p2Radius, 0, Math.PI * 2);
      ctx.fill();

      // Moon subtle crater details
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.beginPath();
      ctx.arc(p2X - p2Radius * 0.2, p2Y - p2Radius * 0.1, p2Radius * 0.22, 0, Math.PI * 2);
      ctx.arc(p2X + p2Radius * 0.3, p2Y + p2Radius * 0.2, p2Radius * 0.18, 0, Math.PI * 2);
      ctx.arc(p2X - p2Radius * 0.1, p2Y + p2Radius * 0.3, p2Radius * 0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // --- LAYER 4: Deep Parallax Stars & Twinkles ---
      starsRef.current.forEach((star) => {
        const factor = star.layer === 1 ? 0.2 : star.layer === 2 ? 0.5 : 0.8;
        const sx = star.x + camX * factor;
        const sy = star.y + camY * factor;

        // Wrap around screen
        const wx = (sx + W) % W;
        const wy = (sy + H) % H;

        const twinkle = Math.sin(time * star.twinkleSpeed * 10 + star.twinklePhase) * 0.3 + 0.7;
        const currentOpacity = Math.max(0.1, Math.min(1, star.opacity * twinkle));

        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentOpacity;
        ctx.beginPath();
        ctx.arc(wx, wy, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Lens flare cross on near bright stars
        if (star.layer === 3 && star.size > 2) {
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(wx - star.size * 2, wy);
          ctx.lineTo(wx + star.size * 2, wy);
          ctx.moveTo(wx, wy - star.size * 2);
          ctx.lineTo(wx, wy + star.size * 2);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;

      // --- LAYER 5: Drifting Asteroids ---
      asteroidsRef.current.forEach((ast) => {
        ast.x += ast.vx;
        ast.y += ast.vy;
        ast.angle += ast.rotSpeed;

        if (ast.x < -20) ast.x = W + 20;
        if (ast.x > W + 20) ast.x = -20;
        if (ast.y < -20) ast.y = H + 20;
        if (ast.y > H + 20) ast.y = -20;

        ctx.save();
        ctx.translate(ast.x + camX * 0.4, ast.y + camY * 0.4);
        ctx.rotate(ast.angle);
        ctx.fillStyle = 'rgba(100, 116, 139, 0.4)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        ast.points.forEach((pt, idx) => {
          const px = Math.cos(pt.a) * pt.r;
          const py = Math.sin(pt.a) * pt.r;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // --- LAYER 6: Small Drifting Satellite / Station ---
      const sat = satelliteRef.current;
      sat.x += sat.vx;
      sat.y += sat.vy;
      sat.blinkPhase += 0.05;

      if (sat.x > W + 50) {
        sat.x = -50;
        sat.y = Math.random() * (H * 0.5) + 50;
      }

      ctx.save();
      const satX = sat.x + camX * 0.3;
      const satY = sat.y + camY * 0.3;
      ctx.translate(satX, satY);
      ctx.rotate(0.2);

      // Solar Panels
      ctx.fillStyle = '#00d4ff';
      ctx.fillRect(-12, -2, 8, 4);
      ctx.fillRect(4, -2, 8, 4);
      // Center Body
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-4, -4, 8, 8);

      // Beacon LED
      if (Math.sin(sat.blinkPhase) > 0) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, -5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // --- LAYER 7: Soft Cosmic Dust Particles ---
      dustRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulsePhase += 0.02;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const pOpacity = (Math.sin(p.pulsePhase) * 0.2 + 0.8) * p.opacity;

        ctx.fillStyle = `${p.color}${pOpacity})`;
        ctx.beginPath();
        ctx.arc(p.x + camX * 0.6, p.y + camY * 0.6, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- LAYER 8: Vignette & Readability Mask Overlay ---
      const vignette = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
      vignette.addColorStop(0, 'rgba(5, 5, 16, 0.2)');
      vignette.addColorStop(0.7, 'rgba(5, 5, 16, 0.65)');
      vignette.addColorStop(1, 'rgba(3, 3, 12, 0.92)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default InMissionSpaceEnvironment;
