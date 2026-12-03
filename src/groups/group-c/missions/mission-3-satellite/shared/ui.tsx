import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Html } from '@react-three/drei';
import { THEME } from './theme';
import type { BeatSequenceApi } from './useBeatSequence';

/**
 * Shared 2D overlay furniture for Mission 3 slides.
 * Theme follows Mission 1: Orbitron display type, Inter body, cyan → purple.
 */

// ─── Beat pip strip ────────────────────────────────────────────────────────────

export const BeatPips: React.FC<{ beats: BeatSequenceApi }> = ({ beats }) => (
  <div className="flex items-center gap-1.5">
    {Array.from({ length: beats.total }).map((_, i) => (
      <div
        key={i}
        className="transition-all duration-500"
        style={{
          width: i === beats.index ? '20px' : '6px',
          height: '4px',
          borderRadius: '2px',
          background:
            i === beats.index
              ? THEME.cyan
              : i < beats.index
                ? 'rgba(0,212,255,0.35)'
                : 'rgba(255,255,255,0.12)',
        }}
      />
    ))}
  </div>
);

// ─── Slide chrome ──────────────────────────────────────────────────────────────

export interface SlideChromeProps {
  slideIndex: number;
  totalSlides: number;
  title: string;
  beats: BeatSequenceApi;
  onNext: () => void;
  onPrev: () => void;
  /** Hide all chrome — used for cinematic opening beats. */
  hidden?: boolean;
  /** Label for the advance button when the beat is waiting. */
  advanceLabel?: string;
}

export const SlideChrome: React.FC<SlideChromeProps> = ({
  slideIndex,
  totalSlides,
  title,
  beats,
  onNext,
  onPrev,
  hidden = false,
  advanceLabel,
}) => {
  const atEnd = beats.index >= beats.total - 1;
  const blocked = beats.beat?.advance === 'interaction' && !beats.interactionComplete;

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none z-50"
        >
          {/* Top-left mission chip */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 md:left-[160px] md:translate-x-0">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{
                background: 'rgba(2,8,20,0.65)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(0, 212, 255, 0.15)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-orbitron text-cyan-400 text-[10px] tracking-[0.3em] uppercase font-bold">
                Stellar X · Mission 03
              </span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between px-8 pointer-events-auto">
            <button
              onClick={beats.index > 0 ? beats.prev : onPrev}
              className="px-5 py-2.5 rounded-xl font-orbitron text-[11px] font-bold bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-cyan-500/40 transition-all cursor-pointer backdrop-blur-md"
            >
              ← Back
            </button>

            <div className="flex flex-col items-center gap-2">
              <BeatPips beats={beats} />
              <span className="font-orbitron text-[9px] text-white/25 tracking-[0.25em] uppercase">
                {String(slideIndex).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')} · {title}
              </span>
            </div>

            <button
              onClick={atEnd ? onNext : beats.next}
              disabled={blocked}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all backdrop-blur-md ${
                blocked
                  ? 'bg-white/5 border border-white/10 text-white/25 cursor-not-allowed'
                  : 'text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(0,212,255,0.3)] cursor-pointer'
              }`}
            >
              {blocked
                ? 'Explore to continue'
                : atEnd
                  ? slideIndex === totalSlides
                    ? 'Complete Mission →'
                    : 'Next Slide →'
                  : (advanceLabel ?? 'Continue →')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── Narrative / question cards ────────────────────────────────────────────────

export const TitleCard: React.FC<{
  visible: boolean;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  position?: 'center' | 'top' | 'lower';
  size?: 'sm' | 'md' | 'lg';
}> = ({ visible, eyebrow, title, subtitle, position = 'top', size = 'lg' }) => {
  const posClass =
    position === 'top'
      ? 'top-[16%]'
      : position === 'lower'
        ? 'bottom-[22%]'
        : 'top-[18%]';

  const titleClass =
    size === 'lg'
      ? 'text-4xl md:text-6xl'
      : size === 'md'
        ? 'text-3xl md:text-4xl'
        : 'text-xl md:text-2xl';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className={`absolute left-1/2 -translate-x-1/2 ${posClass} z-40 text-center pointer-events-none max-w-3xl px-8`}
        >
          {eyebrow && (
            <p className="font-orbitron text-cyan-400/70 text-[10px] md:text-xs tracking-[0.6em] uppercase mb-4 font-bold">
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-orbitron ${titleClass} font-bold text-white leading-tight`}
            style={{ textShadow: '0 0 80px rgba(0, 212, 255, 0.35)' }}
          >
            {title}
          </h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-inter text-slate-300 text-sm md:text-lg mt-4 font-light italic"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/** Small identification marker that draws a leader line, then the label. */
export const IdMarker: React.FC<{
  visible: boolean;
  label: string;
  sublabel?: string;
}> = ({ visible, label, sublabel }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 pointer-events-none"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-px w-12 origin-left"
          style={{ background: THEME.cyan }}
        />
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="font-orbitron text-white text-base md:text-xl font-bold tracking-wider whitespace-nowrap"
          >
            {label}
          </motion.p>
          {sublabel && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-orbitron text-cyan-400 text-[9px] md:text-[10px] tracking-[0.3em] uppercase whitespace-nowrap"
            >
              {sublabel}
            </motion.p>
          )}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

/** Mission-control message line, used for the story hooks. */
export const MissionControlLine: React.FC<{ visible: boolean; text: string }> = ({
  visible,
  text,
}) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.8 }}
        className="glass-strong rounded-2xl px-5 py-3.5 border border-cyan-500/20 max-w-md pointer-events-none"
      >
        <p className="font-orbitron text-[9px] text-cyan-400/70 tracking-[0.3em] uppercase mb-1.5 font-bold">
          Mission Control
        </p>
        <p className="font-inter text-slate-100 text-sm md:text-base leading-relaxed font-light">
          {text}
        </p>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── 3D-anchored hotspot + info bubble ─────────────────────────────────────────

