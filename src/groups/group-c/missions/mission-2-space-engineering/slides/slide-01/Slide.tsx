import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette, DepthOfField } from '@react-three/postprocessing';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import * as THREE from 'three';
import type { SlideProps } from '../../Mission';

// ─── Slide-01 Components ──────────────────────────────────────────────────────
import MissionControlRoom from './components/MissionControlRoom';
import HolographicEarth from './components/HolographicEarth';
import ResearchShip from './components/ResearchShip';
import CommercialAircraft from './components/CommercialAircraft';
import LEOSatellite from './components/LEOSatellite';
import GEOSatellite from './components/GEOSatellite';
import GroundStation from './components/GroundStation';
import NetworkBeams from './components/DataBeam';
import DustParticles from './components/DustParticles';
import { useCameraSequence } from './components/CameraSequence';
import { HUD } from './components/HUD';
import { AIRAOverlay } from './components/AIRAOverlay';
import { InspectionCard, type InspectionData, INSPECTION_DATA } from './components/InspectionCard';

// ─── Constants ─────────────────────────────────────────────────────────────
const AIRA_DIALOGUE =
  'Cadet... Every great engineer begins by asking one simple question... Why does the internet suddenly become slow? Imagine joining an online class and suddenly your video freezes. Now imagine being in the middle of the Pacific Ocean and still watching videos without interruption. How is that possible? Today we\'ll discover how satellite internet works and why Starlink changed global communication forever.';

const SLIDE_TITLE = 'Why is Starlink Different from Traditional Satellite Internet?';

// ─── Camera Controller ─────────────────────────────────────────────────────
function CameraController({ playing }: { playing: boolean }) {
  useCameraSequence(playing);
  return null;
}

// ─── Overlays ──────────────────────────────────────────────────────────────
const ScanlineOverlay: React.FC = () => (
  <div
    className="absolute inset-0 pointer-events-none z-10 opacity-[0.018]"
    style={{
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 3px)',
      backgroundSize: '100% 3px',
    }}
  />
);

const VignetteOverlay: React.FC = () => (
  <div
    className="absolute inset-0 pointer-events-none z-10"
    style={{
      background: 'radial-gradient(ellipse at center, transparent 40%, rgba(2,4,8,0.65) 100%)',
    }}
  />
);

const TitleCard: React.FC<{ visible: boolean }> = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
        transition={{ duration: 1.0, ease: 'easeOut', delay: 0.5 }}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center pointer-events-none max-w-2xl px-8"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-cyan-400/70 text-[10px] tracking-[0.6em] uppercase mb-4 font-medium"
        >
          Mission 2 · Space Engineering
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.9, ease: 'easeOut' }}
          className="text-white text-3xl md:text-4xl font-light leading-tight"
          style={{ textShadow: '0 0 60px rgba(0, 212, 255, 0.2)' }}
        >
          {SLIDE_TITLE}
        </motion.h1>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Main Slide Component ──────────────────────────────────────────────────
