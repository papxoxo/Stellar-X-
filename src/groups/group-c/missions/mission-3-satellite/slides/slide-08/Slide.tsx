import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, BigCard, Toast, Gauge, GaugeStrip } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getMissionChoices, setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 08 — Launch  ·  spec: slide-08.md
 * Simulation: launch console. Orbit is sideways speed, not height — the
 * velocity gauge climbing faster than altitude is the whole lesson.
 */

const BEATS = [
  { id: 'pad', advance: 'auto' as const, duration: 4500 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'ignite', advance: 'interaction' as const },
  { id: 'deploy', advance: 'auto' as const, duration: 6500 },
  { id: 'alive', advance: 'auto' as const, duration: 5000 },
];

const STEPS = [
  { key: 'ignition', label: 'IGNITION', hint: 'Hold until the hold-downs release' },
  { key: 'stage1', label: 'STAGE 1 SEPARATION', hint: 'Press at first-stage burnout' },
  { key: 'fairing', label: 'FAIRING JETTISON', hint: 'Above 110 km — out of the atmosphere' },
  { key: 'stage2', label: 'STAGE 2 SEPARATION', hint: 'Press at second-stage burnout' },
  { key: 'insertion', label: 'ORBIT INSERTION', hint: 'Burn to orbital velocity' },
];

function LaunchVehicle({ step, t }: { step: number; t: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.position.y = -3 + t * 9;
  });

  const staged = step >= 1;
  const fairingGone = step >= 2;

  return (
    <group ref={ref}>
      {/* Upper stage */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 2.2, 24]} />
        <meshStandardMaterial color="#e8eaed" metalness={0.4} roughness={0.45} />
      </mesh>
      {/* Payload fairing */}
      {!fairingGone && (
        <mesh position={[0, 3.1, 0]} castShadow>
          <coneGeometry args={[0.36, 1.3, 24]} />
          <meshStandardMaterial color="#f4f6f8" metalness={0.3} roughness={0.5} />
        </mesh>
      )}
      {fairingGone && (
        <group position={[0, 3.0, 0]} scale={0.34}>
          <Stellar1 deploy={0} lod={1} />
        </group>
      )}
      {/* First stage */}
      {!staged && (
        <>
          <mesh position={[0, -0.8, 0]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 3.4, 24]} />
            <meshStandardMaterial color="#c9ccd1" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, -2.7, 0]}>
            <coneGeometry args={[0.42, 1.4, 20, 1, true]} />
            <meshBasicMaterial color="#ffb066" transparent opacity={0.9} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[0, -2.6, 0]} color="#ff9d5c" intensity={9} distance={16} />
        </>
      )}
    </group>
  );
}