export const Hotspot: React.FC<{
  position: [number, number, number];
  label: string;
  opened: boolean;
  onClick: () => void;
  color?: string;
  radius?: number;
}> = ({ position, label, opened, onClick, color = THEME.cyan }) => (
  <Html position={position} center distanceFactor={12} zIndexRange={[20, 0]}>
    <button
      onClick={onClick}
      className="relative flex items-center justify-center cursor-pointer group"
      style={{ width: 44, height: 44 }}
    >
      {/* Pulsing ring */}
      <span
        className="absolute inset-0 rounded-full border-2"
        style={{
          borderColor: opened ? THEME.emerald : color,
          opacity: opened ? 0.9 : 0.7,
        }}
      />
      {!opened && (
        <motion.span
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: color }}
          animate={{ scale: [1, 1.9], opacity: [0.65, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      <span
        className="w-2 h-2 rounded-full"
        style={{ background: opened ? THEME.emerald : color }}
      />
      <span
        className="absolute left-1/2 -translate-x-1/2 top-full mt-2 font-orbitron text-xs font-bold tracking-[0.2em] uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        style={{ color: opened ? THEME.emerald : color }}
      >
        {label}
      </span>
    </button>
  </Html>
);

export const InfoBubble: React.FC<{
  position: [number, number, number];
  visible: boolean;
  title: string;
  kind: string;
  body: string;
  color?: string;
}> = ({ position, visible, title, kind, body, color = THEME.cyan }) => (
  <Html position={position} center distanceFactor={7.5} zIndexRange={[30, 0]}>
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="rounded-2xl px-6 py-5 w-[22rem] pointer-events-none"
          style={{
            background: 'rgba(2,8,20,0.94)',
            backdropFilter: 'blur(20px)',
            border: `2px solid ${color}66`,
            boxShadow: `0 0 40px ${color}44`,
          }}
        >
          <p
            className="font-orbitron text-xs tracking-[0.25em] uppercase font-bold mb-1.5"
            style={{ color }}
          >
            {kind}
          </p>
          <p className="font-orbitron text-white text-xl font-bold mb-2">{title}</p>
          <p className="font-inter text-slate-200 text-base leading-relaxed font-normal">{body}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </Html>
);

// ─── Interaction prompt ────────────────────────────────────────────────────────

export const InteractionPrompt: React.FC<{
  visible: boolean;
  text: string;
  progress?: string;
}> = ({ visible, text, progress }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        className="absolute top-24 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      >
        <div className="glass-strong rounded-full px-5 py-2.5 border border-cyan-500/25 flex items-center gap-3">
          <span className="font-inter text-slate-100 text-sm font-light">{text}</span>
          {progress && (
            <span className="font-orbitron text-cyan-400 text-xs font-bold">{progress}</span>
          )}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