const Slide01: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showHUD, setShowHUD] = useState(false);
  const [showAIRA, setShowAIRA] = useState(false);
  const [showDiagnosticsBtn, setShowDiagnosticsBtn] = useState(false);
  
  // Interaction State
  const [activeInspection, setActiveInspection] = useState<InspectionData | null>(null);

  // Diagnostics State
  const [diagnosticsPhase, setDiagnosticsPhase] = useState(0);
  const [photonProgress, setPhotonProgress] = useState(0);

  // Orchestrate scene reveal timeline
  useEffect(() => {
    const t1 = setTimeout(() => setSceneReady(true), 200);
    const t2 = setTimeout(() => setShowTitle(true), 400);
    const t3 = setTimeout(() => {
      setShowTitle(false);
      setShowHUD(true);
    }, 4500);
    const t4 = setTimeout(() => setShowAIRA(true), 6000);
    const t5 = setTimeout(() => setShowDiagnosticsBtn(true), 12000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  const handleRunDiagnostics = () => {
    // Prevent multiple clicks
    if (diagnosticsPhase !== 0) return;
    
    setActiveInspection(null);

    // Sequence: Ship -> Satellite -> Satellite Mesh -> Ground Station
    const tl = gsap.timeline({
      onComplete: () => {
        // After sequence completes, transition to next slide
        setTimeout(() => onNext(), 1000);
      }
    });

    // 1. Ship -> Satellite
    tl.call(() => setDiagnosticsPhase(1))
      .fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: 1, ease: 'power2.inOut', onUpdate: function() { setPhotonProgress(this.targets()[0].p) } });

    // 2. Satellite -> Mesh
    tl.call(() => setDiagnosticsPhase(2))
      .fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: 1, ease: 'power2.inOut', onUpdate: function() { setPhotonProgress(this.targets()[0].p) } });

    // 3. Mesh -> Ground Station
    tl.call(() => setDiagnosticsPhase(3))
      .fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: 1, ease: 'power2.inOut', onUpdate: function() { setPhotonProgress(this.targets()[0].p) } });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020408]">
      {/* ── 3D Canvas ─────────────────────────────────────────────────────────── */}
      <Canvas
        camera={{ position: [0, 6, 12], fov: 45, near: 0.1, far: 1000 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <CameraController playing={sceneReady} />
          
          {/* ── Scene Lighting ────────────────────────────────────────────── */}
          <ambientLight intensity={0.15} color="#0a1530" />
          <hemisphereLight skyColor="#0a1a3a" groundColor="#020510" intensity={0.4} />
          <directionalLight 
            position={[10, 8, 5]} 
            intensity={1.2} 
            color="#ffffff" 
            castShadow 
          />

          <MissionControlRoom activated={sceneReady} />
          <HolographicEarth 
            activated={sceneReady} 
            onClick={() => setActiveInspection(INSPECTION_DATA.earth)} 
          />
          
          <ResearchShip 
            activated={sceneReady} 
            onClick={() => setActiveInspection(INSPECTION_DATA.ship)}
          />
          <CommercialAircraft 
            activated={sceneReady}
            onClick={() => setActiveInspection(INSPECTION_DATA.aircraft)}
          />
          <LEOSatellite 
            activated={sceneReady} 
            onClick={() => setActiveInspection(INSPECTION_DATA.satellite)}
          />
          <GEOSatellite 
            activated={sceneReady}
          />
          <GroundStation 
            activated={sceneReady}
          />
          
          <NetworkBeams 
            activated={sceneReady} 
            paused={activeInspection !== null} 
            diagnosticsPhase={diagnosticsPhase}
            photonProgress={photonProgress}
          />
          
          <DustParticles />

          <EffectComposer>
            <DepthOfField focusDistance={0.05} focalLength={0.1} bokehScale={2} />
            <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
            <Vignette eskil={false} offset={0.1} darkness={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* ── Cinematic overlays ─────────────────────────────────────────────────── */}
      <ScanlineOverlay />
      <VignetteOverlay />

      {/* ── Scene fade-in ─────────────────────────────────────────────────────── */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none z-30"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.0, ease: 'easeOut' }}
      />

      {/* ── Title intro ────────────────────────────────────────────────────────── */}
      <TitleCard visible={showTitle} />

      {/* ── Contextual Inspection Card ───────────────────────────────────────── */}
      <InspectionCard 
        data={activeInspection} 
        onClose={() => setActiveInspection(null)} 
      />

      {/* ── HUD layer ─────────────────────────────────────────────────────────── */}
      {showHUD && (
        <HUD
          slideIndex={slideIndex}
          totalSlides={totalSlides}
          onNext={onNext}
          onPrev={onPrev}
          showDiagnosticsButton={showDiagnosticsBtn && !activeInspection}
          onRunDiagnostics={handleRunDiagnostics}
        />
      )}

      {/* ── AIRA dialogue ─────────────────────────────────────────────────────── */}
      <AIRAOverlay dialogue={AIRA_DIALOGUE} visible={showAIRA && !activeInspection && diagnosticsPhase === 0} />
    </div>
  );
};

export default Slide01;
