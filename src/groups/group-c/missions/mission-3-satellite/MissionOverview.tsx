import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaBolt,
  FaSatellite,
  FaChartLine,
  FaBrain,
  FaBullseye,
  FaHistory,
  FaCheckCircle,
  FaLock,
  FaRedo,
} from 'react-icons/fa';
import { useGameStore } from '../../../../shared/store/gameStore';
import StarFieldCanvas from '../../../../frontend/components/StarFieldCanvas';
import AIRAAssistant from '../../../../frontend/components/AIRAAssistant';
import { ACTS, SLIDES } from './slides/manifest';
import { config } from './mission.config';

interface MissionOverviewProps {
  onBegin: () => void;
  onRestart: () => void;
  completedSlides: number;
  totalSlides: number;
  currentSlide: number;
  isCompleted: boolean;
  onSelectSlide?: (slideIndex: number) => void;
}

const MISSION_TITLE = 'Satellite';
const MISSION_SUBTITLE = 'The Life of STELLAR-1';
const MISSION_ICON = '🛰️';
const MISSION_XP = config.totalXP;

export const MissionOverview: React.FC<MissionOverviewProps> = ({
  onBegin,
  onRestart,
  completedSlides,
  totalSlides,
  currentSlide,
  isCompleted,
  onSelectSlide,
}) => {
  const { setPhase, getFormattedLastSaved } = useGameStore();
  const [showRestartModal, setShowRestartModal] = useState(false);
  const [expandedAct, setExpandedAct] = useState<number | null>(null);

  const hasStarted = completedSlides > 0 && !isCompleted;
  const progressPercent = isCompleted ? 100 : Math.round((completedSlides / totalSlides) * 100);

  const currentLessonName = isCompleted
    ? 'Mission Complete'
    : hasStarted
      ? `Slide ${currentSlide} of ${totalSlides}`
      : 'Slide 01 (Meet STELLAR-1)';

  const primaryButtonLabel = isCompleted
    ? 'Review Mission ✓'
    : hasStarted
      ? 'Resume Mission'
      : 'Start Mission';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020408]">
      <StarFieldCanvas theme="default" />

      {/* Header Navigation */}
      <motion.div
        className="relative z-10 pt-8 pb-4 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setPhase('mission-library')}
            className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-bold mb-6 cursor-pointer"
          >
            ⬅ Back to Missions
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-1.5 h-8 rounded-full"
              style={{ background: 'linear-gradient(180deg, #00d4ff, #8b5cf6)' }}
            />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest font-bold">
              MISSION CONTROL HUB
            </span>
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">{MISSION_TITLE}</h1>
          <p className="text-slate-400 font-inter text-sm md:text-base">
            {MISSION_SUBTITLE} — mission overview, performance analytics, and interactive learning
            timeline.
          </p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 px-6 pb-16">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* ── Current Mission Card ─────────────────────────────────────── */}
          <motion.div
            className="glass-strong rounded-3xl p-6 md:p-8 border border-cyan-500/50 shadow-[0_0_40px_rgba(0,212,255,0.25)] relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {/* Ambient Glow */}
            <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 text-xl shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                  {MISSION_ICON}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block font-bold">
                      🛰️ MISSION CONTROL HUB
                    </span>
                    <span
                      className={`text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full ${
                        isCompleted
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : hasStarted
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {isCompleted ? '✅ Completed' : hasStarted ? '▶ In Progress' : '🚀 Not Started'}
                    </span>
                  </div>
                  <h3 className="font-orbitron text-2xl font-bold text-white mt-0.5">
                    {MISSION_TITLE}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {(hasStarted || isCompleted) && (
                  <button
                    onClick={() => setShowRestartModal(true)}
                    className="glass px-4 py-3 rounded-2xl text-xs font-orbitron font-bold text-slate-400 hover:text-red-400 hover:border-red-500/40 flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <FaRedo className="text-xs" /> Restart Mission
                  </button>
                )}

                <motion.button
                  onClick={onBegin}
                  className="btn-primary flex items-center gap-2 px-7 py-3.5 text-sm font-orbitron font-bold shadow-[0_0_25px_rgba(0,212,255,0.4)] cursor-pointer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {primaryButtonLabel} <FaArrowRight className="text-xs" />
                </motion.button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-orbitron mb-2">
                <span className="text-slate-300">Progress</span>
                <span className="text-cyan-400 font-bold text-sm">{progressPercent}%</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: isCompleted
                      ? 'linear-gradient(90deg, #10b981, #00d4ff)'
                      : 'linear-gradient(90deg, #00d4ff, #8b5cf6)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-5 border-t border-slate-700/50">
              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaChartLine className="text-cyan-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  PROGRESS
                </span>
                <span className="font-orbitron font-bold text-white text-base mt-0.5">
                  {progressPercent}%
                </span>
              </div>

              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBrain className="text-purple-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  SLIDES VIEWED
                </span>
                <span className="font-orbitron font-bold text-white text-base mt-0.5">
                  {isCompleted ? totalSlides : completedSlides} / {totalSlides}
                </span>
              </div>

              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBullseye className="text-emerald-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  DURATION
                </span>
                <span className="font-orbitron font-bold text-emerald-400 text-base mt-0.5">
                  {config.duration}
                </span>
              </div>

              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaBolt className="text-yellow-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  XP EARNED
                </span>
                <span className="font-orbitron font-bold text-yellow-400 text-base mt-0.5">
                  {isCompleted ? `${MISSION_XP} XP` : '0 XP'}
                </span>
              </div>

              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaSatellite className="text-cyan-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  CURRENT LESSON
                </span>
                <span className="font-orbitron font-bold text-cyan-300 text-xs mt-0.5 truncate max-w-[100px]">
                  {currentLessonName}
                </span>
              </div>

              <div className="glass px-3 py-3 rounded-2xl flex flex-col justify-center items-center text-center">
                <FaHistory className="text-slate-400 text-lg mb-1" />
                <span className="text-[10px] text-slate-400 font-orbitron uppercase tracking-wider font-bold">
                  LAST SAVED
                </span>
                <span className="font-orbitron font-bold text-slate-200 text-xs mt-0.5">
                  {getFormattedLastSaved() || 'Just now'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── Learning Flow Map ────────────────────────────────────────── */}
          <div className="glass p-6 md:p-8 rounded-3xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest font-bold">
                  LEARNING FLOW MAP
                </span>
                <h2 className="font-orbitron text-2xl font-bold text-white mt-1">
                  Mission Progress Timeline
                </h2>
              </div>
              <span className="text-slate-400 text-xs font-inter hidden sm:inline-block">
                Click any unlocked act to expand its slides
              </span>
            </div>

            <div className="space-y-4">
              {ACTS.map((act) => {
                const actCompleted = isCompleted || completedSlides >= act.slideRange[1];
                const actUnlocked = isCompleted || completedSlides >= act.slideRange[0] - 1;
                const isExpanded = expandedAct === act.num;

                const actSlides = SLIDES.filter(
                  (s) => s.index >= act.slideRange[0] && s.index <= act.slideRange[1]
                );

                return (
                  <div key={act.num} className="space-y-2">
                    <div
                      onClick={() => {
                        if (actUnlocked) setExpandedAct(isExpanded ? null : act.num);
                      }}
                      className={`flex items-center justify-between p-4 md:p-5 rounded-2xl border transition-all ${
                        actCompleted
                          ? 'bg-emerald-500/10 border-emerald-500/30 cursor-pointer hover:bg-emerald-500/20'
                          : actUnlocked
                            ? 'bg-cyan-500/10 border-cyan-500/30 cursor-pointer hover:bg-cyan-500/20'
                            : 'bg-slate-900/60 border-slate-800 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-2xl">
                          {act.icon}
                        </div>
                        <div>
                          <span className="font-orbitron text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                            ACT {act.num} · SLIDES {act.slideRange[0]}–{act.slideRange[1]}
                          </span>
                          <h4 className="font-orbitron text-base font-bold text-white">
                            {act.title}
                          </h4>
                          <p className="font-inter text-xs text-slate-400">{act.subtitle}</p>
                        </div>
                      </div>

                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-orbitron text-xs font-bold ${
                            actCompleted
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : actUnlocked
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : 'bg-slate-800 text-slate-500 border border-slate-700'
                          }`}
                        >
                          {actCompleted ? (
                            <>
                              <FaCheckCircle /> Completed
                            </>
                          ) : actUnlocked ? (
                            <>
                              <FaCheckCircle /> Unlocked
                            </>
                          ) : (
                            <>
                              <FaLock /> Locked
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Expanded slide list */}
                    {isExpanded && actUnlocked && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="pl-4 md:pl-8 space-y-2 overflow-hidden"
                      >
                        {actSlides.map((slide) => {
                          const slideDone = isCompleted || completedSlides >= slide.index;
                          const isCurrent = slide.index === currentSlide;

                          return (
                            <button
                              key={slide.index}
                              onClick={() => onSelectSlide?.(slide.index)}
                              className={`w-full flex items-center justify-between gap-4 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                isCurrent
                                  ? 'bg-cyan-500/15 border-cyan-400/50'
                                  : 'bg-slate-900/50 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/80'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="text-lg shrink-0">{slide.icon}</span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-orbitron text-[10px] text-slate-500 font-bold">
                                      {String(slide.index).padStart(2, '0')}
                                    </span>
                                    <span className="font-orbitron text-sm font-bold text-white truncate">
                                      {slide.title}
                                    </span>
                                    {slideDone && (
                                      <FaCheckCircle className="text-emerald-400 text-xs shrink-0" />
                                    )}
                                  </div>
                                  <p className="font-inter text-[11px] text-slate-400 truncate">
                                    {slide.coreIdea} · {slide.simulation}
                                  </p>
                                </div>
                              </div>
                              <span className="font-orbitron text-[10px] text-slate-500 shrink-0">
                                {slide.time}
                              </span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Mission Briefing ─────────────────────────────────────────── */}
          <div className="glass p-6 md:p-8 rounded-3xl border border-slate-800 space-y-4">
            <div>
              <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest font-bold">
                MISSION BRIEFING
              </span>
              <h2 className="font-orbitron text-2xl font-bold text-white mt-1">
                What you will do
              </h2>
            </div>
            <p className="font-inter text-sm text-slate-300 leading-relaxed">
              {config.description}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              <div className="glass px-4 py-3 rounded-2xl">
                <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                  Badge
                </p>
                <p className="font-orbitron text-sm font-bold text-cyan-300 mt-0.5">
                  {config.badge}
                </p>
              </div>
              <div className="glass px-4 py-3 rounded-2xl">
                <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                  Unlocks
                </p>
                <p className="font-orbitron text-sm font-bold text-purple-300 mt-0.5">
                  {config.planetUnlocked}
                </p>
              </div>
              <div className="glass px-4 py-3 rounded-2xl">
                <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                  Difficulty
                </p>
                <p className="font-orbitron text-sm font-bold text-white mt-0.5">
                  {config.difficulty}
                </p>
              </div>
              <div className="glass px-4 py-3 rounded-2xl">
                <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                  Slides
                </p>
                <p className="font-orbitron text-sm font-bold text-white mt-0.5">
                  {totalSlides} interactive
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restart Confirmation Modal */}
      {showRestartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-6">
          <div className="glass-strong p-6 md:p-8 rounded-3xl border border-red-500/40 max-w-md w-full text-center space-y-4">
            <h3 className="font-orbitron text-xl font-bold text-white">Restart Mission?</h3>
            <p className="font-inter text-slate-300 text-sm">
              This will reset your slide progress back to Slide 01. Are you sure?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setShowRestartModal(false)}
                className="glass px-5 py-2.5 rounded-xl font-orbitron text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRestartModal(false);
                  onRestart();
                }}
                className="bg-red-500 hover:bg-red-600 text-white font-orbitron text-xs font-bold px-6 py-2.5 rounded-xl shadow-lg cursor-pointer"
              >
                Restart Mission
              </button>
            </div>
          </div>
        </div>
      )}

      <AIRAAssistant />
    </div>
  );
};

export default MissionOverview;
