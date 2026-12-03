import React from 'react';
import AIRAAssistant from '../../../../../frontend/components/AIRAAssistant';
import { SlideShell } from './SlideShell';
import { SlideChrome } from './ui';
import { useAira, type AiraMode } from './aira';
import type { BeatSequenceApi } from './useBeatSequence';

/**
 * Standard frame for every Mission 3 slide.
 *
 * Wraps the shared Canvas rig, the beat chrome, and the real Mission 1 AIRA
 * avatar (<AIRAAssistant/> driven through the game store) so no slide has to
 * re-implement any of it.
 */
export const SlideFrame: React.FC<{
  slideIndex: number;
  totalSlides: number;
  title: string;
  beats: BeatSequenceApi;
  onNext: () => void;
  onPrev: () => void;
  aira?: string;
  airaMode?: AiraMode;
  camera?: { position: [number, number, number]; fov?: number };
  hideChrome?: boolean;
  advanceLabel?: string;
  bloomIntensity?: number;
  scene: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({
  slideIndex,
  totalSlides,
  title,
  beats,
  onNext,
  onPrev,
  aira,
  airaMode = 'explain',
  camera,
  hideChrome,
  advanceLabel,
  bloomIntensity = 0.55,
  scene,
  overlay,
}) => {
  useAira(aira, airaMode);

  return (
    <SlideShell
      camera={camera}
      bloomIntensity={bloomIntensity}
      overlay={
        <>
          {overlay}
          <SlideChrome
            slideIndex={slideIndex}
            totalSlides={totalSlides}
            title={title}
            beats={beats}
            onNext={onNext}
            onPrev={onPrev}
            hidden={hideChrome}
            advanceLabel={advanceLabel}
          />
          {/* Mission 1's AIRA avatar — same component, same bubble, same voice */}
          <AIRAAssistant />
        </>
      }
    >
      {scene}
    </SlideShell>
  );
};

export default SlideFrame;
