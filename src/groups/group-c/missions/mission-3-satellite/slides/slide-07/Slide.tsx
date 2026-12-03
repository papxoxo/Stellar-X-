import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { Stellar1 } from '../../shared/Stellar1';
import { SimPanel, ChoiceButton, BigCard, Toast, Gauge, GaugeStrip, SimSlider } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 07 — Testing  ·  spec: slide-07.md
 * Simulation: four test chambers with real, survivable failure states.
 * First gate in the mission that can actually be failed.
 */

const BEATS = [
  { id: 'arrive', advance: 'auto' as const, duration: 3500 },
  { id: 'brief', advance: 'auto' as const, duration: 4500 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'test', advance: 'interaction' as const },
  { id: 'verdict', advance: 'auto' as const, duration: 5000 },
];

interface Test {
  key: string;
  icon: string;
  label: string;
  what: string;
  unit: string;
  min: number;
  max: number;
  safe: number;
  breaks: string;
}

const TESTS: Test[] = [
  { key: 'vibration', icon: '📳', label: 'Vibration', what: 'Rocket shaking during ascent', unit: 'Hz', min: 5, max: 2000, safe: 1400, breaks: 'Solar panel hinge fractured at resonance' },
  { key: 'thermal', icon: '🌡️', label: 'Thermal-Vacuum', what: 'Sun and shadow cycling in vacuum', unit: '°C', min: -150, max: 160, safe: 120, breaks: 'Battery over temperature' },
  { key: 'acoustic', icon: '🔊', label: 'Acoustic', what: 'Sound pressure at liftoff', unit: 'dB', min: 100, max: 160, safe: 145, breaks: 'Dish reflector deformed' },
  { key: 'emi', icon: '⚡', label: 'EMI', what: 'Systems interfering with each other', unit: '%', min: 0, max: 100, safe: 80, breaks: 'Antenna signal lost in self-noise' },
];

function TestHall() {
  return (
    <>
      <ambientLight intensity={0.28} color="#c8ccd0" />
      <directionalLight position={[4, 9, 5]} intensity={1.8} color="#f0f4f8" castShadow />
      <pointLight position={[-5, 3, 3]} intensity={1.4} color="#ff9800" distance={14} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#6b7079" roughness={0.95} metalness={0.05} />
      </mesh>
      {/* Shaker table */}
      <mesh position={[0, -2.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.5, 4]} />
        <meshStandardMaterial color="#4a4f57" roughness={0.5} metalness={0.75} />
      </mesh>
    </>
  );
}

/** Satellite under test — shakes, glows hot, frosts cold. */
function TestSubject({ test, level, running }: { test: Test | null; level: number; running: boolean }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (!ref.current) return;
    if (running && test?.key === 'vibration') {
      const amp = (level / 2000) * 0.09;
      ref.current.position.x = Math.sin(s.clock.elapsedTime * 90) * amp;
      ref.current.position.y = Math.cos(s.clock.elapsedTime * 120) * amp;
    } else {
      ref.current.position.x *= 0.85;
      ref.current.position.y *= 0.85;
    }
  });

  const hot = running && test?.key === 'thermal' && level > 40;
  const cold = running && test?.key === 'thermal' && level < -40;

  return (
    <group ref={ref} position={[0, -0.4, 0]}>
      <Stellar1 deploy={0} spin={running ? 0 : 0.06} scale={1.1} />
      {hot && <pointLight position={[0, 0, 1.6]} color="#ff6b35" intensity={5} distance={5} />}
      {cold && <pointLight position={[0, 0, 1.6]} color="#8fd8ff" intensity={4} distance={5} />}
    </group>
  );
}

