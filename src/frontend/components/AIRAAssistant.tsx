import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../shared/store/gameStore';

const AIRA_MESSAGES: Record<string, string[]> = {
  idle: [
    "👋 Hi! I'm AIRA, your Stellar-X guide!",
    "Ready for an adventure, Cadet?",
    "The cosmos awaits! 🌌",
    "Ask me anything, Cadet!",
  ],
  greeting: [
    "Welcome, Cadet! 🚀 I'm AIRA, your AI space companion. Let's explore the universe together!",
    "Greetings, Cadet! Ready to unlock the secrets of space?",
    "Blast off time, Cadet! Let's make this mission legendary! 🌟",
  ],
  hint: [
    "💡 Here's a clue for you, Cadet...",
    "🔭 Think carefully — you're close!",
    "🌟 Let me help you think this through...",
  ],
  celebrate: [
    "🎉 Outstanding, Cadet! You're a true space explorer!",
    "⭐ Brilliant work! You really know your cosmos!",
    "🚀 Excellent, Cadet! Full marks on that one!",
    "🌟 You're absolutely crushing it, Cadet!",
  ],
  explain: [
    "🔬 Let me show you this concept visually!",
    "🌌 Watch this — it's absolutely mind-blowing!",
    "📡 Here's how it actually works in space...",
  ],
  encourage: [
    "💪 Nice try, Cadet! Every explorer learns from the journey!",
    "🌟 Keep going — you're getting warmer!",
    "🚀 Don't give up — space science takes practice!",
    "❤️ Almost there, Cadet! Try once more!",
  ],
  wave: [
    "👋 Great job completing this section, Cadet!",
    "🏆 You're doing amazing — keep it up!",
    "🌠 The stars are proud of you, Cadet!",
  ],
};

interface AIRAProps {
  size?: 'sm' | 'md' | 'lg';
  showBubble?: boolean;
  className?: string;
  position?: 'bottom-left' | 'bottom-right' | 'bottom-center';
}