const Slide08: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });
  const choices = getMissionChoices();

  const [step, setStep] = useState(0);
  const [t, setT] = useState(0);
  const [alt, setAlt] = useState(0);
  const [vel, setVel] = useState(0);
  const [fuel, setFuel] = useState(100);
  const [toast, setToast] = useState<string | null>(null);
  const [accuracy, setAccuracy] = useState(1);

  // Ascent physics (compressed: ~8 real minutes into ~90 seconds)
  useEffect(() => {
    if (beats.id !== 'ignite' || step === 0) return;
    const id = setInterval(() => {
      setT((v) => Math.min(1, v + 0.006));
      setAlt((a) => Math.min(choices.orbitKm, a + choices.orbitKm * 0.008));
      setVel((v) => Math.min(27600, v + 240));
      setFuel((f) => Math.max(0, f - 0.55));
    }, 60);
    return () => clearInterval(id);
  }, [beats.id, step, choices.orbitKm]);

  useEffect(() => {
    if (beats.id === 'ignite' && step >= STEPS.length) {
      const acc = Math.max(0.4, 1 - Math.abs(vel - 27600) / 27600);
      setAccuracy(acc);
      setMissionChoice('insertionAccuracy', acc);
      sfx.unlock();
      beats.completeInteraction();
    }
  }, [beats, step, vel]);

  const doStep = () => {
    const s = STEPS[step];
    if (!s) return;
    sfx.milestone();
    setToast(`${s.label} ✓`);
    setTimeout(() => setToast(null), 2000);
    setStep((v) => v + 1);
  };

  const aira =
    beats.id === 'question'
      ? "The space station is only 400 km up — you could drive that. So why is getting there so hard?"
      : beats.id === 'ignite'
        ? step === 0
          ? 'Watch both gauges when we go. One of them is the real story.'
          : vel > 12000
            ? 'Look at the speed. Orbit is sideways, not up.'
            : 'Worst of the shaking is right here — this is what the vibration test was for.'
        : beats.id === 'deploy'
          ? 'Folded for launch. Opened for work.'
          : "That's a satellite now. Not cargo.";

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={beats.id === 'alive' ? 'celebrate' : 'explain'}
      camera={{ position: [6, 2, 12], fov: 50 }}
      bloomIntensity={1.0}
      scene={
        <>
          <OrbitalLightRig sunPosition={[18, 10, 14]} />
          <Starfield count={3200} radius={320} />

          {(beats.id === 'pad' || beats.id === 'question' || beats.id === 'ignite') && (
            <>
              <LaunchVehicle step={step} t={t} />
              {/* Pad */}
              <mesh position={[0, -3.4, 0]} receiveShadow>
                <cylinderGeometry args={[3, 3.4, 0.5, 32]} />
                <meshStandardMaterial color="#3d434c" roughness={0.9} />
              </mesh>
              <mesh position={[1.6, -1.2, 0]} castShadow>
                <boxGeometry args={[0.3, 4.4, 0.3]} />
                <meshStandardMaterial color="#5a616b" metalness={0.5} roughness={0.6} />
              </mesh>
            </>
          )}

          {(beats.id === 'deploy' || beats.id === 'alive') && (
            <group position={[0, 0.5, 3]} scale={0.9}>
              <Stellar1
                deploy={beats.id === 'deploy' ? Math.min(1, beats.progress * 1.6) : 1}
                spin={0.1}
                scanning={beats.id === 'alive'}
              />
            </group>
          )}

          <EarthPBR
            radius={22}
            position={[0, beats.index >= 3 ? -26 : -25.5, 0]}
            rotationSpeed={0.005}
          />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHAT'S THE HARD PART?"
            subtitle="Going up — or going sideways?"
            size="md"
          />

          {beats.id === 'ignite' && (
            <SimPanel title="Launch Console" subtitle={STEPS[step]?.hint ?? 'Insertion complete'}>
              {STEPS.map((s, i) => (
                <div
                  key={s.key}
                  className={`p-3 rounded-xl border font-orbitron text-sm font-bold ${
                    i < step
                      ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10'
                      : i === step
                        ? 'border-cyan-400 text-cyan-300 bg-cyan-500/15'
                        : 'border-slate-800 text-slate-600'
                  }`}
                >
                  {i < step ? '✓ ' : i === step ? '▶ ' : ''}
                  {s.label}
                </div>
              ))}
              {step < STEPS.length && (
                <button
                  onClick={doStep}
                  className="w-full py-4 rounded-2xl font-orbitron text-base font-bold text-slate-950 bg-gradient-to-r from-orange-400 to-red-500 cursor-pointer shadow-[0_0_30px_rgba(255,107,53,0.4)]"
                >
                  {step === 0 ? 'HOLD FOR IGNITION' : STEPS[step].label}
                </button>
              )}
            </SimPanel>
          )}

          {beats.id === 'ignite' && (
            <GaugeStrip>
              <Gauge label="Altitude" value={Math.round(alt).toLocaleString()} unit="km" />
              <Gauge label="Velocity" value={Math.round(vel).toLocaleString()} unit="km/h" color={THEME.amber} />
              <Gauge label="Propellant" value={fuel.toFixed(0)} unit="%" percent={fuel} warn={fuel < 20} />
              <Gauge label="Target" value={choices.orbitKm.toLocaleString()} unit="km" color={THEME.purple} />
            </GaugeStrip>
          )}

          <Toast text={toast} tone="good" />

          <BigCard
            visible={beats.id === 'deploy'}
            eyebrow="Spacecraft Separation"
            title="SOLAR ARRAY DEPLOYMENT"
            body="The only time in its life the panels unfold."
            tone="good"
          />

          <BigCard
            visible={beats.id === 'alive'}
            eyebrow="First Contact"
            title="STELLAR-1 IS ALIVE."
            body={`Inserted into ${choices.orbitBand} at ${choices.orbitKm.toLocaleString()} km · insertion accuracy ${(accuracy * 100).toFixed(0)}%`}
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide08;
