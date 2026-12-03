import React, { useEffect, useState } from 'react';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, BigCard, Toast, Gauge, GaugeStrip } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getMissionChoices } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 12 — Complete Life Cycle  ·  spec: slide-12.md
 * Simulation: reassemble the eleven stages in causal order, then run the
 * whole life as one continuous animation of a single Stellar1 instance.
 */

const BEATS = [
  { id: 'gather', advance: 'auto' as const, duration: 5000 },
  { id: 'task', advance: 'auto' as const, duration: 3500 },
  { id: 'assemble', advance: 'interaction' as const },
  { id: 'run', advance: 'auto' as const, duration: 13000 },
  { id: 'reflect', advance: 'trainer' as const },
];

const STAGES = [
  { id: 'design', icon: '📐', label: 'Design & Assembly', why: '' },
  { id: 'split', icon: '🧠', label: 'Bus & Payload', why: '' },
  { id: 'india', icon: '🇮🇳', label: 'Built in India', why: '' },
  { id: 'vibration', icon: '📳', label: 'Vibration Test', why: "We can't test it once it's up there." },
  { id: 'thermal', icon: '🌡️', label: 'Thermal Test', why: "We can't test it once it's up there." },
  { id: 'pad', icon: '🗼', label: 'On the Pad', why: '' },
  { id: 'ascent', icon: '🔥', label: 'Ascent', why: '' },
  { id: 'deploy', icon: '🔆', label: 'Deployment', why: "The panels can't unfold inside the rocket." },
  { id: 'ops', icon: '📡', label: 'Operations', why: '' },
  { id: 'age', icon: '⏳', label: 'Ageing', why: '' },
  { id: 'dispose', icon: '🪦', label: 'Disposal', why: 'We retire it when it stops being useful.' },
];

