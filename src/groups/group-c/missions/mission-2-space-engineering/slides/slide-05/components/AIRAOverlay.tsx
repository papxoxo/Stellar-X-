import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIRAOverlayProps {
  dialogue: string;
  visible: boolean;
  onDialogueComplete?: () => void;
}

// ─── Typewriter effect hook ────────────────────────────────────────────────────
function useTypewriter(text: string, speed = 26, active = true) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    if (!active || !text) return;
    idx.current = 0;
    setDisplayed('');
    setDone(false);

    const interval = setInterval(() => {
      if (idx.current < text.length) {
        setDisplayed(text.slice(0, idx.current + 1));
        idx.current++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, active]);

  return { displayed, done };
}

// ─── Voice Visualiser Bars ─────────────────────────────────────────────────────
const VoiceBars: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="flex items-end gap-[3px] h-4">
    {Array.from({ length: 8 }).map((_, i) => (
      <motion.div
        key={i}
        className="w-[2px] bg-cyan-400 rounded-full"
        animate={
          active
            ? {
                height: [
                  `${4 + Math.random() * 10}px`,
                  `${8 + Math.random() * 8}px`,
                  `${3 + Math.random() * 12}px`,
                ],
              }
            : { height: '3px' }
        }
        transition={
          active
            ? {
                duration: 0.35 + i * 0.05,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: i * 0.03,
              }
            : {}
        }
        style={{ opacity: active ? 0.85 : 0.3 }}
      />
    ))}
  </div>
);

// ─── Full AIRA SVG Companion Avatar (Identical to Stellar Voyage) ──────────────
const AIRAAvatarSVG: React.FC<{ speaking: boolean }> = ({ speaking }) => (
  <motion.div
    className="relative flex flex-col items-center flex-shrink-0"
    animate={speaking ? { y: [0, -4, 0] } : { y: 0 }}
    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
  >
    <svg
      width="56"
      height="56"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 0 12px rgba(0, 212, 255, 0.6))' }}
    >
      <defs>
        <radialGradient id="airaHeadGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e1f1fc" />
          <stop offset="100%" stopColor="#b6dcf7" />
        </radialGradient>
        <linearGradient id="airaEarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9ecded" />
        </linearGradient>
        <radialGradient id="airaScreenGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#1e2a3a" />
          <stop offset="70%" stopColor="#111823" />
          <stop offset="100%" stopColor="#090d14" />
        </radialGradient>
        <linearGradient id="airaGlowLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#80f3ff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      {/* Ears */}
      <path d="M 22 28 C 18 16, 26 8, 28 10 C 30 12, 28 26, 26 36 Z" fill="url(#airaEarGrad)" />
      <ellipse cx="23" cy="38" rx="5" ry="8" fill="#9ecded" />
      <path d="M 78 28 C 82 16, 74 8, 72 10 C 70 12, 72 26, 74 36 Z" fill="url(#airaEarGrad)" />
      <ellipse cx="77" cy="38" rx="5" ry="8" fill="#9ecded" />
      {/* Head */}
      <rect x="12" y="14" width="76" height="72" rx="36" fill="url(#airaHeadGrad)" />
      <path d="M 24 24 Q 50 16 76 24" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      {/* Face Screen */}
      <rect x="22" y="28" width="56" height="44" rx="20" fill="url(#airaScreenGrad)" stroke="#8bc5eb" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Eyes */}
      <ellipse cx="38" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLight)" />
      <ellipse cx="62" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLight)" />
      {/* Smile */}
      <path d="M 43 59 Q 50 65 57 59" stroke="url(#airaGlowLight)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  </motion.div>
);

// ─── Main AIRA Dialogue Overlay ────────────────────────────────────────────────
export const AIRAOverlay: React.FC<AIRAOverlayProps> = ({
  dialogue,
  visible,
  onDialogueComplete,
}) => {
  const { displayed, done } = useTypewriter(dialogue, 26, visible);

  useEffect(() => {
    if (done && onDialogueComplete) {
      const t = setTimeout(onDialogueComplete, 1200);
      return () => clearTimeout(t);
    }
  }, [done, onDialogueComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute bottom-24 left-0 right-0 flex justify-center px-6 pointer-events-none z-30"
        >
          <div
            className="max-w-2xl w-full rounded-3xl p-5 flex items-center gap-5 border border-cyan-500/30 shadow-[0_0_50px_rgba(0,212,255,0.15)]"
            style={{
              background: 'rgba(5, 12, 28, 0.85)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            <AIRAAvatarSVG speaking={!done} />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-orbitron text-[11px] font-bold tracking-[0.25em] text-cyan-400 uppercase">
                  AIRA Companion
                </span>
                <VoiceBars active={!done} />
              </div>
              <p className="font-inter text-slate-200 text-sm md:text-base leading-relaxed font-normal">
                "{displayed}"
                {!done && (
                  <motion.span
                    className="inline-block w-1.5 h-4 bg-cyan-400 ml-1 align-middle rounded-full"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.4, repeat: Infinity }}
                  />
                )}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIRAOverlay;
