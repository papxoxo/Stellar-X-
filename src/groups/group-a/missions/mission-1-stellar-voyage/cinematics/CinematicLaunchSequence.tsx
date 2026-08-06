import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

export const CinematicLaunchSequence: React.FC<Props> = ({ onComplete }) => {
  const [scene, setScene] = useState<number>(1);
  const [countdown, setCountdown] = useState<number>(3);
  const [scanAuthorized, setScanAuthorized] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Web Audio Synth sound effects helper
  const playSoundEffect = (type: 'scan' | 'door' | 'launch' | 'warp' | 'dock') => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'scan') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'door') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(60, now + 0.5);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === 'launch') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(80, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 1.2);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);
        osc.start(now);
        osc.stop(now + 1.2);
      } else if (type === 'warp') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(1800, now + 0.8);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);
        osc.start(now);
        osc.stop(now + 0.8);
      } else if (type === 'dock') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.15);
        osc.frequency.setValueAtTime(783.99, now + 0.3);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      }
    } catch (e) {
      console.warn('Web Audio effect failed:', e);
    }
  };

  useEffect(() => {
    // Scene 1: Scan & Authorization (0 - 1s)
    playSoundEffect('scan');
    const timer1 = setTimeout(() => {
      setScanAuthorized(true);
      playSoundEffect('door');
    }, 600);

    // Scene 2: Boarding (1 - 2s)
    const timer2 = setTimeout(() => {
      setScene(2);
    }, 1200);

    // Scene 3: Launch (2 - 3.5s)
    const timer3 = setTimeout(() => {
      setScene(3);
      playSoundEffect('launch');
    }, 2200);

    // Countdown 3, 2, 1 inside Scene 3
    const cdInterval = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 1));
    }, 400);

    // Scene 4: Space Journey (3.5 - 5.5s)
    const timer4 = setTimeout(() => {
      clearInterval(cdInterval);
      setScene(4);
    }, 3600);

    // Scene 5: Warp Jump (5.5 - 6.5s)
    const timer5 = setTimeout(() => {
      setScene(5);
      playSoundEffect('warp');
    }, 5600);

    // Scene 6: Arrival at Stellar Academy (6.5 - 7.6s)
    const timer6 = setTimeout(() => {
      setScene(6);
      playSoundEffect('dock');
    }, 6600);

    // Scene 7: Complete -> Mission Library
    const timer7 = setTimeout(() => {
      onComplete();
    }, 7800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
      clearInterval(cdInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#03030c] overflow-hidden select-none font-orbitron">

      {/* TOP RIGHT SKIP BUTTON */}
      <motion.button
        onClick={onComplete}
        className="fixed top-6 right-6 z-50 glass px-4 py-2 rounded-xl text-cyan-400 border border-cyan-500/40 hover:border-cyan-300 hover:text-white transition-all text-xs font-bold shadow-[0_0_20px_rgba(0,212,255,0.3)] flex items-center gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Skip Launch ⏩
      </motion.button>

      {/* SCENE 1: MISSION AUTHORIZATION */}
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.div
            key="scene-1"
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Spaceship door frame */}
            <div className="relative w-full max-w-2xl h-[420px] rounded-3xl border-4 border-slate-700 glass-strong shadow-[0_0_60px_rgba(0,212,255,0.2)] flex flex-col items-center justify-center p-8 overflow-hidden">
              
              {/* Metallic grid texture overlay */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00d4ff_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Laser scanner beam */}
              <motion.div
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00d4ff]"
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Header Badge */}
              <div className="text-xs text-cyan-400 tracking-widest uppercase mb-4 glass px-4 py-1.5 rounded-full border border-cyan-500/30">
                🔒 SPACECRAFT ACCESS AIRLOCK
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-wider">
                STELLAR-X
              </h2>

              {/* Status Display */}
              <motion.div
                className={`px-8 py-4 rounded-2xl border text-xl font-bold tracking-widest text-center shadow-lg transition-all ${
                  scanAuthorized
                    ? 'bg-emerald-950/80 border-emerald-400 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.5)]'
                    : 'bg-cyan-950/80 border-cyan-500/60 text-cyan-300 shadow-[0_0_20px_rgba(0,212,255,0.3)]'
                }`}
                animate={{ scale: scanAuthorized ? [1, 1.05, 1] : 1 }}
              >
                {scanAuthorized ? '🔓 MISSION AUTHORIZED' : '🔒 MISSION LOCKED'}
              </motion.div>

              <p className="text-slate-400 text-xs font-inter mt-6">
                {scanAuthorized ? 'Hydraulic locks unlatching...' : 'Scanning cadet biometrics...'}
              </p>
            </div>
          </motion.div>
        )}

        {/* SCENE 2: BOARDING */}
        {scene === 2 && (
          <motion.div
            key="scene-2"
            className="absolute inset-0 flex items-center justify-center bg-black overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Boarding ramp perspective */}
            <motion.div
              className="relative w-full h-full flex flex-col items-center justify-center"
              animate={{ scale: [1, 1.15] }}
              transition={{ duration: 1, ease: 'easeIn' }}
            >
              {/* Glowing cyan boarding corridor */}
              <div className="absolute w-[600px] h-[450px] rounded-3xl border-2 border-cyan-400/80 glass-strong shadow-[0_0_80px_rgba(0,212,255,0.4)] flex flex-col items-center justify-end pb-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/60 via-purple-950/30 to-transparent" />

                {/* Animated AstroKids running towards ship */}
                <div className="relative z-10 flex items-center gap-6 mb-6">
                  <motion.div
                    animate={{ y: [0, -8, 0], x: [0, 15] }}
                    transition={{ duration: 0.4, repeat: Infinity }}
                    className="text-4xl filter drop-shadow-[0_0_10px_#00d4ff]"
                  >
                    🧑‍🚀
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0], x: [0, 20] }}
                    transition={{ duration: 0.45, repeat: Infinity, delay: 0.1 }}
                    className="text-4xl filter drop-shadow-[0_0_10px_#8b5cf6]"
                  >
                    👩‍🚀
                  </motion.div>
                  {/* Floating AIRA Mascot */}
                  <motion.div
                    animate={{ y: [0, -6, 0], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-3xl filter drop-shadow-[0_0_15px_#f472b6]"
                  >
                    🤖
                  </motion.div>
                </div>

                <span className="relative z-10 text-cyan-300 font-bold text-sm tracking-widest glass px-6 py-2 rounded-full border border-cyan-400/50">
                  BOARDING LAUNCH VESSEL...
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* SCENE 3: LAUNCH */}
        {scene === 3 && (
          <motion.div
            key="scene-3"
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#02020a] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Rocket ascent visual */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ y: [0, -30, -60] }}
              transition={{ duration: 1.4 }}
            >
              {/* Rocket Flame */}
              <div className="relative flex flex-col items-center">
                <div className="text-8xl transform -rotate-45 filter drop-shadow-[0_0_25px_#00d4ff]">
                  🚀
                </div>
                {/* Plasma thruster trail */}
                <motion.div
                  className="w-8 h-44 bg-gradient-to-b from-cyan-400 via-orange-500 to-transparent rounded-full filter blur-sm"
                  animate={{ scaleY: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 0.2, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Countdown Overlay */}
            <div className="relative z-20 text-center">
              <motion.div
                key={countdown}
                initial={{ scale: 2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="font-black text-7xl md:text-9xl text-white gradient-text drop-shadow-[0_0_30px_#00d4ff]"
              >
                {countdown > 1 ? countdown : 'LIFTOFF!'}
              </motion.div>
              <div className="text-cyan-400 text-xs font-orbitron uppercase tracking-widest mt-4">
                Escaping Earth Atmosphere
              </div>
            </div>
          </motion.div>
        )}

        {/* SCENE 4: JOURNEY THROUGH SPACE */}
        {scene === 4 && (
          <motion.div
            key="scene-4"
            className="absolute inset-0 bg-[#030310] flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Animated space objects gliding past */}
            <div className="relative w-full h-full max-w-5xl mx-auto flex items-center justify-around px-6">
              
              {/* Earth */}
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1, scale: [0.9, 1.1] }}
                transition={{ duration: 1.8 }}
              >
                <span className="text-7xl filter drop-shadow-[0_0_20px_#00d4ff]">🌍</span>
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Earth</span>
              </motion.div>

              {/* Moon */}
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.3 }}
              >
                <span className="text-5xl filter drop-shadow-[0_0_15px_#ffffff]">🌕</span>
                <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Moon</span>
              </motion.div>

              {/* ISS */}
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1, rotate: [0, 5, 0] }}
                transition={{ duration: 1.6, delay: 0.5 }}
              >
                <span className="text-6xl filter drop-shadow-[0_0_20px_#8b5cf6]">🛰️</span>
                <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider">ISS Orbit</span>
              </motion.div>

              {/* Sun */}
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.8, delay: 0.7 }}
              >
                <span className="text-7xl filter drop-shadow-[0_0_30px_#fbbf24]">☀️</span>
                <span className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider">Sun</span>
              </motion.div>

              {/* Saturn */}
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.7, delay: 0.9 }}
              >
                <span className="text-7xl filter drop-shadow-[0_0_25px_#f472b6]">🪐</span>
                <span className="text-[10px] text-pink-400 font-bold uppercase tracking-wider">Saturn</span>
              </motion.div>

            </div>

            {/* Cruising Rocket in center */}
            <motion.div
              className="absolute text-5xl z-20"
              animate={{ x: [-200, 200], y: [-20, 20, -20] }}
              transition={{ duration: 2, ease: 'linear' }}
            >
              🚀
            </motion.div>
          </motion.div>
        )}

        {/* SCENE 5: WARP JUMP */}
        {scene === 5 && (
          <motion.div
            key="scene-5"
            className="absolute inset-0 bg-[#000414] flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: [0, -4, 4, -2, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Warp Speed Light Tunnel Lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(24)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-white rounded-full"
                  style={{
                    width: '120%',
                    transform: `rotate(${i * 15}deg)`,
                  }}
                  animate={{ scaleX: [0.1, 2], opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'easeIn' }}
                />
              ))}
            </div>

            {/* Flash Overlay */}
            <motion.div
              className="absolute inset-0 bg-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.9 }}
            />

            <div className="relative z-20 text-center font-black text-3xl md:text-5xl text-white tracking-widest drop-shadow-[0_0_30px_#00d4ff]">
              HYPERDRIVE WARP JUMP 🌌
            </div>
          </motion.div>
        )}

        {/* SCENE 6: ARRIVAL AT STELLAR ACADEMY */}
        {scene === 6 && (
          <motion.div
            key="scene-6"
            className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-[#050518] flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative max-w-3xl w-full text-center px-6">
              
              {/* Floating Academy Hub Hologram */}
              <motion.div
                className="w-24 h-24 rounded-3xl bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-5xl mx-auto mb-6 shadow-[0_0_50px_rgba(0,212,255,0.5)]"
                animate={{ rotateY: 360, y: [0, -10, 0] }}
                transition={{ rotateY: { duration: 6, repeat: Infinity, ease: 'linear' }, y: { duration: 2, repeat: Infinity } }}
              >
                🛰️
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block mb-2 glass px-4 py-1.5 rounded-full inline-block border border-cyan-500/30">
                  DOCKING COMPLETE • MAGNETIC LOCK ENGAGED
                </span>
                <h1 className="font-orbitron font-black text-3xl md:text-5xl text-white tracking-wider mb-4 gradient-text">
                  WELCOME TO STELLAR-X ACADEMY
                </h1>
                <p className="text-slate-300 font-inter text-sm max-w-md mx-auto">
                  Preparing your cadet credentials... Entering All Missions Library.
                </p>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CinematicLaunchSequence;