const Slide12: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });
  const choices = getMissionChoices();

  const [placed, setPlaced] = useState<string[]>([]);
  const [pool, setPool] = useState(() => [...STAGES].sort(() => Math.random() - 0.5));
  const [toast, setToast] = useState<string | null>(null);
  const [tone, setTone] = useState<'good' | 'bad'>('good');

  useEffect(() => {
    if (beats.id === 'assemble' && placed.length === STAGES.length) {
      sfx.unlock();
      beats.completeInteraction();
    }
  }, [beats, placed]);

  const tryPlace = (id: string) => {
    const expected = STAGES[placed.length];
    if (expected.id !== id) {
      const stage = STAGES.find((s) => s.id === id)!;
      sfx.wrong();
      setTone('bad');
      setToast(stage.why || 'Think about what has to be true before that can happen.');
      setTimeout(() => setToast(null), 2800);
      return;
    }
    sfx.correct();
    setTone('good');
    setPlaced((p) => [...p, id]);
    setPool((p) => p.filter((s) => s.id !== id));
  };

  // During the run beat, animate the satellite through its whole life
  const p = beats.id === 'run' ? beats.progress : 0;
  const runDeploy = p < 0.35 ? 0 : Math.min(1, (p - 0.35) / 0.15);
  const runExplode = p < 0.2 ? 0.7 - p * 3.5 : 0;
  const runWear = p > 0.6 ? Math.min(1, (p - 0.6) / 0.4) : 0;

  const aira =
    beats.id === 'task'
      ? 'Eleven moments. You were there for all of them.'
      : beats.id === 'assemble'
        ? 'Sequence is causal, not arbitrary. Each stage exists because of the one before it.'
        : beats.id === 'run'
          ? 'Design to disposal. Every satellite ever flown has followed this same shape.'
          : 'And every one of those was your call.';

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={beats.id === 'reflect' ? 'celebrate' : 'explain'}
      camera={{ position: [0, 1, 7.5], fov: 44 }}
      bloomIntensity={0.5}
      scene={
        <>
          <OrbitalLightRig sunPosition={[16, 10, 12]} />
          <Starfield count={2800} radius={320} />
          <Stellar1
            deploy={beats.id === 'run' ? runDeploy : 1}
            explode={beats.id === 'run' ? runExplode : beats.index < 2 ? 0.35 : 0}
            wear={beats.id === 'run' ? runWear : beats.id === 'reflect' ? 0.85 : 0}
            spin={0.12}
            scale={1.05}
          />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'task'}
            title="THE LIFE OF A SATELLITE"
            subtitle="Put it back in order."
            size="md"
          />

          {beats.id === 'assemble' && (
            <SimPanel
              title="Rebuild the Life Cycle"
              subtitle={`Place the next stage in order. ${placed.length} of ${STAGES.length} done.`}
              width="w-[28rem]"
            >
              <div className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
                {pool.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => tryPlace(s.id)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-cyan-950/30 transition-all text-left group"
                  >
                    <span className="text-xl shrink-0">{s.icon}</span>
                    <span className="flex-1 min-w-0 font-orbitron text-xs font-bold text-white group-hover:text-cyan-300">
                      {s.label}
                    </span>
                    <span className="text-xs text-slate-500 group-hover:text-cyan-400">Select →</span>
                  </button>
                ))}
              </div>
            </SimPanel>
          )}

          {beats.id === 'assemble' && (
            <div className="absolute left-8 top-1/2 -translate-y-1/2 z-30 w-64 pointer-events-none">
              <div className="glass-strong rounded-3xl p-5 border border-emerald-500/30">
                <p className="font-orbitron text-[11px] text-emerald-400 tracking-[0.3em] uppercase font-bold mb-3">
                  Timeline
                </p>
                <ol className="space-y-1.5">
                  {STAGES.map((s, i) => (
                    <li
                      key={s.id}
                      className={`font-orbitron text-xs ${
                        placed[i] ? 'text-white' : 'text-slate-600'
                      }`}
                    >
                      {i + 1}. {placed[i] ? `${s.icon} ${s.label}` : '—'}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {beats.id === 'assemble' && (
            <GaugeStrip>
              <Gauge
                label="Stages Placed"
                value={`${placed.length} / ${STAGES.length}`}
                percent={(placed.length / STAGES.length) * 100}
              />
            </GaugeStrip>
          )}

          <Toast text={toast} tone={tone} />

          {beats.id === 'run' && (
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
              <p className="font-orbitron text-2xl font-bold text-white tracking-[0.3em]">
                {p < 0.15
                  ? 'DESIGN'
                  : p < 0.3
                    ? 'BUILD'
                    : p < 0.4
                      ? 'TEST'
                      : p < 0.5
                        ? 'LAUNCH'
                        : p < 0.6
                          ? 'DEPLOY'
                          : p < 0.75
                            ? 'OPERATE'
                            : p < 0.9
                              ? 'AGE'
                              : 'DISPOSE'}
              </p>
            </div>
          )}

          <BigCard
            visible={beats.id === 'reflect'}
            eyebrow="Your STELLAR-1"
            title="One satellite. Six decisions. All yours."
            tone="good"
          >
            <div className="grid grid-cols-2 gap-3 text-left">
              {[
                ['Orbit', `${choices.orbitBand} · ${choices.orbitKm.toLocaleString()} km`],
                ['Payload', choices.payloadLabel],
                ['Tests failed', String(choices.testsFailed)],
                ['Insertion', `${Math.round(choices.insertionAccuracy * 100)}%`],
                ['Retired', `Year ${choices.retirementYear}`],
                ['Disposal', choices.disposal],
              ].map(([k, v]) => (
                <div key={k} className="glass rounded-xl px-3 py-2 border border-slate-700/60">
                  <p className="font-orbitron text-[9px] text-slate-400 uppercase tracking-wider">{k}</p>
                  <p className="font-orbitron text-sm font-bold" style={{ color: THEME.cyan }}>
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </BigCard>
        </>
      }
    />
  );
};

export default Slide12;
