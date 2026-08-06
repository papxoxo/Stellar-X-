import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLock } from 'react-icons/fa';
import { useGameStore } from '../../shared/store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';

import { missionRegistry } from '../../engine/MissionRegistry';
import { groupPathwayManager, GROUPS_CATALOG } from '../../engine/GroupPathwayManager';

const MissionLibrary: React.FC = () => {
  const { setPhase, selectMission, switchActiveGroup, setAIRAMessage, getProgressPercent } = useGameStore();
  const [activeGroupId, setActiveGroupId] = React.useState(groupPathwayManager.getActiveGroupId());

  const activeGroupDef = groupPathwayManager.getActiveGroupDefinition();
  const groupMissions = missionRegistry.getAllMissionConfigs();

  const progressPercent = getProgressPercent();
  const hasStarted = progressPercent > 0;

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage(
        hasStarted
          ? `Welcome to ${activeGroupDef.name} (${activeGroupDef.gradeRange})! Complete Stellar Voyage to unlock sequential missions! 🚀`
          : `Welcome to ${activeGroupDef.name}! Select Stellar Voyage to begin your learning pathway! 🌌`,
        'greeting'
      );
    }, 600);
  }, [hasStarted, progressPercent, activeGroupDef.name, activeGroupDef.gradeRange, setAIRAMessage]);

  const handleSelectGroup = (groupId: string) => {
    switchActiveGroup(groupId);
    setActiveGroupId(groupId);
  };

  const handleSelectMission = (missionId: string) => {
    selectMission(missionId);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarFieldCanvas theme="default" />

      {/* Header */}
      <motion.div
        className="relative z-10 pt-8 pb-4 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <button
              onClick={() => setPhase('landing')}
              className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all font-orbitron text-xs font-bold"
            >
              ⬅ Back to Home
            </button>

            {/* Group Selector Pills */}
            <div className="flex items-center gap-2 glass p-1.5 rounded-2xl border border-cyan-500/30">
              {Object.values(GROUPS_CATALOG).map((grp) => (
                <button
                  key={grp.id}
                  onClick={() => handleSelectGroup(grp.id)}
                  className={`px-3 py-1.5 rounded-xl font-orbitron text-xs font-bold transition-all ${
                    activeGroupId === grp.id
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {grp.name} ({grp.gradeRange})
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #00d4ff, #8b5cf6)' }} />
            <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">{activeGroupDef.name} Pathway</span>
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">{activeGroupDef.name} Space Missions</h1>
          <p className="text-slate-400 font-inter">Complete the Stellar Voyage foundation to unlock subsequent missions sequentially.</p>
        </div>
      </motion.div>

      {/* Missions Grid */}
      <div className="relative z-10 px-6 pb-16">
        <div className="max-w-5xl mx-auto space-y-6">

          {groupMissions.map((mission, idx) => (
            <motion.div
              key={mission.id}
              className={`p-6 md:p-8 rounded-3xl border transition-all ${
                mission.isUnlocked
                  ? 'glass-strong border-cyan-500/50 shadow-[0_0_35px_rgba(0,212,255,0.2)] cursor-pointer hover:border-cyan-400 group'
                  : 'glass border-slate-800/80 opacity-60 cursor-not-allowed'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: mission.isUnlocked ? 1 : 0.6, y: 0 }}
              transition={{ delay: 0.1 * idx, type: 'spring', stiffness: 200 }}
              onClick={() => mission.isUnlocked && handleSelectMission(mission.id)}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start md:items-center gap-5">
                  <div className="text-5xl md:text-6xl filter drop-shadow-md">
                    {mission.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-orbitron text-2xl font-bold text-white">{mission.title}</h3>
                      {mission.isUnlocked ? (
                        <span className="text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                          {groupPathwayManager.isMissionCompleted(activeGroupId, mission.id)
                            ? '✅ Completed (100%)'
                            : (hasStarted && mission.id === 'stellar-voyage')
                              ? `▶ In Progress (${progressPercent}%)`
                              : '🚀 Unlocked'}
                        </span>
                      ) : (
                        <span className="text-[10px] font-orbitron font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1">
                          <FaLock className="text-[9px]" /> Locked
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm font-inter mb-3 max-w-xl">{mission.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-400 font-orbitron">
                      <span>⏱ {mission.duration}</span>
                      <span>🎯 {mission.difficulty}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                  {mission.isUnlocked ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectMission(mission.id);
                      }}
                      className="btn-primary px-6 py-3 text-xs font-orbitron font-bold flex items-center gap-2"
                    >
                      {groupPathwayManager.isMissionCompleted(activeGroupId, mission.id)
                        ? 'Review Mission ✅'
                        : (hasStarted && mission.id === 'stellar-voyage')
                          ? 'Continue →'
                          : 'Start Mission →'}
                    </button>
                  ) : (
                    <span className="text-xs font-orbitron text-slate-500 glass px-4 py-2 rounded-xl border border-slate-800 flex items-center gap-1.5">
                      <FaLock className="text-xs" /> Unlocks sequentially
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      <AIRAAssistant />
    </div>
  );
};

export default MissionLibrary;
