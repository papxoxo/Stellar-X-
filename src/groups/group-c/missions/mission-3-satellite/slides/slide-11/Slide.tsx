import React, { useEffect, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, SimSlider, ChoiceButton, BigCard, Gauge, GaugeStrip } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { getMissionChoices, setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 11 — Satellite Graveyard  ·  spec: slide-11.md
 * Simulation: disposal decision (gated by slide 10's leftover fuel) plus the
 * compliance slider that multiplies the choice across every operator.
 */

const BEATS = [
  { id: 'crowd', advance: 'auto' as const, duration: 5500 },
  { id: 'arrive', advance: 'auto' as const, duration: 4000 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'choose', advance: 'interaction' as const },
  { id: 'kessler', advance: 'interaction' as const },
  { id: 'rule', advance: 'auto' as const, duration: 6000 },
];

/** Instanced orbital population — active, dead and debris. */
function Population({ debrisScale }: { debrisScale: number }) {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const count = 900;

  const data = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        r: 5.4 + Math.random() * 7,
        inc: (Math.random() - 0.5) * Math.PI,
        phase: Math.random() * Math.PI * 2,
        speed: 0.05 + Math.random() * 0.16,
        kind: Math.random(),
      })),
    []
  );

  useFrame((s) => {
    if (!ref.current) return;
    const m = new THREE.Matrix4();
    const t = s.clock.getElapsedTime();
    data.forEach((d, i) => {
      const a = d.phase + t * d.speed;
      const visible = d.kind > 0.45 || i < count * (0.25 + debrisScale * 0.75);
      const scale = visible ? (d.kind > 0.7 ? 0.05 : 0.09) : 0;
      m.makeScale(scale, scale, scale);
      m.setPosition(
        Math.cos(a) * d.r,
        Math.sin(a) * Math.sin(d.inc) * d.r * 0.6,
        Math.sin(a) * d.r * Math.cos(d.inc)
      );
      ref.current!.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#c9ccd1" metalness={0.8} roughness={0.4} />
    </instancedMesh>
  );
}

const Slide11: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });
  const choices = getMissionChoices();

  const fuel = choices.fuelAtRetirement ?? 18;
  const canManoeuvre = fuel >= 8;

  const [choice, setChoice] = useState<string | null>(null);
  const [compliance, setCompliance] = useState(50);
  const [seenExtremes, setSeenExtremes] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (compliance <= 5) setSeenExtremes((s) => new Set(s).add('low'));
    if (compliance >= 95) setSeenExtremes((s) => new Set(s).add('high'));
  }, [compliance]);

  useEffect(() => {
    if (beats.id === 'choose' && choice) beats.completeInteraction();
  }, [beats, choice]);

  useEffect(() => {
    if (beats.id === 'kessler' && seenExtremes.size >= 2) beats.completeInteraction();
  }, [beats, seenExtremes]);

  const debrisAtYear50 = Math.round(36000 * (1 + (1 - compliance / 100) * 5.5));

  const aira =
    beats.id === 'crowd'
      ? 'Everything we have ever launched and never brought back is still up here.'
      : beats.id === 'question'
        ? "It's dead, and it's a long way away. Why is it our problem?"
        : beats.id === 'choose'
          ? canManoeuvre
            ? 'It burns up on the way down. That is not a failure — that is the plan working.'
            : "We can't move it. We didn't leave ourselves the fuel."
          : beats.id === 'kessler'
            ? compliance < 20
              ? 'Every one of those fragments is now a bullet aimed at everything else.'
              : 'Drag it to both ends. The difference is fifty years of access to orbit.'
            : 'That is why disposal fuel gets budgeted before launch. Not after.';

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={!canManoeuvre && beats.id === 'choose' ? 'encourage' : 'explain'}
      camera={{ position: [0, 10, 30], fov: 48 }}
      scene={
        <>
          <OrbitalLightRig sunPosition={[22, 12, 16]} />
          <Starfield count={3400} radius={340} />
          <EarthPBR radius={4.2} rotationSpeed={0.012} />
          <Population debrisScale={beats.id === 'kessler' ? 1 - compliance / 100 : 0.35} />

          <group position={[7.4, 1.5, 0]} scale={0.5}>
            <Stellar1 deploy={1} wear={0.9} spin={0.24} />
          </group>
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="IT'S FINISHED. NOW WHAT?"
            subtitle="Nothing in orbit falls down on its own. Not for a very long time."
            size="md"
          />

          {beats.id === 'choose' && (
            <SimPanel title="Disposal Decision" subtitle={`Propellant remaining: ${fuel}%`}>
              <ChoiceButton
                icon="🔥"
                label="Deorbit Burn"
                sublabel="Bring it down and let the atmosphere destroy it"
                disabled={!canManoeuvre}
                disabledReason="Insufficient propellant — STELLAR-1 was retired too late to be moved"
                selected={choice === 'deorbit'}
                onClick={() => {
                  setChoice('deorbit');
                  setMissionChoice('disposal', 'deorbit');
                }}
              />
              <ChoiceButton
                icon="🪦"
                label="Graveyard Orbit"
                sublabel="Move it above everything else and passivate it"
                disabled={!canManoeuvre}
                disabledReason="Insufficient propellant — no manoeuvre is possible"
                selected={choice === 'graveyard'}
                color={THEME.purple}
                onClick={() => {
                  setChoice('graveyard');
                  setMissionChoice('disposal', 'graveyard');
                }}
              />
              <ChoiceButton
                icon="🛑"
                label="Do Nothing"
                sublabel="It stays exactly where it is — for centuries"
                selected={choice === 'nothing'}
                color={THEME.danger}
                onClick={() => {
                  setChoice('nothing');
                  setMissionChoice('disposal', 'nothing');
                }}
              />
            </SimPanel>
          )}

          {beats.id === 'kessler' && (
            <SimPanel
              title="If Every Operator Did What You Did"
              subtitle="Fifty years of orbital population, projected."
            >
              <SimSlider
                label="Operator Compliance"
                min={0}
                max={100}
                value={compliance}
                format={(v) => `${v}%`}
                color={compliance < 50 ? THEME.danger : THEME.emerald}
                onChange={setCompliance}
              />
              <div className="glass rounded-2xl p-4 border border-slate-700/60">
                <p className="font-orbitron text-sm font-bold text-white">
                  Year 50 · {debrisAtYear50.toLocaleString()} tracked objects
                </p>
                <p className="font-inter text-slate-300 text-sm mt-1">
                  {compliance < 20
                    ? 'Cascade begins — whole altitude bands become unusable.'
                    : compliance < 70
                      ? 'Debris grows steadily. Collisions become routine.'
                      : compliance < 95
                        ? 'Population roughly stable.'
                        : 'Population falls — natural decay outpaces additions.'}
                </p>
              </div>
            </SimPanel>
          )}

          {(beats.id === 'crowd' || beats.id === 'arrive' || beats.id === 'kessler') && (
            <GaugeStrip>
              <Gauge label="Active" value="~11,000" color={THEME.emerald} />
              <Gauge label="Dead Satellites" value="~3,000" />
              <Gauge label="Tracked Debris" value="~36,000" color={THEME.danger} warn />
            </GaugeStrip>
          )}

          <BigCard
            visible={beats.id === 'rule'}
            eyebrow="The 25-Year Rule"
            title="A satellite must leave its orbit within 25 years of finishing work."
            body={
              choice === 'nothing' || !canManoeuvre
                ? 'STELLAR-1 will not. It is now part of the problem the next mission has to fly through.'
                : `STELLAR-1 was disposed of by ${choice === 'deorbit' ? 'a controlled deorbit burn' : 'moving to a graveyard orbit'} — the plan working as intended.`
            }
            tone={choice === 'nothing' || !canManoeuvre ? 'bad' : 'good'}
          />
        </>
      }
    />
  );
};

export default Slide11;
