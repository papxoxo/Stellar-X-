import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { SpaceIBL } from './SpaceEnvironment';

/**
 * The shared Canvas + post-processing rig for every Mission 3 slide.
 *
 * Mission 2 re-declares its scene setup inside each slide folder, which is why
 * some of its slides use ACESFilmic tone mapping and others don't — and the
 * ones that don't look visibly flatter. Here there is exactly one rig.
 */

export interface SlideShellProps {
  children: React.ReactNode;
  camera?: { position: [number, number, number]; fov?: number };
  /** Reserved: depth of field, re-enabled once the composer chain is restored. */
  dof?: boolean;
  bloomIntensity?: number;
  bloomThreshold?: number;
  /** Reserved: ambient occlusion, re-enabled once the composer chain is restored. */
  ao?: boolean;
  /** Enable the post-processing chain. */
  post?: boolean;
  vignette?: number;
  ibl?: boolean;
  iblIntensity?: number;
  /** Screen-space overlay content, rendered above the canvas. */
  overlay?: React.ReactNode;
  className?: string;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  children,
  camera = { position: [0, 2, 18], fov: 45 },
  bloomIntensity = 0.55,
  bloomThreshold = 0.72,
  post = true,
  vignette = 0.55,
  ibl = true,
  iblIntensity = 0.55,
  overlay,
  className = '',
}) => {
  return (
    <div className={`relative w-full h-screen overflow-hidden bg-[#020408] ${className}`}>
      <Canvas
        camera={{ position: camera.position, fov: camera.fov ?? 45, near: 0.1, far: 2000 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        shadows
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
        onCreated={(state) => {
          if (import.meta.env.DEV) {
            // Debug handle: inspect the live scene graph from the console.
            (window as unknown as Record<string, unknown>).__m3 = state;
          }
        }}
      >
        <Suspense fallback={null}>
          {ibl && <SpaceIBL intensity={iblIntensity} />}
          {children}

          {/* Effect children must be real effects — passing empty Fragments for
              disabled effects breaks EffectComposer's child inspection, so the
              list is assembled conditionally instead. */}
          {post && (
            <EffectComposer>
              <Bloom
                intensity={bloomIntensity}
                luminanceThreshold={bloomThreshold}
                luminanceSmoothing={0.85}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.15} darkness={vignette} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>

      {/* Screen vignette — sits above the canvas so it survives postprocessing */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 42%, rgba(2,4,8,0.6) 100%)',
        }}
      />

      {/* Faint scanlines, matching Mission 2's slide-01 treatment */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.015]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 3px)',
        }}
      />

      {/* Overlay container elevated above canvas and vignette */}
      <div className="absolute inset-0 z-40 pointer-events-none">{overlay}</div>
    </div>
  );
};

export default SlideShell;
