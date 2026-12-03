import React, { useEffect, useState } from 'react';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { Stellar1, type PartId } from '../../shared/Stellar1';
import { SimPanel, ChoiceButton, BigCard, Toast, Gauge, GaugeStrip } from '../../shared/SimUI';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 05 — Body & Brain  ·  spec: slide-05.md
 * Simulation: sort 9 components into BUS or PAYLOAD, then swap the payload.
 * Same clean room, same satellite, same lighting as slide 4 — one continuous scene.
 */

const BEATS = [
  { id: 'split', advance: 'auto' as const, duration: 4500 },
  { id: 'sort', advance: 'interaction' as const },
  { id: 'swap', advance: 'interaction' as const },
  { id: 'settle', advance: 'auto' as const, duration: 5000 },
];

/** Map chip IDs to their corresponding Stellar1 PartId so we can highlight
 *  the actual 3-D component when the user is sorting that chip. */
const CHIP_TO_PART: Record<string, PartId> = {
  panels: 'panelL',
  battery: 'battery',
  computer: 'computer',
  thrusters: 'thrusterCluster',
  structure: 'bus',
  wheels: 'reactionWheels',
  antenna: 'dishHi',
  camera: 'payload',
  electronics: 'payload',
};

const CHIPS: { id: string; icon: string; label: string; bin: 'bus' | 'payload' }[] = [
  { id: 'panels', icon: '🔆', label: 'Solar Panels', bin: 'bus' },
  { id: 'battery', icon: '🔋', label: 'Battery', bin: 'bus' },
  { id: 'computer', icon: '💻', label: 'On-board Computer', bin: 'bus' },
  { id: 'thrusters', icon: '🚀', label: 'Thrusters & Propellant', bin: 'bus' },
  { id: 'structure', icon: '🧱', label: 'Structure & Blanket', bin: 'bus' },
  { id: 'wheels', icon: '🎯', label: 'Reaction Wheels', bin: 'bus' },
  { id: 'antenna', icon: '📡', label: 'Comms Antenna', bin: 'bus' },
  { id: 'camera', icon: '📷', label: 'Imaging Camera', bin: 'payload' },
  { id: 'electronics', icon: '🔬', label: 'Instrument Electronics', bin: 'payload' },
];

const PAYLOADS = [
  { key: 'camera', icon: '📷', label: 'Optical Camera', mission: 'Earth Imaging' },
  { key: 'radiometer', icon: '🌦️', label: 'Weather Radiometer', mission: 'Weather Forecasting' },
  { key: 'transponder', icon: '📡', label: 'Comms Transponder', mission: 'Communications Relay' },
  { key: 'telescope', icon: '🔭', label: 'Space Telescope', mission: 'Astronomy' },
];

