import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { Stellar1, type PartId } from '../../shared/Stellar1';
import { Toast, BigCard } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { sfx } from '../../shared/aira';
import { getSlideMeta } from '../manifest';

/**
 * Slide 04 — What's Inside?  ·  spec: slide-04.md
 * Simulation: Click-to-assemble sidebar — install seven systems into the bus.
 */

const BEATS = [
  { id: 'bay', advance: 'auto' as const, duration: 3500 },
  { id: 'open', advance: 'auto' as const, duration: 5500 },
  { id: 'tour', advance: 'auto' as const, duration: 9000 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'assemble', advance: 'interaction' as const },
  { id: 'power-on', advance: 'auto' as const, duration: 6000 },
];

interface Part {
  id: PartId;
  label: string;
  fn: string;
  color: string;
  svg: React.ReactNode;
}

/** SVG illustrations for each part — simple but clearly recognisable. */
const SolarPanelSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    {/* Main body */}
    <rect x="22" y="18" width="16" height="12" rx="2" fill="#8fa8c8" stroke="#a0bcd0" strokeWidth="1.2" />
    {/* Left panel */}
    <rect x="2" y="16" width="18" height="16" rx="1.5" fill="#1a3a6a" stroke="#2a5ea0" strokeWidth="1" />
    {/* Solar cells grid */}
    {[0,1,2].map(r => [0,1,2].map(c => (
      <rect key={`l${r}${c}`} x={3+c*5.8} y={17.5+r*4.8} width={4.8} height={3.8} rx="0.5" fill="#0a2d5c" stroke="#1e4f8e" strokeWidth="0.5"/>
    )))}
    {/* Right panel */}
    <rect x="40" y="16" width="18" height="16" rx="1.5" fill="#1a3a6a" stroke="#2a5ea0" strokeWidth="1" />
    {[0,1,2].map(r => [0,1,2].map(c => (
      <rect key={`r${r}${c}`} x={41+c*5.8} y={17.5+r*4.8} width={4.8} height={3.8} rx="0.5" fill="#0a2d5c" stroke="#1e4f8e" strokeWidth="0.5"/>
    )))}
    {/* Boom arms */}
    <rect x="20" y="23" width="2" height="2" rx="0.5" fill="#4a6a8a"/>
    <rect x="38" y="23" width="2" height="2" rx="0.5" fill="#4a6a8a"/>
    {/* Highlight */}
    <rect x="22" y="18" width="16" height="3" rx="1" fill="#ffffff22"/>
  </svg>
);

const BatterySVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    <rect x="12" y="12" width="36" height="24" rx="3" fill="#2a4a2a" stroke="#3a7a3a" strokeWidth="1.5"/>
    {/* Cells */}
    {[0,1,2,3].map(i => (
      <rect key={i} x={14+i*8.5} y="15" width="7" height="18" rx="1.5" fill="#1a3a1a" stroke="#4a9a4a" strokeWidth="0.8"/>
    ))}
    {/* Terminals */}
    <rect x="46" y="18" width="5" height="12" rx="1.5" fill="#5aaa5a" stroke="#7acc7a" strokeWidth="1"/>
    <rect x="9" y="20" width="3" height="8" rx="1" fill="#3a8a3a"/>
    {/* + / – */}
    <text x="48" y="26" fontSize="6" fill="#ffffff" textAnchor="middle">+</text>
    {/* Glow */}
    <rect x="12" y="12" width="36" height="5" rx="2" fill="#ffffff18"/>
  </svg>
);

const ComputerSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    <rect x="8" y="10" width="44" height="28" rx="3" fill="#1a1a3a" stroke="#3a3a7a" strokeWidth="1.5"/>
    {/* PCB traces */}
    {[14,20,26,32,38].map(y => (
      <line key={y} x1="10" y1={y} x2="50" y2={y} stroke="#1e3a5f" strokeWidth="0.6"/>
    ))}
    {[12,18,24,30,36,42,48].map(x => (
      <line key={x} x1={x} y1="12" x2={x} y2="36" stroke="#1e3a5f" strokeWidth="0.6"/>
    ))}
    {/* Chips */}
    <rect x="22" y="18" width="16" height="12" rx="2" fill="#0d2b52" stroke="#2a5ea0" strokeWidth="1"/>
    <rect x="24" y="20" width="12" height="8" rx="1" fill="#061828" stroke="#1a4060" strokeWidth="0.8"/>
    {/* LED */}
    <circle cx="46" cy="14" r="2.5" fill="#00e5ff" opacity="0.9"/>
    <circle cx="46" cy="14" r="1.5" fill="#ffffff"/>
    {/* Connectors */}
    {[0,1,2,3].map(i => (
      <rect key={i} x={10} y={16+i*4} width="2.5" height="2.5" rx="0.5" fill="#4a6a8a"/>
    ))}
    <rect x="8" y="10" width="44" height="4" rx="2" fill="#ffffff10"/>
  </svg>
);

const AntennaSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    {/* Dish */}
    <ellipse cx="30" cy="28" rx="20" ry="6" fill="#e8ecf0" stroke="#b0b8c4" strokeWidth="1.2"/>
    <path d="M10 28 Q30 10 50 28" fill="#d4dae4" stroke="#b0b8c4" strokeWidth="1.2"/>
    {/* Feed horn */}
    <line x1="30" y1="22" x2="30" y2="12" stroke="#6a7a8a" strokeWidth="1.5"/>
    <circle cx="30" cy="11" r="3" fill="#8a9aaa" stroke="#6a7a8a" strokeWidth="1"/>
    {/* Support struts */}
    <line x1="18" y1="26" x2="30" y2="12" stroke="#6a7a8a" strokeWidth="0.8" strokeDasharray="2,2"/>
    <line x1="42" y1="26" x2="30" y2="12" stroke="#6a7a8a" strokeWidth="0.8" strokeDasharray="2,2"/>
    {/* Signal arcs */}
    {[1,2,3].map(i => (
      <ellipse key={i} cx="30" cy="11" rx={i*4} ry={i*2.5} fill="none" stroke="#00e5ff" strokeWidth="0.7" opacity={0.5/i}/>
    ))}
    <rect x="10" y="26" width="40" height="4" rx="1" fill="#ffffff18"/>
  </svg>
);

const PayloadSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    {/* Camera body */}
    <rect x="14" y="14" width="32" height="22" rx="3" fill="#1e1e2e" stroke="#3a3a5a" strokeWidth="1.5"/>
    {/* Lens */}
    <circle cx="30" cy="25" r="9" fill="#0d0d1e" stroke="#2a2a4a" strokeWidth="1.5"/>
    <circle cx="30" cy="25" r="6" fill="#060612" stroke="#1a2a4a" strokeWidth="1"/>
    <circle cx="30" cy="25" r="3" fill="#0a1830"/>
    {/* Lens flare */}
    <circle cx="27" cy="22" r="1.5" fill="#ffffff30"/>
    {/* Sensor strip */}
    <rect x="16" y="34" width="28" height="3" rx="1" fill="#2a2a4a"/>
    {/* Shutter / port */}
    <rect x="40" y="17" width="4" height="6" rx="1" fill="#3a3a5a"/>
    {/* Highlight */}
    <rect x="14" y="14" width="32" height="4" rx="2" fill="#ffffff14"/>
  </svg>
);

const ThrusterSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    {/* 4 nozzles in corners */}
    {([[14,12],[46,12],[14,36],[46,36]] as const).map(([cx,cy],i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="6" fill="#2a2a2a" stroke="#4a4a4a" strokeWidth="1"/>
        <ellipse cx={cx} cy={cy+4} rx="5" ry="3" fill="#1a1010" stroke="#5a3a3a" strokeWidth="0.8"/>
        {/* Exhaust glow */}
        <ellipse cx={cx} cy={cy+6} rx="3" ry="2" fill="#ff6600" opacity="0.5"/>
      </g>
    ))}
    {/* Central manifold */}
    <rect x="22" y="20" width="16" height="8" rx="2" fill="#3a3a3a" stroke="#5a5a5a" strokeWidth="1.2"/>
    <line x1="14" y1="12" x2="22" y2="22" stroke="#5a5a5a" strokeWidth="1"/>
    <line x1="46" y1="12" x2="38" y2="22" stroke="#5a5a5a" strokeWidth="1"/>
    <line x1="14" y1="36" x2="22" y2="26" stroke="#5a5a5a" strokeWidth="1"/>
    <line x1="46" y1="36" x2="38" y2="26" stroke="#5a5a5a" strokeWidth="1"/>
    <rect x="22" y="20" width="16" height="3" rx="1" fill="#ffffff10"/>
  </svg>
);

const ReactionWheelsSVG = () => (
  <svg viewBox="0 0 60 48" fill="none" className="w-full h-full">
    {/* Three orthogonal wheels */}
    <circle cx="30" cy="24" r="16" fill="none" stroke="#3a4a6a" strokeWidth="2"/>
    <circle cx="30" cy="24" r="10" fill="#1a2a4a" stroke="#2a3a5a" strokeWidth="1.5"/>
    <circle cx="30" cy="24" r="5" fill="#0d1a3a" stroke="#1a2a5a" strokeWidth="1"/>
    {/* Spokes */}
    {[0,60,120,180,240,300].map(a => {
      const r = a * Math.PI / 180;
      return <line key={a} x1={30+5*Math.cos(r)} y1={24+5*Math.sin(r)} x2={30+10*Math.cos(r)} y2={24+10*Math.sin(r)} stroke="#2a4a8a" strokeWidth="1.2"/>;
    })}
    {/* Spin highlight */}
    <path d="M 30 8 A 16 16 0 0 1 46 24" stroke="#00e5ff" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7"/>
    <circle cx="30" cy="24" r="2.5" fill="#4a8aff"/>
  </svg>
);

const PARTS: Part[] = [
  { id: 'panelL', label: 'Solar Panels', fn: 'Turn sunlight into electricity', color: '#1a3a6a', svg: <SolarPanelSVG /> },
  { id: 'battery', label: 'Battery', fn: 'Stores power for the dark side', color: '#1a3a1a', svg: <BatterySVG /> },
  { id: 'computer', label: 'On-board Computer', fn: 'Decides what to do and when', color: '#0d2b52', svg: <ComputerSVG /> },
  { id: 'dishHi', label: 'Antenna', fn: 'Sends data down, takes commands up', color: '#2a3a4a', svg: <AntennaSVG /> },
  { id: 'payload', label: 'Payload Camera', fn: 'The instrument that does the actual job', color: '#1e1e2e', svg: <PayloadSVG /> },
  { id: 'thrusterCluster', label: 'Thrusters', fn: 'Small pushes to stay in the right place', color: '#2a2a2a', svg: <ThrusterSVG /> },
  { id: 'reactionWheels', label: 'Reaction Wheels', fn: 'Point the satellite without using fuel', color: '#1a2a4a', svg: <ReactionWheelsSVG /> },
];

/** Clean-room bay: flat honest light */
function CleanRoom() {
  return (
    <>
      <ambientLight intensity={0.5} color="#dde5f0" />
      <directionalLight position={[0, 8, 4]} intensity={2.2} color="#f4f7fb" castShadow />
      <directionalLight position={[-6, 3, -6]} intensity={0.7} color="#9fc4ff" />
      <hemisphereLight color="#f4f7fb" groundColor="#c8ccd0" intensity={0.6} />
      {/* Floor + work platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#cfd6e0" roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position={[0, -2.25, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.2, 3.4, 0.3, 48]} />
        <meshStandardMaterial color="#8e97a6" roughness={0.45} metalness={0.6} />
      </mesh>
      {/* Overhead light panels */}
      {[-4, 0, 4].map((x) => (
        <mesh key={x} position={[x, 6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3, 6]} />
          <meshBasicMaterial color="#eef4ff" />
        </mesh>
      ))}
    </>
  );
}

