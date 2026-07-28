import React, { useEffect, useRef } from 'react';

interface Star {
  x: number; y: number;
  size: number; opacity: number;
  twinkleSpeed: number; twinklePhase: number;
  layer: number; // 1=far, 2=mid, 3=near (parallax layers)
}

interface Particle {
  x: number; y: number;
  size: number; opacity: number;
  color: string;
  vx: number; vy: number;
  life: number; maxLife: number;
}

interface Planet {
  x: number; y: number;
  radius: number;
  color: string; glowColor: string;
  orbitCX: number; orbitCY: number;
  orbitRX: number; orbitRY: number;
  orbitSpeed: number;
  angle: number;
  layer: number;
}

interface Meteor {
  x: number; y: number;
  vx: number; vy: number;
  length: number; opacity: number;
  active: boolean;
}

interface Asteroid {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  rotation: number; rotSpeed: number;
  opacity: number;
}

interface Props {
  theme?: 'default' | 'sun' | 'space-vacuum' | 'earth-orbit' | 'moon-surface'
    | 'uranus' | 'galaxy' | 'asteroid-field' | 'mars-landscape' | 'saturn'
    | 'deep-space' | 'red-giant' | 'sun-color';
}

const THEME_CONFIGS: Record<string, { bg: string[]; accent: string; accent2: string }> = {
  'default':        { bg: ['#050510', '#0d0d2b', '#1a0a3d'], accent: '#00d4ff', accent2: '#8b5cf6' },
  'sun':            { bg: ['#150800', '#2d1200', '#1a0a00'], accent: '#ff6b35', accent2: '#ffcc00' },
  'space-vacuum':   { bg: ['#020208', '#080810', '#0a0a18'], accent: '#4a90d9', accent2: '#00d4ff' },
  'earth-orbit':    { bg: ['#030d1a', '#04152b', '#06203d'], accent: '#00d4ff', accent2: '#22c55e' },
  'moon-surface':   { bg: ['#0d0d12', '#12121a', '#1a1a24'], accent: '#b0b0c0', accent2: '#8b8ba0' },
  'uranus':         { bg: ['#041020', '#061828', '#082030'], accent: '#7de8e8', accent2: '#00d4ff' },
  'galaxy':         { bg: ['#080412', '#120818', '#1a0824'], accent: '#f472b6', accent2: '#8b5cf6' },
  'asteroid-field': { bg: ['#0a0a08', '#141410', '#1c1c14'], accent: '#f59e0b', accent2: '#ef4444' },
  'mars-landscape': { bg: ['#1a0808', '#2d1010', '#1a0c0c'], accent: '#c0392b', accent2: '#ef4444' },
  'saturn':         { bg: ['#0a0820', '#120c30', '#1a1040'], accent: '#fbbf24', accent2: '#f59e0b' },
  'deep-space':     { bg: ['#020208', '#040410', '#060615'], accent: '#8b5cf6', accent2: '#00d4ff' },
  'red-giant':      { bg: ['#1a0500', '#2d0a00', '#1a0800'], accent: '#ef4444', accent2: '#ff6b35' },
  'sun-color':      { bg: ['#080818', '#0d0d28', '#100820'], accent: '#fbbf24', accent2: '#00d4ff' },
};

