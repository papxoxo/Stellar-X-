import React, { useEffect, useState } from 'react';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, ChoiceButton, BigCard, Toast, Gauge, GaugeStrip } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getMissionChoices } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 09 — Daily Life  ·  spec: slide-09.md
 * Simulation: ground station ops. Power is a budget, contact is a short window.
 */

const BEATS = [
  { id: 'orbit', advance: 'auto' as const, duration: 4500 },
  { id: 'cycle', advance: 'auto' as const, duration: 5500 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'ops', advance: 'interaction' as const },
  { id: 'routine', advance: 'auto' as const, duration: 6000 },
];

/** One orbit, compressed. Phase 0..1 → sunlight, target pass, eclipse, sunrise. */
const PHASES = [
  { from: 0.0, to: 0.35, name: 'Sunlight', sun: true },
  { from: 0.35, to: 0.5, name: 'Target Pass', sun: true },
  { from: 0.5, to: 0.68, name: 'Ground Station Pass', sun: true },
  { from: 0.68, to: 1.0, name: 'Eclipse', sun: false },
];

const Slide09: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });
  const choices = getMissionChoices();

  const [phase, setPhase] = useState(0);
  const [power, setPower] = useState(100);
  const [storage, setStorage] = useState(0);
  const [pointed, setPointed] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [downlinking, setDownlinking] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [safeMode, setSafeMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [years, setYears] = useState(1);

  const current = PHASES.find((p) => phase >= p.from && phase < p.to) ?? PHASES[0];
  const inSun = current.sun;
  const inTarget = current.name === 'Target Pass';
  const inPass = current.name === 'Ground Station Pass';

  // Orbit clock
  useEffect(() => {
    if (beats.id !== 'ops' || safeMode) return;
    const id = setInterval(() => setPhase((p) => (p + 0.004) % 1), 60);
    return () => clearInterval(id);
  }, [beats.id, safeMode]);

  // Power / storage model
  useEffect(() => {
    if (beats.id !== 'ops') return;
    const id = setInterval(() => {
      setPower((p) => {
        let next = p + (inSun ? 0.7 : -0.85);
        if (capturing) next -= 0.5;
        if (downlinking) next -= 0.9;
        next = Math.max(0, Math.min(100, next));
        if (next <= 0 && !safeMode) {
          setSafeMode(true);
          sfx.wrong();
          setToast('SAFE MODE — power exhausted. Waiting for sunrise.');
        }
        return next;
      });
      if (capturing && inTarget) setStorage((s) => Math.min(100, s + 2.2));
      if (downlinking && inPass && pointed) setStorage((s) => Math.max(0, s - 3));
    }, 90);
    return () => clearInterval(id);
  }, [beats.id, inSun, capturing, downlinking, inTarget, inPass, pointed, safeMode]);

  // Recovery from safe mode at sunrise
  useEffect(() => {
    if (!safeMode) return;
    const id = setTimeout(() => {
      setSafeMode(false);
      setPower(35);
      setToast('Systems rebooted in sunlight. One orbit lost.');
      setTimeout(() => setToast(null), 2600);
    }, 4000);
    return () => clearTimeout(id);
  }, [safeMode]);

  useEffect(() => {
    if (storage > 30) setCaptured(true);
  }, [storage]);

  useEffect(() => {
    if (captured && storage < 5 && pointed) setDelivered(true);
  }, [captured, storage, pointed]);

  useEffect(() => {
    if (beats.id === 'ops' && delivered && power > 20) {
      sfx.unlock();
      beats.completeInteraction();
    }
  }, [beats, delivered, power]);

  // Time-lapse at the end
  useEffect(() => {
    if (beats.id !== 'routine') return;
    const id = setInterval(() => setYears((y) => Math.min(12, y + 1)), 420);
    return () => clearInterval(id);
  }, [beats.id]);

  const aira =
    beats.id === 'question'
      ? 'It goes around Earth every 90 minutes. How much of that can we actually talk to it?'
      : beats.id === 'ops'
        ? safeMode
          ? "It's not broken. It's asleep, and it will wake in sunlight. But you lost the orbit."
          : !pointed
            ? 'Point the dish before the pass opens, not during.'
            : 'Nine minutes. That is your whole conversation for this orbit.'
        : beats.id === 'routine'
          ? 'Sixty thousand times around. Nothing up there is dramatic for very long.'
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
      airaMode={safeMode ? 'encourage' : 'explain'}
      camera={{ position: [0, 4, 16], fov: 46 }}
      scene={
        <>
          <OrbitalLightRig sunPosition={inSun ? [24, 12, 16] : [-24, -8, -16]} />
          <Starfield count={3600} radius={330} />
          <EarthPBR radius={4.4} rotationSpeed={0.02} />

          <group position={[Math.cos(phase * Math.PI * 2) * 7, 1.2, Math.sin(phase * Math.PI * 2) * 7]} scale={0.55}>
            <Stellar1
              deploy={1}
              spin={0.08}
              scanning={capturing && inTarget}
              wear={beats.id === 'routine' ? (years / 12) * 0.16 : 0}
            />
          </group>

          {/* Ground station marker */}
          <mesh position={[3.2, 1.4, 2.6]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshBasicMaterial color={inPass ? THEME.emerald : THEME.cyan} />
          </mesh>
          <pointLight position={[3.2, 1.4, 2.6]} color={inPass ? THEME.emerald : THEME.cyan} intensity={2} distance={4} />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="HOW LONG CAN WE TALK TO IT?"
            subtitle="Each day. In total."
            size="md"
          />

          {beats.id === 'ops' && (
            <SimPanel title="Ground Station Ops" subtitle={`Orbit phase: ${current.name}`}>
              <ChoiceButton
                icon="📷"
                label={capturing ? 'Payload ARMED' : 'Arm Payload'}
                sublabel={inTarget ? 'Over the target now — capture!' : 'Only works over the target'}
                selected={capturing}
                onClick={() => setCapturing((v) => !v)}
              />
              <ChoiceButton
                icon="📡"
                label={pointed ? 'Antenna LOCKED' : 'Point Antenna'}
                sublabel={pointed ? 'Aligned to ground station' : 'Align before the pass opens'}
                selected={pointed}
                color={THEME.purple}
                onClick={() => {
                  sfx.select();
                  setPointed((v) => !v);
                }}
              />
              <ChoiceButton
                icon="📥"
                label={downlinking ? 'DOWNLINKING' : 'Start Downlink'}
                sublabel={inPass ? (pointed ? 'Window open — send it' : 'Antenna not aligned!') : 'Only during a pass'}
                selected={downlinking}
                color={THEME.emerald}
                onClick={() => setDownlinking((v) => !v)}
              />
            </SimPanel>
          )}

          {beats.id === 'ops' && (
            <GaugeStrip>
              <Gauge label="Power" value={power.toFixed(0)} unit="%" percent={power} warn={power < 20} />
              <Gauge label="Storage" value={storage.toFixed(0)} unit="%" percent={storage} color={THEME.purple} warn={storage > 90} />
              <Gauge label="Phase" value={current.name} color={inSun ? THEME.amber : THEME.purple} />
              <Gauge label="Orbit" value={`${choices.orbitBand}`} color={THEME.cyan} />
            </GaugeStrip>
          )}

          <Toast text={toast} tone={safeMode ? 'bad' : 'good'} />

          <BigCard
            visible={beats.id === 'routine'}
            eyebrow={`Year ${years}`}
            title="12 YEARS. 60,000 ORBITS. THE SAME ROUTINE."
            body="Capture, store, point, downlink, survive the dark. Every ninety minutes."
            tone="info"
          />
        </>
      }
    />
  );
};

export default Slide09;