function CleanRoom() {
  return (
    <>
      <ambientLight intensity={0.5} color="#dde5f0" />
      <directionalLight position={[0, 8, 4]} intensity={2.2} color="#f4f7fb" castShadow />
      <directionalLight position={[-6, 3, -6]} intensity={0.7} color="#9fc4ff" />
      <hemisphereLight color="#f4f7fb" groundColor="#c8ccd0" intensity={0.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#cfd6e0" roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position={[0, -2.25, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.2, 3.4, 0.3, 48]} />
        <meshStandardMaterial color="#8e97a6" roughness={0.45} metalness={0.6} />
      </mesh>
    </>
  );
}

const Slide05: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [sorted, setSorted] = useState<Record<string, 'bus' | 'payload'>>({});
  const [hovered, setHovered] = useState<'bus' | 'payload' | null>(null);
  const [payload, setPayload] = useState(PAYLOADS[0]);
  const [tried, setTried] = useState<Set<string>>(new Set(['camera']));
  const [toast, setToast] = useState<string | null>(null);

  const sortedCount = Object.keys(sorted).length;
  const nextChip = CHIPS.find((c) => !sorted[c.id]);

  useEffect(() => {
    if (beats.id === 'sort' && sortedCount === CHIPS.length) beats.completeInteraction();
  }, [beats, sortedCount]);

  useEffect(() => {
    if (beats.id === 'swap' && tried.size >= 2) beats.completeInteraction();
  }, [beats, tried]);

  const place = (chip: (typeof CHIPS)[number], bin: 'bus' | 'payload') => {
    if (chip.bin !== bin) {
      sfx.wrong();
      setToast(`${chip.label} belongs in the other half`);
      setTimeout(() => setToast(null), 2200);
      return;
    }
    sfx.correct();
    setSorted((s) => ({ ...s, [chip.id]: bin }));
  };

  const aira =
    beats.id === 'split'
      ? 'One half is the mission. The other half is everything that lets the mission happen.'
      : beats.id === 'sort'
        ? "Notice how much of a satellite isn't the point of the satellite."
        : beats.id === 'swap'
          ? "Watch the bus. It doesn't move when you change the payload."
          : 'That is why engineers build one bus and fly it ten different ways.';

  // All part IDs for partExplode overrides
  const ALL_PART_IDS: PartId[] = [
    'panelL', 'panelR', 'dishHi', 'dishLo', 'antennaOmni', 'payload',
    'radiatorL', 'radiatorR', 'battery', 'computer', 'reactionWheels',
    'propellantTank', 'thrusterCluster', 'starTracker', 'separationRing',
  ];

  // During sort: pop out the current chip's satellite part by giving it a
  // much larger explode factor so it visually separates from the cluster.
  // No foreign glow objects — the part itself moves outward.
  const sortPartExplode = (() => {
    if (beats.id !== 'sort' || !nextChip) return undefined;
    const partId = CHIP_TO_PART[nextChip.id];
    if (!partId || partId === 'bus') return undefined;
    const map: Partial<Record<PartId, number>> = {};
    ALL_PART_IDS.forEach(id => {
      map[id] = id === partId ? 1.4 : 0.25;
    });
    return map;
  })();

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      camera={{ position: [0, 1.2, 8.5], fov: 45 }}
      bloomIntensity={0.35}
      scene={
        <>
          <CleanRoom />
          <Stellar1
            explode={beats.id === 'settle' ? 0 : 0.35}
            partExplode={sortPartExplode}
            section={hovered ?? (beats.id === 'swap' ? 'payload' : 'bus')}
            deploy={1}
            spin={0.08}
            scanning={beats.id === 'settle'}
            scale={1.15}
          />
        </>
      }
      overlay={
        <>
          {beats.id === 'split' && (
            <div className="absolute inset-x-0 top-24 z-30 flex justify-center gap-16 pointer-events-none">
              <div className="text-center">
                <p className="font-orbitron text-3xl font-bold" style={{ color: THEME.cyan }}>
                  BUS
                </p>
                <p className="font-inter text-slate-300 text-sm mt-1">the body — keeps it alive</p>
              </div>
              <div className="text-center">
                <p className="font-orbitron text-3xl font-bold" style={{ color: THEME.amber }}>
                  PAYLOAD
                </p>
                <p className="font-inter text-slate-300 text-sm mt-1">the job it was built for</p>
              </div>
            </div>
          )}

          {beats.id === 'sort' && nextChip && (
            <SimPanel
              title="Bus or Payload?"
              subtitle={`Sort every component. ${sortedCount} of ${CHIPS.length} placed.`}
            >
              <div className="glass rounded-2xl p-5 border-2 border-cyan-500/40 text-center">
                <p className="text-4xl mb-1">{nextChip.icon}</p>
                <p className="font-orbitron text-lg font-bold text-white">{nextChip.label}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ChoiceButton
                  label="BUS"
                  sublabel="Keeps it alive"
                  color={THEME.cyan}
                  onClick={() => place(nextChip, 'bus')}
                />
                <ChoiceButton
                  label="PAYLOAD"
                  sublabel="Does the job"
                  color={THEME.amber}
                  onClick={() => place(nextChip, 'payload')}
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onMouseEnter={() => setHovered('bus')}
                  onMouseLeave={() => setHovered(null)}
                  className="flex-1 font-orbitron text-[11px] text-cyan-300 py-2 rounded-xl border border-cyan-500/30"
                >
                  Highlight bus
                </button>
                <button
                  onMouseEnter={() => setHovered('payload')}
                  onMouseLeave={() => setHovered(null)}
                  className="flex-1 font-orbitron text-[11px] text-amber-300 py-2 rounded-xl border border-amber-500/30"
                >
                  Highlight payload
                </button>
              </div>
            </SimPanel>
          )}

          {beats.id === 'swap' && (
            <SimPanel title="Swap the Payload" subtitle="Same bus. Different mission. Try at least two.">
              {PAYLOADS.map((p) => (
                <ChoiceButton
                  key={p.key}
                  icon={p.icon}
                  label={p.label}
                  sublabel={`Mission: ${p.mission}`}
                  color={THEME.amber}
                  selected={payload.key === p.key}
                  onClick={() => {
                    setPayload(p);
                    setTried((t) => new Set(t).add(p.key));
                    setMissionChoice('payload', p.key);
                    setMissionChoice('payloadLabel', p.label);
                  }}
                />
              ))}
            </SimPanel>
          )}

          {(beats.id === 'sort' || beats.id === 'swap') && (
            <GaugeStrip>
              <Gauge label="Bus parts" value={`${Object.values(sorted).filter((v) => v === 'bus').length} / 7`} color={THEME.cyan} />
              <Gauge label="Payload parts" value={`${Object.values(sorted).filter((v) => v === 'payload').length} / 2`} color={THEME.amber} />
            </GaugeStrip>
          )}

          <Toast text={toast} tone="bad" />

          <BigCard
            visible={beats.id === 'sort' && sortedCount === CHIPS.length}
            eyebrow="The Ratio"
            title="7 parts keep it alive. 2 parts do the job."
            tone="info"
          />

          <BigCard
            visible={beats.id === 'settle'}
            eyebrow="Configuration Locked"
            title={`STELLAR-1 · ${payload.mission}`}
            body={`Payload: ${payload.label}. The bus never changed.`}
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide05;
