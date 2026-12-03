import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SlideProps } from '../types';
import { SlideShell } from '../../shared/SlideShell';
import AIRAAssistant from '../../../../../../frontend/components/AIRAAssistant';
import { useAira } from '../../shared/aira';
import {
  SlideChrome,
  TitleCard,
  IdMarker,
  MissionControlLine,
  InteractionPrompt,
} from '../../shared/ui';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { THEME } from '../../shared/theme';
import { SLIDE_01_BEATS } from './beats';
import { Scene, type ObjectKey } from './components/Scene';
import { getSlideMeta } from '../manifest';

/**
 * Slide 01 — Meet STELLAR-1
 * Specification: slide-01.md
 *
 * "Don't make Slide 1 look like a presentation slide. Make it look like the
 * opening shot of a space documentary."
 */

const AIRA_BY_BEAT: Record<string, string> = {
  question: 'Before we answer that — what do you think?',
  explore: "Two of these are satellites. One of them isn't. Keep looking.",
  hook: 'Every machine we send up there is sent for a reason.',
};

const Slide01: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);

  const [opened, setOpened] = useState<Record<ObjectKey, boolean>>({
    moon: false,
    earth: false,
    stellar1: false,
  });
  const [moonPhase, setMoonPhase] = useState(0.4);
  const [hookLine, setHookLine] = useState(0);

  const beats = useBeatSequence(SLIDE_01_BEATS, { onComplete: onNext, onPrev });

  const openedCount = Object.values(opened).filter(Boolean).length;

  // Interaction success: all three objects inspected
  useEffect(() => {
    if (beats.id === 'explore' && openedCount === 3) {
      beats.completeInteraction();
    }
  }, [beats, openedCount]);

  // Reset exploration when the beat is replayed for a second class
  useEffect(() => {
    if (beats.id !== 'explore') return;
    // no-op: state persists within a run; `R` replays the beat visually
  }, [beats.id]);

  const handleOpen = useCallback((key: ObjectKey) => {
    setOpened((prev) => {
      if (prev[key]) {
        // Re-clicking replays the object's motion rather than doing nothing
        if (key === 'moon') setMoonPhase((p) => p + 0.9);
        return prev;
      }
      if (key === 'moon') setMoonPhase((p) => p + 0.9);
      return { ...prev, [key]: true };
    });
  }, []);

  // The two-part Mission Control hook, with a beat of silence between the lines
  useEffect(() => {
    if (beats.id !== 'hook') {
      setHookLine(0);
      return;
    }
    setHookLine(1);
    const t = setTimeout(() => setHookLine(2), 3400);
    return () => clearTimeout(t);
  }, [beats.id]);

  const chromeHidden = beats.id === 'earth-wide' || beats.id === 'satellite-enters';

  const dofActive = beats.id === 'identify' || beats.id === 'hook';

  const airaText = AIRA_BY_BEAT[beats.id];
  const showAira = Boolean(airaText) && !(beats.id === 'explore' && openedCount === 0);

  useAira(showAira ? airaText : undefined, 'explain');

  const overlay = useMemo(
    () => (
      <>
        {/* ── Identification marker (B2) ─────────────────────────────── */}
        <div className="absolute left-[54%] top-[46%] z-30">
          <IdMarker
            visible={beats.id === 'identify'}
            label="STELLAR-1"
            sublabel="Mission Satellite"
          />
        </div>

        {/* ── The first question (B3) ────────────────────────────────── */}
        <TitleCard
          visible={beats.id === 'question'}
          title="WHAT IS A SATELLITE?"
          subtitle="And why do we send them into space?"
          position="center"
          size="lg"
        />

        {/* ── Exploration prompt (B4) ────────────────────────────────── */}
        <InteractionPrompt
          visible={beats.id === 'explore'}
          text="Click each object to inspect it"
          progress={`${openedCount} / 3`}
        />

        {/* ── Concept reveal (B5) ────────────────────────────────────── */}
        <AnimatePresence>
          {beats.id === 'reveal' && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none px-8"
            >
              <div className="glass-strong rounded-3xl px-8 py-7 border border-cyan-500/25 max-w-2xl text-center">
                <div className="flex items-center justify-center gap-3 mb-5">
                  <span className="font-orbitron text-white text-lg font-bold tracking-[0.3em]">
                    EARTH
                  </span>
                  <motion.span
                    className="font-orbitron text-cyan-400 text-lg"
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    ↓
                  </motion.span>
                  <span className="font-orbitron text-cyan-300 text-lg font-bold tracking-[0.3em]">
                    SATELLITE
                  </span>
                </div>

                <p className="font-inter text-white text-lg md:text-xl leading-relaxed font-light mb-6">
                  A satellite is an object that travels around another object in space.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 }}
                    className="glass rounded-2xl px-4 py-3 border border-slate-600/30"
                  >
                    <p className="font-orbitron text-[9px] text-slate-400 tracking-[0.25em] uppercase font-bold mb-1">
                      Natural Satellite
                    </p>
                    <p className="font-orbitron text-white text-base font-bold">Moon</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.25 }}
                    className="glass rounded-2xl px-4 py-3 border"
                    style={{ borderColor: `${THEME.cyan}44` }}
                  >
                    <p
                      className="font-orbitron text-[9px] tracking-[0.25em] uppercase font-bold mb-1"
                      style={{ color: THEME.cyan }}
                    >
                      Artificial Satellite
                    </p>
                    <p className="font-orbitron text-white text-base font-bold">
                      Human-made spacecraft
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── The "wait…" moment (B6) ────────────────────────────────── */}
        <div className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 z-30">
          <MissionControlLine
            visible={beats.id === 'hook' && hookLine >= 1}
            text={
              hookLine >= 2
                ? 'It has a job to do.'
                : "But STELLAR-1 isn't in space just to travel around Earth…"
            }
          />
        </div>

        {/* ── Final transition (B7) ──────────────────────────────────── */}
        <TitleCard
          visible={beats.id === 'zoom-out'}
          title="Every Satellite Has a Mission."
          subtitle="But what is STELLAR-1's job?"
          position="center"
          size="md"
        />

        {/* AIRA — the shared avatar is the only AIRA surface; its bubble text
            comes from the game store via useAira() above. */}
        <AIRAAssistant />

        {/* Chrome */}
        <SlideChrome
          slideIndex={slideIndex}
          totalSlides={totalSlides}
          title={meta.title}
          beats={beats}
          onNext={onNext}
          onPrev={onPrev}
          hidden={chromeHidden}
          advanceLabel={beats.id === 'question' ? 'Reveal →' : undefined}
        />
      </>
    ),
    [beats, openedCount, hookLine, meta.title, slideIndex, totalSlides, onNext, onPrev]
  );

  return (
    <SlideShell
      camera={{ position: [0, 2.2, 17], fov: 45 }}
      dof={dofActive}
      bloomIntensity={0.5}
      bloomThreshold={0.75}
      ao
      vignette={0.55}
      overlay={overlay}
    >
      <Scene beatId={beats.id} opened={opened} onOpen={handleOpen} moonPhase={moonPhase} />
    </SlideShell>
  );
};

export default Slide01;
