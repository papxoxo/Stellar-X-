import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import type { SlideProps } from '../../Mission';

import { Earth, Atmosphere, Starfield, NebulaDust, SunLight } from './components/Environment';
import { AIRAOverlay } from './components/AIRAOverlay';
import { SplitComparisonScene } from './components/SplitComparisonScene';
import { useCameraSequenceSlide08 } from './CameraSequence';
import { HUD } from './components/HUD';

const NARRATIVE_LINES = [
  'Would you build one giant satellite...',
  'or thousands of smaller ones?',
  'Engineers chose the second option.',
  'Smaller satellites are cheaper, easier to replace and provide better global coverage.',
  'This is systems engineering.',
];

const AIRA_DIALOGUE = 'The best engineering solution isn\'t always the biggest one.';

function CameraController({ playing }: { playing: boolean }) {
  useCameraSequenceSlide08(playing, 'split');
  return null;
}

const Slide08: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const lineTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSceneReady(true), 300);

    lineTimerRef.current = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev < NARRATIVE_LINES.length - 1) return prev + 1;
        clearInterval(lineTimerRef.current!);
        return prev;
      });
    }, 3200);

    return () => {
      clearTimeout(t1);
      if (lineTimerRef.current) clearInterval(lineTimerRef.current);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020408]">
      {/* 3D Scene */}
      <Canvas
        camera={{ position: [0, 3, 13], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <CameraController playing={sceneReady} />
          <SunLight />
          <NebulaDust />
          <Starfield />
          <Earth />
          <Atmosphere />
          <SplitComparisonScene />

          <EffectComposer>
            <Bloom intensity={0.9} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
            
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

      {/* HUD Overlay */}
      <HUD
        slideIndex={slideIndex}
        totalSlides={totalSlides}
        onNext={onNext}
        onPrev={onPrev}
        narrativeLines={NARRATIVE_LINES}
        currentLine={currentLine}
      />

      {/* AIRA Voice Overlay */}
      <AIRAOverlay dialogue={AIRA_DIALOGUE} visible={sceneReady} />
    </div>
  );
};

export default Slide08;
