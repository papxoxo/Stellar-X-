import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import type { SlideProps } from '../../Mission';

import { Earth, Atmosphere, Starfield, NebulaDust, SunLight } from './components/Environment';
import { AIRAOverlay } from './components/AIRAOverlay';
import { RedundancyRerouteScene } from './components/RedundancyRerouteScene';
import { useCameraSequenceSlide07 } from './CameraSequence';
import { HUD } from './components/HUD';

const NARRATIVE_LINES = [
  'What happens if one satellite fails?',
  'Nothing.',
  'The signal simply finds another route.',
  'Modern communication systems are built with backup paths.',
  'This principle is called redundancy.',
];

const AIRA_DIALOGUE = 'Good engineers don\'t design systems that never fail. They design systems that keep working when failures happen.';

function CameraController({ playing, failed }: { playing: boolean; failed: boolean }) {
  useCameraSequenceSlide07(playing, failed);
  return null;
}

const Slide07: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const lineTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSceneReady(true), 300);

    lineTimerRef.current = setInterval(() => {
      setCurrentLine((prev) => {
        const next = prev + 1;
        if (next === 1) setFailed(true); // Trigger failure animation

        if (next >= NARRATIVE_LINES.length) {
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
      {/* 3D Scene */}
      <Canvas
        camera={{ position: [0, 3, 12], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <CameraController playing={sceneReady} failed={failed} />
          <SunLight />
          <NebulaDust />
          <Starfield />
          <Earth />
          <Atmosphere />
          <RedundancyRerouteScene failed={failed} />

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
        failed={failed}
        onToggleFailure={() => setFailed((f) => !f)}
      />

      {/* AIRA Voice Overlay */}
      <AIRAOverlay dialogue={AIRA_DIALOGUE} visible={sceneReady} />
    </div>
  );
};

export default Slide07;