const AIRAAssistant: React.FC<AIRAProps> = ({
  size = 'md',
  showBubble = true,
  className = '',
  position = 'bottom-right',
}) => {
  const { showAIRAMessage, airaMessage, airaMode, setAIRAMessage, hideAIRA } = useGameStore();
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [blinkLeft, setBlinkLeft] = useState(false);
  const [blinkRight, setBlinkRight] = useState(false);
  const [lookDir, setLookDir] = useState(0); // -1 left, 0 center, 1 right
  const typeRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const sizeMap = { sm: 65, md: 85, lg: 110 };
  const avatarSize = sizeMap[size];

  // Typewriter effect
  useEffect(() => {
    if (!showAIRAMessage || !airaMessage) return;
    setDisplayText('');
    setIsTyping(true);
    if (typeRef.current) clearInterval(typeRef.current);
    let i = 0;
    typeRef.current = setInterval(() => {
      setDisplayText(airaMessage.slice(0, i + 1));
      i++;
      if (i >= airaMessage.length) {
        if (typeRef.current) clearInterval(typeRef.current);
        setIsTyping(false);
      }
    }, 22);
    return () => { if (typeRef.current) clearInterval(typeRef.current); };
  }, [airaMessage, showAIRAMessage]);

  // Auto-blink eyes randomly
  useEffect(() => {
    const blink = () => {
      const delay = 2500 + Math.random() * 2500;
      setTimeout(() => {
        setBlinkLeft(true);
        setTimeout(() => setBlinkLeft(false), 140);
        setBlinkRight(true);
        setTimeout(() => setBlinkRight(false), 150);
        blink();
      }, delay);
    };
    blink();
  }, []);

  // Random look-around
  useEffect(() => {
    const look = () => {
      const delay = 3000 + Math.random() * 4000;
      setTimeout(() => {
        setLookDir([-1, 0, 0, 1][Math.floor(Math.random() * 4)]);
        setTimeout(() => setLookDir(0), 1200);
        look();
      }, delay);
    };
    look();
  }, []);

  // Auto idle message if nothing shown
  useEffect(() => {
    if (!showAIRAMessage) {
      const msgs = AIRA_MESSAGES.idle;
      const timeout = setTimeout(() => {
        if (!showAIRAMessage) {
          setAIRAMessage(msgs[Math.floor(Math.random() * msgs.length)], 'idle');
        }
      }, 6000);
      return () => clearTimeout(timeout);
    }
  }, [showAIRAMessage]);

  const eyeOffX = lookDir * 2.5;

  const posClasses = {
    'bottom-left': 'bottom-24 left-6 md:left-8 items-start',
    'bottom-right': 'bottom-24 right-6 items-end',
    'bottom-center': 'bottom-24 left-1/2 -translate-x-1/2 items-center',
  };

  const bubbleRadius =
    position === 'bottom-left'
      ? '20px 20px 20px 4px'
      : position === 'bottom-center'
        ? '20px'
        : '20px 20px 4px 20px';

  const tailStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: -7,
    ...(position === 'bottom-left'
      ? { left: 26 }
      : position === 'bottom-center'
        ? { left: 'calc(50% - 7px)' }
        : { right: 26 }),
    width: 14,
    height: 14,
    background: 'rgba(255, 255, 255, 0.95)',
    borderRight: '1px solid rgba(0, 212, 255, 0.4)',
    borderBottom: '1px solid rgba(0, 212, 255, 0.4)',
    transform: 'rotate(45deg)',
  };

  return (
    <div className={`fixed ${posClasses[position]} z-[100] flex flex-col pointer-events-auto no-select ${className}`}>
      {/* Light-colored Speech Popup Bubble (Appears directly above AIRA) */}
      <AnimatePresence>
        {showBubble && showAIRAMessage && (
          <motion.div
            style={{
              width: 270,
              minHeight: 70,
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 246, 255, 0.92))',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(0, 212, 255, 0.4)',
              borderRadius: bubbleRadius,
              padding: '14px 16px',
              boxShadow: '0 10px 30px rgba(0, 212, 255, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
              marginBottom: 12,
              position: 'relative',
            }}
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            {/* Header in speech bubble */}
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="font-orbitron text-xs font-bold text-slate-800 tracking-wider">AIRA</span>
              </div>
              <button
                className="text-slate-400 hover:text-slate-600 text-xs font-bold transition-colors"
                onClick={(e) => { e.stopPropagation(); hideAIRA(); }}
              >
                ✕
              </button>
            </div>

            {/* Message Body */}
            <p className="text-xs md:text-sm text-slate-700 font-inter leading-relaxed font-medium">
              {displayText}
              {isTyping && <span className="animate-pulse ml-0.5 text-cyan-500 font-bold">▋</span>}
            </p>

            {/* Pointer Tail pointing down to AIRA */}
            <div style={tailStyle} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* AIRA Robot Head Avatar (Matches User Reference Image) + Name Tag Below */}
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            filter: 'drop-shadow(0 6px 16px rgba(0, 212, 255, 0.4))',
            cursor: 'pointer',
          }}
          onClick={() => {
            const msgs = AIRA_MESSAGES[airaMode] || AIRA_MESSAGES.idle;
            setAIRAMessage(msgs[Math.floor(Math.random() * msgs.length)], airaMode);
          }}
        >
          <svg
            width={avatarSize}
            height={avatarSize}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Outer Helmet Head Gradient - Smooth White/Ice Blue Soft Metallic */}
              <radialGradient id="airaHeadGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#e1f1fc" />
                <stop offset="100%" stopColor="#b6dcf7" />
              </radialGradient>

              {/* Antenna Ears Gradient */}
              <linearGradient id="airaEarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#9ecded" />
              </linearGradient>

              {/* Screen Screen Visor Gradient - Dark Curved Soft Bezel */}
              <radialGradient id="airaScreenGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#1e2a3a" />
                <stop offset="70%" stopColor="#111823" />
                <stop offset="100%" stopColor="#090d14" />
              </radialGradient>

              {/* Cyan Glowing Eyes & Mouth */}
              <linearGradient id="airaGlowLight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#80f3ff" />
                <stop offset="100%" stopColor="#00d4ff" />
              </linearGradient>

              {/* Soft Drop Shadow for Visor Bezel */}
              <filter id="visorShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#06121e" floodOpacity="0.5" />
              </filter>
            </defs>

            {/* ── LEFT ANTENNA EAR ── */}
            <path
              d="M 22 28 C 18 16, 26 8, 28 10 C 30 12, 28 26, 26 36 Z"
              fill="url(#airaEarGrad)"
            />
            <ellipse cx="23" cy="38" rx="5" ry="8" fill="#9ecded" />

            {/* ── RIGHT ANTENNA EAR ── */}
            <path
              d="M 78 28 C 82 16, 74 8, 72 10 C 70 12, 72 26, 74 36 Z"
              fill="url(#airaEarGrad)"
            />
            <ellipse cx="77" cy="38" rx="5" ry="8" fill="#9ecded" />

            {/* ── MAIN SPHERICAL HELMET / HEAD ── */}
            <rect
              x="12"
              y="14"
              width="76"
              height="72"
              rx="36"
              fill="url(#airaHeadGrad)"
            />

            {/* Head Highlights / Soft Metallic Reflection */}
            <path
              d="M 24 24 Q 50 16 76 24"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* ── DARK CURVED FRONT VISOR SCREEN ── */}
            <rect
              x="22"
              y="28"
              width="56"
              height="44"
              rx="20"
              fill="url(#airaScreenGrad)"
              filter="url(#visorShadow)"
              stroke="#8bc5eb"
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />

            {/* Visor Glare Flare */}
            <path
              d="M 26 34 Q 38 30 50 32"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.25"
            />

            {/* ── LEFT EYE (Glowing Cyan Pill) ── */}
            <ellipse
              cx={38 + eyeOffX}
              cy="48"
              rx="5.5"
              ry={blinkLeft ? 1 : 8}
              fill="url(#airaGlowLight)"
              style={{ transition: 'ry 0.08s' }}
            />

            {/* ── RIGHT EYE (Glowing Cyan Pill) ── */}
            <ellipse
              cx={62 + eyeOffX}
              cy="48"
              rx="5.5"
              ry={blinkRight ? 1 : 8}
              fill="url(#airaGlowLight)"
              style={{ transition: 'ry 0.08s' }}
            />

            {/* ── HAPPY CUTE GLOWING SMILE MOUTH ── */}
            <path
              d="M 43 59 Q 50 65 57 59"
              stroke="url(#airaGlowLight)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* AIRA Name Displayed at Bottom of Avatar */}
        <div
          className="mt-1 font-orbitron text-xs font-bold tracking-widest text-cyan-300 drop-shadow-[0_0_8px_rgba(0,212,255,0.8)] px-2 py-0.5 rounded-full"
          style={{ background: 'rgba(10, 20, 35, 0.75)', border: '1px solid rgba(0, 212, 255, 0.3)' }}
        >
          AIRA
        </div>
      </div>
    </div>
  );
};

export default AIRAAssistant;
