import React from 'react';
import { motion } from 'framer-motion';

interface MissionProgressProps {
  completedSlides: number;
  totalSlides: number;
}

export const MissionProgress: React.FC<MissionProgressProps> = ({
  completedSlides,
  totalSlides,
}) => {
  const percent = Math.round((completedSlides / totalSlides) * 100);

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-xs font-orbitron">
        <span className="text-slate-300">Mission Progress</span>
        <span className="text-cyan-400 font-bold text-sm">
          {completedSlides} / {totalSlides} Slides ({percent}%)
        </span>
      </div>
      <div className="w-full h-3.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              percent === 100
                ? 'linear-gradient(90deg, #10b981, #00d4ff)'
                : 'linear-gradient(90deg, #00d4ff, #8b5cf6)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default MissionProgress;
