import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import type { SlideProps } from '../../Mission';

import { Earth, Atmosphere, Starfield, NebulaDust, SunLight } from './components/Environment';
import { AIRAOverlay } from './components/AIRAOverlay';
import { FibreNetwork, CellularTowers, SatelliteBeam } from './components/CommunicationVisualizer';
import { GroundLandscapeScene } from './components/GroundLandscapeScene';
import { ComparisonChart } from './components/ComparisonChart';
import { useCameraSequenceSlide02 } from './CameraSequence';
import { HUD } from './components/HUD';

const NARRATIVE_LINES = [
  'Most homes receive internet through underground fibre optic cables.',
  'When we\'re outside, our phones connect to nearby mobile towers.',
  'Both systems work because infrastructure already exists.',
  'But what happens when there are no cables? No towers?',
  'Can internet still reach us?',
  'Let\'s compare the three technologies engineers use today.',
];

const AIRA_DIALOGUE = 'Different engineering problems require different communication systems.';

function CameraController({ playing, activeTech }: { playing: boolean; activeTech: number }) {
  useCameraSequenceSlide02(playing, activeTech);
  return null;
}

const Slide02: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [activeTech, setActiveTech] = useState(0); // 0 = all/seq, 1 = Fibre, 2 = Cellular, 3 = Satellite
  const [currentLine, setCurrentLine] = useState(0);
  const lineTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSceneReady(true), 300);

    lineTimerRef.current = setInterval(() => {
      setCurrentLine((prev) => {
        const next = prev + 1;
        if (next === 1) setActiveTech(1); // Fibre
        else if (next === 2) setActiveTech(2); // Towers
        else if (next === 3) setActiveTech(3); // Satellite
        else if (next >= NARRATIVE_LINES.length) {
          clearInterval(lineTimerRef.current!);
          return prev;
        }
        return next;
      });
    }, 3200);

    return () => {
      clearTimeout(t1);
      if (lineTimerRef.current) clearInterval(lineTimerRef.current);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020408]">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 2, 14], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <CameraController playing={sceneReady} activeTech={activeTech} />
          <SunLight />
          <NebulaDust />
          <Starfield />
          <Earth />
          <Atmosphere />

          {/* 3 Communication Systems visualizers & Ground Landscape */}
          <GroundLandscapeScene />
          <FibreNetwork active={activeTech === 0 || activeTech === 1} />
          <CellularTowers active={activeTech === 0 || activeTech === 2} />
          <SatelliteBeam active={activeTech === 0 || activeTech === 3} />

          <EffectComposer>
            <Bloom intensity={0.8} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
            
            <Vignette eskil={false} offset={0.1} darkness={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* Screen Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(2,4,8,0.65) 100%)',
        }}
      />

      {/* HUD & Story */}
      <HUD
        slideIndex={slideIndex}
        totalSlides={totalSlides}
        onNext={onNext}
        onPrev={onPrev}
        narrativeLines={NARRATIVE_LINES}
        currentLine={currentLine}
      />

      {/* Interactive Tech Comparison Card centered bottom-right */}
      <div className="absolute right-8 bottom-24 z-20">
        <ComparisonChart activeTech={activeTech} onSelectTech={(t) => setActiveTech(t)} />
      </div>

      {/* AIRA Voice Overlay */}
      <AIRAOverlay dialogue={AIRA_DIALOGUE} visible={sceneReady} />
    </div>
  );
};

export default Slide02;
