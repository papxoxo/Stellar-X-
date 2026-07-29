import React, { useRef, useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { TimelineEngine } from './TimelineEngine';
import { ISSScene } from '../missions/ISSMission/ISSScene';
import { OrbitCounterHUD } from '../overlay/OrbitCounterHUD';
import { EngineControls } from '../overlay/EngineControls';
import type { ISSTimelineState } from '../missions/ISSMission/ISSTimeline';
import { FaTimes, FaInfoCircle, FaLightbulb } from 'react-icons/fa';

interface Props {
  vizKey: string;
  onClose: () => void;
  airaText?: string;
}

export const StellarVoyageEngine: React.FC<Props> = ({ vizKey, onClose, airaText }) => {
  const timelineEngine = useMemo(() => new TimelineEngine(), [vizKey]);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedScale, setSpeedScale] = useState<number>(1);
  const [activeHotspot, setActiveHotspot] = useState<any | null>(null);
  const [issState, setIssState] = useState<ISSTimelineState>({
    orbitProgress: 0,
    orbitCount: 1,
    inShadow: false,
    sunrises: 1,
    sunsets: 1,
  });

  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const controlsRef = useRef<any>(null);

  const handleTogglePlay = () => {
    if (isPlaying) {
      timelineEngine.pause();
      setIsPlaying(false);
    } else {
      timelineEngine.resume();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    timelineEngine.seek(0);
    timelineEngine.play();
    setIsPlaying(true);
  };

  const handleSpeedChange = (speed: number) => {
    setSpeedScale(speed);
    timelineEngine.setTimeScale(speed);
  };

  const handleHotspotClick = (id: string) => {
    if (id === 'iss') {
      setActiveHotspot({
        name: 'International Space Station',
        desc: 'Orbits Earth at ~400 km altitude at 28,000 km/h in an inclined 51.6° orbit.',
        fact: 'The ISS completes one orbit around Earth every 90 minutes, leading to ~16 sunrises & sunsets every 24 hours!',
      });
      timelineEngine.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-lg">
      <div className="glass-strong rounded-3xl p-6 w-[92vw] max-w-6xl h-[84vh] flex flex-col relative overflow-hidden shadow-[0_0_60px_rgba(0,212,255,0.25)] border border-cyan-500/30">

        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-700/50 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">
                Stellar Voyage 3D R3F Engine
              </span>
            </div>
            <h3 className="font-orbitron text-xl font-bold text-white mt-0.5">
              ISS 16 Sunrises & Sunsets (3D Simulation)
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="glass w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-red-500 transition-all"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* R3F Canvas Container */}
        <div className="relative flex-1 min-h-0 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
          <Canvas
            shadows
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: false }}
          >
            <PerspectiveCamera
              ref={cameraRef}
              makeDefault
              position={[0, 12, 28]}
              fov={45}
            />
            <OrbitControls
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              maxDistance={80}
              minDistance={8}
            />

            {/* R3F Scene Composition */}
            {vizKey === 'iss-orbit' && (
              <ISSScene
                timelineEngine={timelineEngine}
                onStateChange={setIssState}
                onHotspotClick={handleHotspotClick}
              />
            )}
          </Canvas>

          {/* Interactive Hint Badge */}
          <div className="absolute top-3 left-3 z-20 glass-strong px-3 py-1.5 rounded-full text-[11px] font-orbitron text-slate-300 flex items-center gap-2 pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            3D Orbit Camera: Drag to rotate, Scroll to zoom
          </div>

          {/* Real-Time Telemetry Orbit Counter HUD */}
          {vizKey === 'iss-orbit' && (
            <OrbitCounterHUD
              orbitCount={issState.orbitCount}
              inShadow={issState.inShadow}
              sunrises={issState.sunrises}
              sunsets={issState.sunsets}
            />
          )}

          {/* Interactive Object Card */}
          {activeHotspot && (
            <div className="absolute z-30 top-16 left-4 w-80 glass-strong rounded-2xl p-4 border border-cyan-400/60 shadow-[0_10px_35px_rgba(0,212,255,0.35)]">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-700/50">
                <div className="flex items-center gap-1.5 text-cyan-400 font-orbitron text-xs font-bold">
                  <FaInfoCircle /> {activeHotspot.name}
                </div>
                <button
                  className="text-slate-400 hover:text-white text-xs font-bold"
                  onClick={() => {
                    setActiveHotspot(null);
                    timelineEngine.resume();
                    setIsPlaying(true);
                  }}
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-200 font-inter leading-relaxed mb-3">
                {activeHotspot.desc}
              </p>

              <div className="rounded-xl p-2.5 bg-yellow-500/10 border border-yellow-500/30">
                <div className="flex items-center gap-1.5 text-yellow-400 font-orbitron text-[10px] font-bold mb-1 uppercase tracking-wider">
                  <FaLightbulb className="text-xs" /> Did You Know?
                </div>
                <p className="text-[11px] text-yellow-100 font-inter leading-normal">
                  {activeHotspot.fact}
                </p>
              </div>
            </div>
          )}

          {/* AIRA Reflection HUD */}
          {airaText && (
            <div className="absolute bottom-4 left-4 z-30 glass-strong rounded-2xl p-3.5 max-w-md border border-cyan-500/50 bg-slate-950/90 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <div className="font-orbitron text-xs text-cyan-400 font-bold">
                  🤖 AIRA:
                </div>
                <p className="text-xs text-cyan-100 font-inter leading-relaxed">
                  {airaText}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Engine Controls Overlay Bar */}
        <div className="flex items-center justify-between pt-3 mt-2 flex-shrink-0">
          <div className="text-xs text-slate-400 font-orbitron flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            React Three Fiber 3D Simulation Engine
          </div>

          <EngineControls
            isPlaying={isPlaying}
            speedScale={speedScale}
            onTogglePlay={handleTogglePlay}
            onReplay={handleReplay}
            onSpeedChange={handleSpeedChange}
            onClose={onClose}
          />
        </div>

      </div>
    </div>
  );
};

export default StellarVoyageEngine;