const Slide07: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [active, setActive] = useState<Test | null>(null);
  const [level, setLevel] = useState(0);
  const [running, setRunning] = useState(false);
  const [passed, setPassed] = useState<Set<string>>(new Set());
  const [failed, setFailed] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [tone, setTone] = useState<'good' | 'bad'>('good');

  useEffect(() => {
    if (beats.id === 'test' && passed.size === TESTS.length) {
      sfx.unlock();
      setMissionChoice('testsFailed', failed);
      beats.completeInteraction();
    }
  }, [beats, passed, failed]);

  const select = (t: Test) => {
    setActive(t);
    setLevel(Math.round((t.min + t.safe) / 2));
    setRunning(false);
  };

  const run = () => {
    if (!active) return;
    setRunning(true);
    sfx.milestone();
    setTimeout(() => {
      setRunning(false);
      if (level > active.safe) {
        sfx.wrong();
        setFailed((f) => f + 1);
        setTone('bad');
        setToast(`FAILED — ${active.breaks}`);
      } else {
        sfx.correct();
        setPassed((p) => new Set(p).add(active.key));
        setTone('good');
        setToast(`${active.label} PASSED`);
      }
      setTimeout(() => setToast(null), 3000);
    }, 2200);
  };

  const aira =
    beats.id === 'question'
      ? "It has to survive the worst eight minutes of its life before it gets to do anything at all."
      : beats.id === 'test'
        ? failed > 0
          ? 'Good. Finding that here cost us weeks. Finding it up there would have cost the mission.'
          : 'Push each test as hard as you dare — then back off before it breaks.'
        : beats.id === 'verdict'
          ? 'Tested harder than it will ever be used. That is the standard.'
          : undefined;

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      airaMode={failed > 0 ? 'encourage' : 'explain'}
      camera={{ position: [0, 1.2, 8], fov: 45 }}
      bloomIntensity={0.45}
      scene={
        <>
          <TestHall />
          <TestSubject test={active} level={level} running={running} />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHAT COULD DESTROY IT ON THE WAY UP?"
            subtitle="There are no repairs after launch."
            size="md"
          />

          {beats.id === 'test' && (
            <SimPanel title="Test Chamber" subtitle="All four must pass before launch is permitted.">
              {TESTS.map((t) => (
                <ChoiceButton
                  key={t.key}
                  icon={t.icon}
                  label={t.label}
                  sublabel={passed.has(t.key) ? 'PASSED ✓' : t.what}
                  selected={passed.has(t.key) || active?.key === t.key}
                  color={passed.has(t.key) ? THEME.emerald : THEME.cyan}
                  onClick={() => select(t)}
                />
              ))}

              {active && !passed.has(active.key) && (
                <>
                  <SimSlider
                    label={`${active.label} level`}
                    min={active.min}
                    max={active.max}
                    value={level}
                    format={(v) => `${v} ${active.unit}`}
                    color={level > active.safe ? THEME.danger : THEME.cyan}
                    onChange={setLevel}
                  />
                  <button
                    onClick={run}
                    disabled={running}
                    className={`w-full py-3.5 rounded-2xl font-orbitron text-sm font-bold ${
                      running
                        ? 'bg-white/5 text-white/40 cursor-wait'
                        : 'text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 cursor-pointer'
                    }`}
                  >
                    {running ? 'Running test…' : `Run ${active.label} Test`}
                  </button>
                </>
              )}
            </SimPanel>
          )}

          {beats.id === 'test' && (
            <GaugeStrip>
              <Gauge label="Tests Passed" value={`${passed.size} / 4`} percent={(passed.size / 4) * 100} />
              <Gauge label="Failures" value={failed} warn={failed > 0} color={THEME.emerald} />
            </GaugeStrip>
          )}

          <Toast text={toast} tone={tone} />

          <BigCard
            visible={beats.id === 'verdict'}
            eyebrow="Flight Certification Granted"
            title="STELLAR-1 is cleared for launch."
            body={failed > 0 ? `${failed} failure${failed > 1 ? 's' : ''} found and repaired on the ground — exactly where you want them.` : 'Cleared first time, with no failures on record.'}
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide07;
