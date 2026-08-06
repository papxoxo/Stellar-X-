import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import type { SlideProps } from '../../Mission';

import { Earth, Atmosphere, Starfield, NebulaDust, SunLight } from './components/Environment';
import { AIRAOverlay } from './components/AIRAOverlay';
import { RocketDeploymentScene } from './components/RocketDeploymentScene';
import { useCameraSequenceSlide05 } from './CameraSequence';
import { HUD } from './components/HUD';

const NARRATIVE_LINES = [
  'Instead of a few giant satellites far away...',
  'Starlink launches thousands of small satellites only 550 kilometres above Earth.',
  'Shorter distance means faster communication.',
  'Lower latency. Better internet.',
  'This simple engineering decision changed everything.',
];

const AIRA_DIALOGUE = 'Sometimes the smartest solution isn\'t building bigger... it\'s building smarter.';

function CameraController({ playing, stage }: { playing: boolean; stage: number }) {
  useCameraSequenceSlide05(playing, stage);
  return null;
}

const Slide05: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [stage, setStage] = useState(0); // 0 = launch, 1 = deploy, 2 = solar array
  const [currentLine, setCurrentLine] = useState(0);
  const lineTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSceneReady(true), 300);

    lineTimerRef.current = setInterval(() => {
      setCurrentLine((prev) => {
        const next = prev + 1;
        if (next === 2) setStage(1);
        else if (next >= 3) setStage(2);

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
        camera={{ position: [0, 1, 6], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <CameraController playing={sceneReady} stage={stage} />
          <SunLight />
          <NebulaDust />
          <Starfield />
          <Earth />
          <Atmosphere />
          <RocketDeploymentScene stage={stage} />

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
        stage={stage}
      />

      {/* AIRA Voice Overlay */}
      <AIRAOverlay dialogue={AIRA_DIALOGUE} visible={sceneReady} />
    </div>
  );
};

export default Slide05;