// ─── Part card component ───────────────────────────────────────────────────────

interface PartCardProps {
  part: Part;
  installed: boolean;
  hovered: boolean;
  beatIsAssemble: boolean;
  onClick: () => void;
  onHover: (id: PartId | null) => void;
  index: number;
}

const PartCard: React.FC<PartCardProps> = ({ part, installed, hovered, beatIsAssemble, onClick, onHover, index }) => {
  return (
    <motion.button
      id={`part-card-${part.id}`}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35, ease: 'easeOut' }}
      disabled={installed || !beatIsAssemble}
      onClick={onClick}
      onMouseEnter={() => onHover(part.id)}
      onMouseLeave={() => onHover(null)}
      className="relative w-full text-left rounded-xl overflow-hidden transition-all duration-200 group"
      style={{
        background: installed
          ? 'linear-gradient(135deg, rgba(16,40,24,0.9) 0%, rgba(20,50,28,0.9) 100%)'
          : hovered
          ? `linear-gradient(135deg, rgba(20,30,60,0.95) 0%, rgba(30,45,90,0.95) 100%)`
          : 'linear-gradient(135deg, rgba(10,15,30,0.85) 0%, rgba(16,22,44,0.85) 100%)',
        border: installed
          ? '1px solid rgba(52,211,153,0.5)'
          : hovered
          ? '1px solid rgba(100,150,255,0.6)'
          : '1px solid rgba(255,255,255,0.08)',
        boxShadow: hovered && !installed
          ? `0 0 18px rgba(100,150,255,0.25), 0 4px 12px rgba(0,0,0,0.4)`
          : installed
          ? '0 0 12px rgba(52,211,153,0.2)'
          : '0 2px 8px rgba(0,0,0,0.3)',
        cursor: installed ? 'default' : beatIsAssemble ? 'pointer' : 'default',
      }}
    >
      <div className="flex items-center gap-3 p-3">
        {/* Part illustration */}
        <div
          className="flex-shrink-0 rounded-lg overflow-hidden relative"
          style={{
            width: 56,
            height: 44,
            background: `linear-gradient(135deg, ${part.color}cc 0%, ${part.color}88 100%)`,
            border: installed ? '1px solid rgba(52,211,153,0.4)' : '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="w-full h-full p-1">{part.svg}</div>
          {/* Installed overlay */}
          {installed && (
            <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
              <span className="text-emerald-400 text-xl font-bold">✓</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p
            className="font-orbitron text-[11px] font-bold leading-tight truncate"
            style={{ color: installed ? '#6ee7b7' : hovered ? '#93c5fd' : '#e2e8f0' }}
          >
            {part.label}
          </p>
          <p className="font-inter text-[10px] text-slate-400 leading-tight mt-0.5 line-clamp-2">
            {part.fn}
          </p>
        </div>

        {/* Action indicator */}
        <div className="flex-shrink-0">
          {installed ? (
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
              <span className="text-emerald-400 text-xs">✓</span>
            </div>
          ) : (
            <motion.div
              animate={hovered && beatIsAssemble ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="w-6 h-6 rounded-full border border-blue-400/40 flex items-center justify-center"
              style={{ background: hovered ? 'rgba(59,130,246,0.2)' : 'transparent' }}
            >
              <span className="text-blue-400 text-xs">+</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.button>
  );
};

// ─── Main slide ────────────────────────────────────────────────────────────────

const Slide04: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [installed, setInstalled] = useState<Set<PartId>>(new Set());
  /** Per-part explode factor override — covers ALL Stellar1 part IDs, not just
   *  the 7 installable ones. Starts at 0.75 for every part during the assemble
   *  beat; each installed part snaps to 0. When all 7 installable parts are
   *  done, the remaining cosmetic parts (panelR, radiators, etc.) also snap to 0
   *  so the full satellite assembles. */
  const [partExplodeFactors, setPartExplodeFactors] = useState<Partial<Record<PartId, number>>>({});
  const [tourIdx, setTourIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [hovered, setHovered] = useState<PartId | null>(null);

  // ALL part IDs from Stellar1's EXPLODE_OFFSETS — these are every part that
  // separates during an explode. We need all of them in partExplodeFactors so
  // they all collapse when assembly is complete.
  const ALL_PART_IDS: PartId[] = [
    'panelL', 'panelR', 'dishHi', 'dishLo', 'antennaOmni', 'payload',
    'radiatorL', 'radiatorR', 'battery', 'computer', 'reactionWheels',
    'propellantTank', 'thrusterCluster', 'starTracker', 'separationRing',
  ];

  // When entering the assemble beat, initialise ALL parts at 0.75 explode
  useEffect(() => {
    if (beats.id === 'assemble') {
      const initial: Partial<Record<PartId, number>> = {};
      ALL_PART_IDS.forEach(id => { initial[id] = 0.75; });
      setPartExplodeFactors(initial);
      setInstalled(new Set());
    }
  }, [beats.id]);

  // Component tour: highlight parts in turn
  useEffect(() => {
    if (beats.id !== 'tour') return;
    setTourIdx(0);
    const t = setInterval(() => setTourIdx((i) => Math.min(PARTS.length - 1, i + 1)), 1200);
    return () => clearInterval(t);
  }, [beats.id]);

  // Complete when all installable parts are installed — also collapse
  // the remaining cosmetic parts so the satellite fully assembles
  useEffect(() => {
    if (beats.id === 'assemble' && installed.size === PARTS.length) {
      // Snap all remaining parts (panelR, radiators, etc.) to 0
      setPartExplodeFactors(prev => {
        const next = { ...prev };
        ALL_PART_IDS.forEach(id => { next[id] = 0; });
        return next;
      });
      sfx.unlock();
      setTimeout(() => beats.completeInteraction(), 600);
    }
  }, [beats, installed]);

  const install = useCallback((p: Part) => {
    if (installed.has(p.id)) return;
    sfx.correct();
    setToast(`${p.label} installed ✓`);
    setTimeout(() => setToast(null), 2200);

    // Snap this part into place
    setPartExplodeFactors(prev => ({ ...prev, [p.id]: 0 }));
    setInstalled(s => new Set(s).add(p.id));
  }, [installed]);

  const explode =
    beats.id === 'open' ? beats.progress
    : beats.id === 'tour' || beats.id === 'question' ? 1
    : beats.id === 'assemble' ? 0.75
    : 0;

  const aira =
    beats.id === 'open'
      ? 'Same machine. Now you can see inside it.'
      : beats.id === 'tour'
        ? PARTS[tourIdx]?.fn
        : beats.id === 'question'
          ? 'Nothing here is decoration — but some parts do the mission and some just keep it alive.'
          : beats.id === 'assemble'
            ? 'Click each part to install it. Nothing flies with a missing subsystem.'
            : beats.id === 'power-on'
              ? "That's a complete spacecraft. Now — which half of it is the job?"
              : undefined;

  const isAssemble = beats.id === 'assemble';
  const progress = installed.size / PARTS.length;

  // During tour: pop out the currently showcased part by giving it a much
  // larger explode factor (2.5) so it visually separates from the cluster,
  // while all other parts stay at their normal 1.0 explode position.
  const tourPartExplode = (() => {
    if (beats.id !== 'tour') return undefined;
    const highlighted = PARTS[tourIdx]?.id;
    if (!highlighted) return undefined;
    const map: Partial<Record<PartId, number>> = {};
    ALL_PART_IDS.forEach(id => {
      map[id] = id === highlighted ? 2.5 : 0.7;
    });
    return map;
  })();

  const activePartExplode = isAssemble
    ? partExplodeFactors
    : tourPartExplode ?? undefined;

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={beats.id === 'power-on' ? 'celebrate' : 'explain'}
      camera={{ position: [0, 1.5, 9], fov: 45 }}
      bloomIntensity={0.35}
      scene={
        <>
          <CleanRoom />
          <Stellar1
            explode={explode}
            partExplode={activePartExplode}
            deploy={beats.id === 'power-on' ? Math.min(1, beats.progress * 2) : 1}
            highlight={
              beats.id === 'tour'
                ? (PARTS[tourIdx]?.id ?? null)
                : null
            }
            scanning={beats.id === 'power-on'}
            spin={beats.id === 'question' || isAssemble ? 0.12 : 0.04}
            scale={1.15}
          />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHICH PART COULD WE REMOVE?"
            subtitle="And still have a working satellite?"
            position="top"
            size="md"
          />

          {beats.id === 'tour' && PARTS[tourIdx] && (
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
              <div className="glass-strong rounded-2xl px-8 py-5 border-2 border-cyan-500/40 text-center">
                <p className="font-orbitron text-2xl font-bold text-white">
                  {PARTS[tourIdx].label}
                </p>
                <p className="font-inter text-slate-200 text-base mt-1">{PARTS[tourIdx].fn}</p>
              </div>
            </div>
          )}

          {/* ── Left parts sidebar ── */}
          <AnimatePresence>
            {isAssemble && (
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute left-3 z-40 flex flex-col gap-1.5 pointer-events-auto"
                style={{
                  width: 210,
                  top: 56,
                  bottom: 80,
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                }}
              >
                {/* Sidebar header + progress bar */}
                <div
                  className="rounded-xl px-3 py-2.5 mb-1"
                  style={{
                    background: 'linear-gradient(135deg, rgba(10,8,30,0.95) 0%, rgba(16,12,44,0.95) 100%)',
                    border: '1px solid rgba(100,120,255,0.2)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-orbitron text-[10px] text-blue-300 tracking-widest uppercase font-bold">
                      Assembly Bay
                    </span>
                    <span className="font-orbitron text-[10px] text-slate-400">
                      {installed.size}/{PARTS.length}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
                        boxShadow: '0 0 8px rgba(59,130,246,0.5)',
                      }}
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="font-inter text-[10px] text-slate-500 mt-1.5 leading-tight">
                    Click a part to install it into the satellite
                  </p>
                </div>

                {/* Part cards */}
                {PARTS.map((p, i) => (
                  <PartCard
                    key={p.id}
                    part={p}
                    installed={installed.has(p.id)}
                    hovered={hovered === p.id}
                    beatIsAssemble={isAssemble}
                    onClick={() => install(p)}
                    onHover={setHovered}
                    index={i}
                  />
                ))}

                {/* Completion message */}
                <AnimatePresence>
                  {installed.size === PARTS.length && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-xl p-3 text-center mt-1"
                      style={{
                        background: 'linear-gradient(135deg, rgba(6,78,59,0.95) 0%, rgba(16,50,36,0.95) 100%)',
                        border: '1px solid rgba(52,211,153,0.5)',
                        boxShadow: '0 0 20px rgba(52,211,153,0.2)',
                      }}
                    >
                      <p className="font-orbitron text-emerald-400 text-[11px] font-bold tracking-wide">
                        🛰️ ALL SYSTEMS INSTALLED
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <Toast text={toast} tone="good" />

          <BigCard
            visible={beats.id === 'power-on'}
            eyebrow="Power-Up Sequence"
            title="ALL SYSTEMS NOMINAL"
            body="Computer booted · Arrays deployed · Antenna locked to Earth"
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide04;
