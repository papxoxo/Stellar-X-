import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

const LandingPage: React.FC = () => {
  const { setPhase, setAIRAMessage } = useGameStore();

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage(
        "Welcome, Cadet! I'm AIRA, your AI space guide. Ready to explore the universe? Click Begin Mission to start! 🚀",
        'greeting'
      );
    }, 1200);
  }, [setAIRAMessage]);

  const handleBeginMission = () => {
    setPhase('mission-library');
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center">
      <StarFieldCanvas theme="default" />

      {/* Stellar-X Nav */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 glass"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)' }}>
            <span className="font-orbitron font-bold text-white text-xs">SX</span>
          </div>
          <span className="font-orbitron font-bold text-lg gradient-text">STELLAR-X</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          {['Programs', 'Mission Journey', 'Schools', 'Gallery', 'About', 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors font-inter">{item}</a>
          ))}
        </div>
        <button
          onClick={handleBeginMission}
          className="btn-primary text-sm py-2 px-5 font-orbitron font-bold flex items-center gap-2"
        >
          🚀 Begin Mission
        </button>
      </motion.nav>

      {/* Main Hero Content */}
      <div className="relative z-10 text-center px-6 pt-20">
        {/* Floating orbit ring */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: 500, height: 500 }}
        >
          <svg width="500" height="500" viewBox="0 0 500 500" fill="none" className="opacity-20">
            <ellipse cx="250" cy="250" rx="240" ry="80" stroke="url(#orbitGrad)" strokeWidth="1" strokeDasharray="8 6"/>
            <ellipse cx="250" cy="250" rx="200" ry="60" stroke="url(#orbitGrad2)" strokeWidth="1" strokeDasharray="4 8"/>
            <defs>
              <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d4ff"/>
                <stop offset="100%" stopColor="#8b5cf6"/>
              </linearGradient>
              <linearGradient id="orbitGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f472b6"/>
                <stop offset="100%" stopColor="#00d4ff"/>
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* STELLAR-X Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(to right, transparent, #00d4ff)' }} />
            <span className="font-orbitron text-xs text-cyan-400 tracking-widest uppercase">AI-Powered STEM Learning</span>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(to left, transparent, #00d4ff)' }} />
          </div>

          <h1 className="font-orbitron font-black text-6xl md:text-8xl mb-4">
            <span className="gradient-text">STELLAR</span>
            <span className="text-white">-X</span>
          </h1>

          <motion.div
            className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              key="learn"
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, times: [0, 0.1, 0.8, 1], delay: 0 }}
              className="gradient-text-blue"
            >
              Learn.
            </motion.div>
          </motion.div>

          <motion.p
            className="text-slate-400 text-lg max-w-lg mx-auto mb-10 font-inter leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Master space science through immersive AI-powered missions.
            Experience the Stellar Visualization Agent — where every concept comes alive.
          </motion.p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
        >
          <motion.button
            className="btn-primary flex items-center gap-3 text-base px-8 py-4 font-orbitron font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBeginMission}
          >
            🚀 Begin Mission
          </motion.button>
          <motion.button
            className="flex items-center gap-3 glass px-8 py-4 rounded-xl text-slate-500 font-orbitron font-semibold text-base cursor-not-allowed"
            disabled
          >
            🏫 Trainer Mode
            <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full">Soon</span>
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {[
            { num: '25K+', label: 'Young Explorers' },
            { num: '500+', label: 'Projects Built' },
            { num: '50+', label: 'Countries' },
            { num: '10+', label: 'Hours of Impact' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="font-orbitron font-bold text-2xl gradient-text">{num}</div>
              <div className="text-slate-500 text-xs mt-1 font-inter">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Planet Journey Path */}
        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <div className="glass rounded-3xl p-8">
            <p className="font-orbitron text-xs text-slate-500 uppercase tracking-widest mb-6 text-center">Your Journey Starts Here</p>
            <div className="flex items-end justify-center gap-4 md:gap-8 flex-wrap">
              {[
                { planet: '🌍', label: 'Earth', sub: 'Scratch' },
                { planet: '🌑', label: 'Moon', sub: 'Programming' },
                { planet: '🔴', label: 'Mars', sub: 'Python' },
                { planet: '🟡', label: 'Jupiter', sub: 'AI & ML' },
                { planet: '🪐', label: 'Saturn', sub: 'Robotics' },
                { planet: '🌌', label: 'Deep Space', sub: 'Real Mission' },
              ].map(({ planet, label, sub }, i) => (
                <motion.div
                  key={label}
                  className="flex flex-col items-center gap-2"
                  animate={{ y: [0, -4 - i * 2, 0] }}
                  transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                >
                  <div className="text-3xl md:text-4xl filter drop-shadow-lg">{planet}</div>
                  <div className="text-xs font-orbitron text-white font-semibold">{label}</div>
                  <div className="text-xs text-slate-500 font-inter">{sub}</div>
                </motion.div>
              ))}
            </div>
            {/* Connecting line */}
            <div className="mt-4 relative">
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
              <motion.div
                className="absolute top-0 left-0 h-px w-20"
                style={{ background: 'linear-gradient(to right, transparent, #00d4ff)' }}
                animate={{ left: ['0%', '80%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default LandingPage;
