import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Html } from '@react-three/drei';
import { THEME } from './theme';
import { sfx } from './aira';

/**
 * Simulation UI kit shared by every Mission 3 slide.
 *
 * Sizing note: panels and popups are deliberately LARGE. These are used in a
 * classroom, projected, read from the back of the room — small glass chips look
 * elegant on a laptop and are useless on a projector.
 */

// ─── Big readable panel ────────────────────────────────────────────────────────

export const SimPanel: React.FC<{
  title: string;
  subtitle?: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
  width?: string;
}> = ({ title, subtitle, side = 'right', children, width = 'w-[26rem]' }) => (
  <motion.div
    initial={{ opacity: 0, x: side === 'right' ? 40 : -40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
    className={`absolute top-20 ${side === 'right' ? 'right-8' : 'left-8'} z-30 ${width} max-h-[calc(100vh-230px)] overflow-y-auto custom-scrollbar pointer-events-auto`}
  >
    <div className="glass-strong rounded-3xl p-6 border border-cyan-500/30 shadow-[0_0_50px_rgba(0,212,255,0.18)]">
      <p className="font-orbitron text-[11px] text-cyan-400 tracking-[0.3em] uppercase font-bold mb-1">
        {title}
      </p>
      {subtitle && (
        <p className="font-inter text-slate-300 text-sm mb-4 leading-relaxed">{subtitle}</p>
      )}
      <div className="space-y-3">{children}</div>
    </div>
  </motion.div>
);

// ─── Toggle row (slide 2 switchboard, slide 7 tests) ───────────────────────────

export const ToggleRow: React.FC<{
  icon: string;
  label: string;
  sublabel?: string;
  on: boolean;
  color?: string;
  onToggle: () => void;
  disabled?: boolean;
}> = ({ icon, label, sublabel, on, color = THEME.cyan, onToggle, disabled }) => (
  <button
    disabled={disabled}
    onClick={() => {
      sfx.select();
      onToggle();
    }}
    className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${
      disabled
        ? 'opacity-40 cursor-not-allowed border-slate-800 bg-slate-900/50'
        : on
          ? 'cursor-pointer'
          : 'cursor-pointer border-slate-700 bg-slate-900/60'
    }`}
    style={on && !disabled ? { borderColor: `${color}66`, background: `${color}14` } : undefined}
  >
    <span className="text-3xl">{icon}</span>
    <span className="flex-1 min-w-0">
      <span className="block font-orbitron text-base font-bold text-white">{label}</span>
      {sublabel && (
        <span className="block font-inter text-xs text-slate-400 mt-0.5">{sublabel}</span>
      )}
    </span>
    <span
      className="w-14 h-8 rounded-full relative transition-all shrink-0"
      style={{ background: on ? color : 'rgba(255,255,255,0.12)' }}
    >
      <span
        className="absolute top-1 w-6 h-6 rounded-full bg-white transition-all"
        style={{ left: on ? '1.75rem' : '0.25rem' }}
      />
    </span>
  </button>
);

// ─── Choice buttons (slide 3, 5, 11, 13) ───────────────────────────────────────

export const ChoiceButton: React.FC<{
  icon?: string;
  label: string;
  sublabel?: string;
  selected?: boolean;
  disabled?: boolean;
  disabledReason?: string;
  color?: string;
  onClick: () => void;
}> = ({ icon, label, sublabel, selected, disabled, disabledReason, color = THEME.cyan, onClick }) => (
  <button
    disabled={disabled}
    onClick={() => {
      if (disabled) {
        sfx.wrong();
        return;
      }
      sfx.select();
      onClick();
    }}
    className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
      disabled
        ? 'opacity-45 cursor-not-allowed border-red-900/50 bg-red-950/20'
        : selected
          ? 'cursor-pointer'
          : 'cursor-pointer border-slate-700 bg-slate-900/60 hover:border-cyan-500/40'
    }`}
    style={selected && !disabled ? { borderColor: color, background: `${color}1f` } : undefined}
  >
    {icon && <span className="text-2xl shrink-0">{icon}</span>}
    <span className="flex-1 min-w-0">
      <span className="block font-orbitron text-sm font-bold text-white">{label}</span>
      {sublabel && !disabled && (
        <span className="block font-inter text-xs text-slate-400 mt-0.5">{sublabel}</span>
      )}
      {disabled && disabledReason && (
        <span className="block font-inter text-xs text-red-400 mt-0.5 italic">{disabledReason}</span>
      )}
    </span>
    {selected && !disabled && <span className="text-emerald-400 text-lg shrink-0">✓</span>}
  </button>
);

// ─── Gauge / readout ───────────────────────────────────────────────────────────

export const Gauge: React.FC<{
  label: string;
  value: string | number;
  unit?: string;
  percent?: number;
  color?: string;
  warn?: boolean;
}> = ({ label, value, unit, percent, color = THEME.cyan, warn }) => (
  <div className="glass rounded-2xl px-4 py-3 border border-slate-700/60">
    <p className="font-orbitron text-[10px] text-slate-400 tracking-[0.2em] uppercase font-bold">
      {label}
    </p>
    <p
      className="font-orbitron text-2xl font-bold mt-0.5"
      style={{ color: warn ? THEME.danger : color }}
    >
      {value}
      {unit && <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>}
    </p>
    {percent !== undefined && (
      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden mt-2">
        <motion.div
          className="h-full rounded-full"
          style={{ background: warn ? THEME.danger : color }}
          animate={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>
    )}
  </div>
);

/** Horizontal gauge strip along the bottom of the frame. */
export const GaugeStrip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-3 pointer-events-none">
    {children}
  </div>
);

// ─── Big slider ────────────────────────────────────────────────────────────────

export const SimSlider: React.FC<{
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  format?: (v: number) => string;
  color?: string;
  onChange: (v: number) => void;
}> = ({ label, min, max, step = 1, value, format, color = THEME.cyan, onChange }) => (
  <div className="glass rounded-2xl px-4 py-3 border border-slate-700/60">
    <div className="flex items-center justify-between mb-2">
      <span className="font-orbitron text-[10px] text-slate-400 tracking-[0.2em] uppercase font-bold">
        {label}
      </span>
      <span className="font-orbitron text-base font-bold" style={{ color }}>
        {format ? format(value) : value}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 rounded-full appearance-none cursor-pointer"
      style={{
        background: `linear-gradient(90deg, ${color} ${((value - min) / (max - min)) * 100}%, rgba(255,255,255,0.12) ${((value - min) / (max - min)) * 100}%)`,
      }}
    />
  </div>
);

// ─── Big centred result / concept card ─────────────────────────────────────────

export const BigCard: React.FC<{
  visible: boolean;
  eyebrow?: string;
  title: string;
  body?: string;
  tone?: 'info' | 'good' | 'bad';
  children?: React.ReactNode;
}> = ({ visible, eyebrow, title, body, tone = 'info', children }) => {
  const border =
    tone === 'good' ? THEME.emerald : tone === 'bad' ? THEME.danger : THEME.cyan;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none px-8"
        >
          <div
            className="glass-strong rounded-3xl px-10 py-8 max-w-2xl text-center border-2"
            style={{ borderColor: `${border}66`, boxShadow: `0 0 60px ${border}33` }}
          >
            {eyebrow && (
              <p
                className="font-orbitron text-xs tracking-[0.45em] uppercase font-bold mb-3"
                style={{ color: border }}
              >
                {eyebrow}
              </p>
            )}
            <h2 className="font-orbitron text-2xl md:text-4xl font-bold text-white leading-tight">
              {title}
            </h2>
            {body && (
              <p className="font-inter text-slate-200 text-base md:text-lg mt-4 leading-relaxed font-light">
                {body}
              </p>
            )}
            {children && <div className="mt-6">{children}</div>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── Toast (event feedback) ────────────────────────────────────────────────────

export const Toast: React.FC<{ text: string | null; tone?: 'info' | 'good' | 'bad' }> = ({
  text,
  tone = 'info',
}) => {
  const color = tone === 'good' ? THEME.emerald : tone === 'bad' ? THEME.danger : THEME.cyan;
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
        >
          <div
            className="glass-strong rounded-2xl px-6 py-3.5 border-2"
            style={{ borderColor: `${color}77` }}
          >
            <p className="font-orbitron text-base font-bold" style={{ color }}>
              {text}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── 3D-anchored label + info bubble (bigger than before) ──────────────────────

export const Hotspot3D: React.FC<{
  position: [number, number, number];
  label: string;
  opened?: boolean;
  color?: string;
  onClick: () => void;
}> = ({ position, label, opened, color = THEME.cyan, onClick }) => (
  <Html position={position} center distanceFactor={14} zIndexRange={[20, 0]}>
    <button
      onClick={() => {
        sfx.select();
        onClick();
      }}
      onPointerEnter={() => sfx.hover()}
      className="relative flex flex-col items-center cursor-pointer group"
      style={{ width: 120 }}
    >
      <span className="relative flex items-center justify-center" style={{ width: 52, height: 52 }}>
        <span
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: opened ? THEME.emerald : color, opacity: 0.85 }}
        />
        {!opened && (
          <motion.span
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: color }}
            animate={{ scale: [1, 2], opacity: [0.7, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: opened ? THEME.emerald : color }}
        />
      </span>
      <span
        className="mt-2 font-orbitron text-[13px] font-bold tracking-[0.15em] uppercase whitespace-nowrap px-2 py-1 rounded-lg"
        style={{
          color: opened ? THEME.emerald : color,
          background: 'rgba(2,8,20,0.75)',
        }}
      >
        {label}
      </span>
    </button>
  </Html>
);

export const InfoBubble3D: React.FC<{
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
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="rounded-2xl px-6 py-5 pointer-events-none"
          style={{
            width: 360,
            background: 'rgba(2,8,20,0.94)',
            backdropFilter: 'blur(20px)',
            border: `2px solid ${color}77`,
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
