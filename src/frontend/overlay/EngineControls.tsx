import React from 'react';
import { FaPlay, FaPause, FaRedo } from 'react-icons/fa';

interface Props {
  isPlaying: boolean;
  speedScale: number;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSpeedChange: (speed: number) => void;
  onClose?: () => void;
}

export const EngineControls: React.FC<Props> = ({
  isPlaying,
  speedScale,
  onTogglePlay,
  onReplay,
  onSpeedChange,
  onClose,
}) => {
  return (
    <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-xl border border-slate-700/60 shadow-lg">
      {/* Replay */}
      <button
        onClick={onReplay}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-orbitron text-xs font-bold text-cyan-400 hover:text-white hover:bg-cyan-500/20 transition-all"
      >
        <FaRedo className="text-xs" />
        Replay
      </button>

      {/* Play / Pause */}
      <button
        onClick={onTogglePlay}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-orbitron text-xs font-bold text-purple-400 hover:text-white hover:bg-purple-500/20 transition-all"
      >
        {isPlaying ? <FaPause className="text-xs" /> : <FaPlay className="text-xs" />}
        {isPlaying ? 'Pause' : 'Play'}
      </button>

      {/* Speed Selector */}
      <div className="flex items-center gap-1 border-l border-slate-700/50 pl-2 pr-2">
        {[0.5, 1, 2, 4].map((spd) => (
          <button
            key={spd}
            onClick={() => onSpeedChange(spd)}
            className={`px-2 py-1 rounded text-[10px] font-orbitron font-bold transition-all ${
              speedScale === spd
                ? 'bg-cyan-500 text-white shadow-[0_0_10px_rgba(0,212,255,0.5)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {spd}x
          </button>
        ))}
      </div>

      {/* Continue Mission Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="btn-primary px-5 py-1.5 text-xs font-orbitron font-bold border-l border-slate-700/50"
        >
          Continue Mission →
        </button>
      )}
    </div>
  );
};

export default EngineControls;
