import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLock, FaLockOpen } from 'react-icons/fa';

interface Props {
  isActive: boolean;
  onTransitionMiddle?: () => void;
  onComplete?: () => void;
}

export type AirlockStep = 'idle' | 'closing' | 'locked' | 'authenticating' | 'granted' | 'opening';

export const SpaceshipDoorTransition: React.FC<Props> = ({
  isActive,
  onTransitionMiddle,
  onComplete,
}) => {
  const [step, setStep] = useState<AirlockStep>('idle');

  useEffect(() => {
    if (!isActive) {
      setStep('idle');
      return;
    }

    // Step 1: Door Closes (0ms to 450ms)
    setStep('closing');

    // Step 2: Doors fully closed -> SYSTEM LOCKED (450ms)
    const t1 = setTimeout(() => {
      setStep('locked');
    }, 450);

    // Step 3: Authenticating... (650ms)
    const t2 = setTimeout(() => {
      setStep('authenticating');
    }, 650);

    // Step 4: ACCESS GRANTED & Swap page behind closed doors (850ms)
    const t3 = setTimeout(() => {
      setStep('granted');
      if (onTransitionMiddle) onTransitionMiddle();
    }, 850);

    // Step 5: Door Opens (950ms to 1400ms)
    const t4 = setTimeout(() => {
      setStep('opening');
    }, 950);

    // Complete (1400ms)
    const t5 = setTimeout(() => {
      setStep('idle');
      if (onComplete) onComplete();
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [isActive]);

  if (!isActive && step === 'idle') return null;

  const isDoorClosed = step === 'closing' || step === 'locked' || step === 'authenticating' || step === 'granted';
  const showInteriorBackdrop = step === 'closing' || step === 'locked' || step === 'authenticating';

  return (
    <div className="fixed inset-0 z-[999] pointer-events-none overflow-hidden flex items-center justify-center perspective-[1200px]">
      
      {/* DARK METALLIC AIRLOCK INTERIOR BACKDROP (Active while closing & locked/authenticating) */}
      <AnimatePresence>
        {showInteriorBackdrop && (
          <motion.div
            className="absolute inset-0 z-10 bg-slate-950 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {/* Dark metallic background radial gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black opacity-95" />

            {/* Sci-Fi Wall Grid Pattern */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 212, 255, 0.2) 1px, transparent 1px),
                                  linear-gradient(to bottom, rgba(0, 212, 255, 0.2) 1px, transparent 1px)`,
                backgroundSize: '48px 48px'
              }}
            />

            {/* Soft Volumetric Light Beam from Top */}
            <div className="absolute top-0 w-full h-full bg-gradient-to-b from-cyan-500/20 via-blue-600/5 to-transparent pointer-events-none blur-2xl" />

            {/* Subtle Blue Ambient Floor and Ceiling Lighting */}
            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-cyan-500/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-blue-600/25 to-transparent pointer-events-none" />

            {/* Faint Holographic Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(14)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/70 shadow-[0_0_8px_#00d4ff]"
                  style={{
                    top: `${12 + (i * 7) % 75}%`,
                    left: `${8 + (i * 13) % 84}%`,
                  }}
                  animate={{
                    y: [-12, 12, -12],
                    opacity: [0.2, 0.75, 0.2],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 2.8 + (i % 3) * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORRIDOR ARCHWAY FRAME & ENVIRONMENT AMBIENCE */}
      <AnimatePresence>
        {isDoorClosed && (
          <>
            {/* Ceiling Sci-Fi Light Bar Panels */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] max-w-4xl h-14 z-40 bg-gradient-to-b from-cyan-400/30 via-slate-900/90 to-transparent border-b-2 border-cyan-400/70 rounded-b-3xl shadow-[0_15px_40px_rgba(0,212,255,0.4)] flex justify-center items-center gap-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.25 }}
            >
              <div className="w-1/4 h-2 bg-cyan-400/80 rounded-full shadow-[0_0_15px_#00d4ff]" />
              <div className="w-1/4 h-2 bg-cyan-400/80 rounded-full shadow-[0_0_15px_#00d4ff]" />
              <div className="w-1/4 h-2 bg-cyan-400/80 rounded-full shadow-[0_0_15px_#00d4ff]" />
            </motion.div>

            {/* Corridor Side Walls Angle (Perspective Room Depth Effect) */}
            <motion.div
              className="absolute inset-y-0 left-0 w-[12vw] z-30 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent border-r border-slate-700/50 shadow-[20px_0_50px_rgba(0,0,0,0.8)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="absolute inset-y-0 right-0 w-[12vw] z-30 bg-gradient-to-l from-slate-950 via-slate-900/90 to-transparent border-l border-slate-700/50 shadow-[-20px_0_50px_rgba(0,0,0,0.8)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Cyan Edge Light Leaks & Volumetric Floor Reflections */}
            <motion.div
              className="absolute bottom-0 inset-x-0 h-28 z-30 bg-gradient-to-t from-cyan-500/25 via-purple-500/10 to-transparent blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          </>
        )}
      </AnimatePresence>

      {/* LEFT METALLIC AIRLOCK DOOR PANEL */}
      <motion.div
        className="absolute top-0 left-0 bottom-0 w-[50.5vw] z-20 bg-gradient-to-r from-slate-300 via-slate-200 to-slate-400 border-r-4 border-slate-500 shadow-[20px_0_60px_rgba(0,0,0,0.9)] flex items-center justify-end overflow-hidden"
        style={{
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.4), 15px 0 35px rgba(0,212,255,0.3)',
          clipPath: 'polygon(0 0, 100% 0, 85% 15%, 85% 85%, 100% 100%, 0 100%)',
        }}
        initial={{ x: '-100%' }}
        animate={{ x: isDoorClosed ? '0%' : '-100%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Metallic PBR Texture & Heavy Segmented Panels */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-400/20 via-slate-100/40 to-slate-500/30" />
        
        {/* Slanted Cyan LED Strips & Hydraulic Lines */}
        <div className="relative right-12 flex flex-col gap-4 items-end">
          <div className="w-48 h-3.5 bg-gradient-to-r from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform -rotate-45" />
          <div className="w-40 h-3.5 bg-gradient-to-r from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform -rotate-45" />
          <div className="w-32 h-3.5 bg-gradient-to-r from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform -rotate-45" />
        </div>

        {/* Mechanical Piston Hinges */}
        <div className="absolute left-6 top-1/4 w-8 h-40 border-r-4 border-slate-600 bg-slate-800 rounded-r-lg shadow-inner" />
        <div className="absolute left-6 bottom-1/4 w-8 h-40 border-r-4 border-slate-600 bg-slate-800 rounded-r-lg shadow-inner" />

        {/* Bright Cyan Seam Light Line on Door Edge */}
        <div className="absolute top-0 right-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_15px_#00d4ff,0_0_30px_#00d4ff]" />
      </motion.div>

      {/* RIGHT METALLIC AIRLOCK DOOR PANEL */}
      <motion.div
        className="absolute top-0 right-0 bottom-0 w-[50.5vw] z-20 bg-gradient-to-l from-slate-300 via-slate-200 to-slate-400 border-l-4 border-slate-500 shadow-[-20px_0_60px_rgba(0,0,0,0.9)] flex items-center justify-start overflow-hidden"
        style={{
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.4), -15px 0 35px rgba(0,212,255,0.3)',
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 15% 85%, 15% 15%)',
        }}
        initial={{ x: '100%' }}
        animate={{ x: isDoorClosed ? '0%' : '100%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Metallic PBR Texture & Heavy Segmented Panels */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-400/20 via-slate-100/40 to-slate-500/30" />

        {/* Slanted Cyan LED Strips & Hydraulic Lines */}
        <div className="relative left-12 flex flex-col gap-4 items-start">
          <div className="w-48 h-3.5 bg-gradient-to-l from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform rotate-45" />
          <div className="w-40 h-3.5 bg-gradient-to-l from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform rotate-45" />
          <div className="w-32 h-3.5 bg-gradient-to-l from-cyan-400 to-cyan-200 rounded-full shadow-[0_0_20px_#00d4ff] transform rotate-45" />
        </div>

        {/* Mechanical Piston Hinges */}
        <div className="absolute right-6 top-1/4 w-8 h-40 border-l-4 border-slate-600 bg-slate-800 rounded-l-lg shadow-inner" />
        <div className="absolute right-6 bottom-1/4 w-8 h-40 border-l-4 border-slate-600 bg-slate-800 rounded-l-lg shadow-inner" />

        {/* Bright Cyan Seam Light Line on Door Edge */}
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_15px_#00d4ff,0_0_30px_#00d4ff]" />
      </motion.div>

      {/* CENTER HOLOGRAPHIC AUTHENTICATION EMBLEM */}
      <AnimatePresence>
        {isDoorClosed && (
          <motion.div
            className="relative z-30 flex flex-col items-center justify-center p-7 glass-strong rounded-3xl border-2 border-cyan-400/70 shadow-[0_0_60px_rgba(0,212,255,0.6)] bg-slate-950/95 backdrop-blur-xl"
            initial={{ scale: 0.5, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* STELLAR-X Logo Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl text-cyan-400 drop-shadow-[0_0_12px_#00d4ff]">⭐</span>
              <span className="font-orbitron text-2xl font-black text-white tracking-widest">
                STELLAR-X
              </span>
            </div>

            {/* Lock State Transition Badge */}
            <div className="flex flex-col items-center justify-center min-w-[200px] h-14 px-6 py-2.5 rounded-2xl bg-slate-900/90 border border-cyan-500/50 shadow-[inset_0_0_20px_rgba(0,212,255,0.2)]">
              {step === 'granted' ? (
                <motion.div
                  key="granted"
                  className="flex items-center gap-2 text-emerald-400"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaLockOpen className="text-base animate-bounce text-emerald-400" />
                  <span className="font-orbitron text-xs font-black tracking-widest uppercase text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
                    🔓 ACCESS GRANTED
                  </span>
                </motion.div>
              ) : step === 'authenticating' ? (
                <motion.div
                  key="authenticating"
                  className="flex flex-col items-center gap-1 text-cyan-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  <span className="font-orbitron text-xs font-bold tracking-widest uppercase animate-pulse text-cyan-300 drop-shadow-[0_0_8px_#00d4ff]">
                    Authenticating...
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="locked"
                  className="flex items-center gap-2 text-cyan-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  <FaLock className="text-sm text-cyan-400" />
                  <span className="font-orbitron text-xs font-bold tracking-widest uppercase text-cyan-400">
                    🔒 SYSTEM LOCKED
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SpaceshipDoorTransition;