const StarFieldCanvas: React.FC<Props> = ({ theme = 'default' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const planetsRef = useRef<Planet[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const asteroidsRef = useRef<Asteroid[]>([]);
  const timeRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const cfg = THEME_CONFIGS[theme] || THEME_CONFIGS['default'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initScene();
    };

    const initScene = () => {
      const W = canvas.width, H = canvas.height;
      const count = Math.floor((W * H) / 4500);

      starsRef.current = Array.from({ length: count }, () => {
        const layer = Math.ceil(Math.random() * 3);
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          size: layer === 3 ? Math.random() * 2.5 + 1 : Math.random() * 1.5 + 0.3,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinklePhase: Math.random() * Math.PI * 2,
          layer,
        };
      });

      particlesRef.current = Array.from({ length: 35 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.25 + 0.05,
        color: [cfg.accent, cfg.accent2][Math.floor(Math.random() * 2)],
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: Math.random() * 350 + 200,
      }));

      planetsRef.current = [
        {
          x: W * 0.85, y: H * 0.2,
          radius: 35 + Math.random() * 20,
          color: cfg.accent, glowColor: cfg.accent,
          orbitCX: W * 0.5, orbitCY: H * 0.5,
          orbitRX: Math.min(W, H) * 0.38,
          orbitRY: Math.min(W, H) * 0.12,
          orbitSpeed: 0.00018,
          angle: Math.random() * Math.PI * 2,
          layer: 1,
        },
        {
          x: W * 0.12, y: H * 0.75,
          radius: 14 + Math.random() * 8,
          color: cfg.accent2, glowColor: cfg.accent2,
          orbitCX: W * 0.5, orbitCY: H * 0.5,
          orbitRX: Math.min(W, H) * 0.26,
          orbitRY: Math.min(W, H) * 0.09,
          orbitSpeed: 0.00025,
          angle: Math.PI + Math.random() * Math.PI,
          layer: 2,
        },
      ];

      meteorsRef.current = Array.from({ length: 6 }, () => ({
        x: Math.random() * W, y: Math.random() * H * 0.3,
        vx: -3.5 - Math.random() * 3, vy: 2 + Math.random() * 2.5,
        length: 60 + Math.random() * 100,
        opacity: 0, active: false,
      }));

      // Slow-drifting asteroids
      asteroidsRef.current = Array.from({ length: 8 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.1,
        size: 2 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        opacity: 0.1 + Math.random() * 0.2,
      }));
    };

    const drawBackground = (t: number) => {
      const W = canvas.width, H = canvas.height;
      const grad = ctx.createLinearGradient(0, 0, W * 0.6, H);
      grad.addColorStop(0, cfg.bg[0]);
      grad.addColorStop(0.5, cfg.bg[1]);
      grad.addColorStop(1, cfg.bg[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Nebula blob 1
      const nX = W * 0.6 + Math.sin(t * 0.0004) * 60;
      const nY = H * 0.3 + Math.cos(t * 0.0006) * 35;
      const ng1 = ctx.createRadialGradient(nX, nY, 0, nX, nY, 280);
      ng1.addColorStop(0, `${cfg.accent}25`);
      ng1.addColorStop(1, 'transparent');
      ctx.fillStyle = ng1;
      ctx.fillRect(0, 0, W, H);

      // Nebula blob 2
      const n2X = W * 0.2 + Math.cos(t * 0.0005) * 40;
      const n2Y = H * 0.7 + Math.sin(t * 0.0007) * 25;
      const ng2 = ctx.createRadialGradient(n2X, n2Y, 0, n2X, n2Y, 200);
      ng2.addColorStop(0, `${cfg.accent2}18`);
      ng2.addColorStop(1, 'transparent');
      ctx.fillStyle = ng2;
      ctx.fillRect(0, 0, W, H);
    };

    const drawStars = (t: number, mx: number, my: number) => {
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2;
      const dx = (mx - cx) / cx; // -1 to 1
      const dy = (my - cy) / cy;

      starsRef.current.forEach((star) => {
        // Parallax offset by layer
        const parallaxStrength = star.layer * 4;
        const px = star.x - dx * parallaxStrength;
        const py = star.y - dy * parallaxStrength;

        const tw = Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const op = star.opacity * (0.5 + 0.5 * tw);

        ctx.beginPath();
        ctx.arc(px, py, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${op})`;
        ctx.fill();

        // Cross sparkle for big stars
        if (star.size > 1.8 && star.layer === 3) {
          ctx.strokeStyle = `rgba(255,255,255,${op * 0.4})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(px - star.size * 3, py);
          ctx.lineTo(px + star.size * 3, py);
          ctx.moveTo(px, py - star.size * 3);
          ctx.lineTo(px, py + star.size * 3);
          ctx.stroke();
        }
      });
    };

    const drawPlanets = (_t: number, mx: number, my: number) => {
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2;
      const dx = (mx - cx) / cx;
      const dy = (my - cy) / cy;

      planetsRef.current.forEach((planet) => {
        planet.angle += planet.orbitSpeed;
        planet.x = planet.orbitCX + Math.cos(planet.angle) * planet.orbitRX;
        planet.y = planet.orbitCY + Math.sin(planet.angle) * planet.orbitRY;

        // Parallax
        const parallax = planet.layer * 8;
        const px = planet.x - dx * parallax;
        const py = planet.y - dy * parallax;

        // Glow
        const glow = ctx.createRadialGradient(px, py, 0, px, py, planet.radius * 3);
        glow.addColorStop(0, `${planet.glowColor}28`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, planet.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        // Planet body
        const body = ctx.createRadialGradient(
          px - planet.radius * 0.3, py - planet.radius * 0.3, 0,
          px, py, planet.radius
        );
        body.addColorStop(0, `${planet.color}cc`);
        body.addColorStop(0.7, `${planet.color}66`);
        body.addColorStop(1, `${planet.color}22`);
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.arc(px, py, planet.radius, 0, Math.PI * 2);
        ctx.fill();

        // Orbit ring (faint)
        ctx.beginPath();
        ctx.ellipse(planet.orbitCX - dx * 6, planet.orbitCY - dy * 6,
          planet.orbitRX, planet.orbitRY, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `${planet.color}18`;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      });
    };

    const drawParticles = () => {
      const W = canvas.width, H = canvas.height;
      particlesRef.current.forEach((p, i) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

        const alpha = p.opacity * Math.sin((p.life / p.maxLife) * Math.PI);
        const hex = Math.floor(alpha * 255).toString(16).padStart(2, '0');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${hex}`;
        ctx.fill();

        if (p.life >= p.maxLife) {
          particlesRef.current[i] = {
            x: Math.random() * W, y: Math.random() * H,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.25 + 0.05,
            color: [cfg.accent, cfg.accent2][Math.floor(Math.random() * 2)],
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            life: 0, maxLife: Math.random() * 350 + 200,
          };
        }
      });
    };

    const drawMeteors = () => {
      const W = canvas.width, H = canvas.height;
      meteorsRef.current.forEach((m, i) => {
        if (!m.active) {
          if (Math.random() < 0.0015) {
            meteorsRef.current[i] = {
              ...m, active: true,
              x: W * 0.2 + Math.random() * W * 0.8,
              y: -20, opacity: 0,
            };
          }
          return;
        }
        m.opacity = Math.min(1, m.opacity + 0.06);
        const speed = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
        const eX = m.x + m.vx * (m.length / speed);
        const eY = m.y + m.vy * (m.length / speed);
        const grad = ctx.createLinearGradient(eX, eY, m.x, m.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, `rgba(255,255,255,${m.opacity * 0.85})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(eX, eY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
        m.x += m.vx; m.y += m.vy;
        if (m.x < -120 || m.y > H + 60) {
          meteorsRef.current[i].active = false;
          meteorsRef.current[i].opacity = 0;
        }
      });
    };

    const drawAsteroids = () => {
      const W = canvas.width, H = canvas.height;
      asteroidsRef.current.forEach((a) => {
        a.x += a.vx; a.y += a.vy;
        a.rotation += a.rotSpeed;
        if (a.x < -20) a.x = W + 20;
        if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20;
        if (a.y > H + 20) a.y = -20;

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rotation);
        ctx.fillStyle = `rgba(160,140,120,${a.opacity})`;
        // Irregular polygon
        ctx.beginPath();
        const sides = 5 + Math.floor(a.size);
        for (let i = 0; i < sides; i++) {
          const angle = (i / sides) * Math.PI * 2;
          const r = a.size * (0.7 + Math.sin(i * 2.3) * 0.3);
          i === 0 ? ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r)
                  : ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    };

    const animate = (ts: number) => {
      timeRef.current = ts;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x || canvas.width / 2;
      const my = mouseRef.current.y || canvas.height / 2;
      drawBackground(ts);
      drawAsteroids();
      drawStars(ts, mx, my);
      drawPlanets(ts, mx, my);
      drawParticles();
      drawMeteors();
      animRef.current = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animRef.current);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
};

export default StarFieldCanvas;
