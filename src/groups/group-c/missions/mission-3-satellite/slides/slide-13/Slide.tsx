import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, ChoiceButton, BigCard, Gauge, GaugeStrip } from '../../shared/SimUI';
import { THEME } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getSlideMeta } from '../manifest';

/**
 * Slide 13 — Mission Control Challenge  ·  spec: slide-13.md
 * Simulation: full design brief under mass / power / cost budgets, then fly it.
 */

const BEATS = [
  { id: 'brief', advance: 'auto' as const, duration: 6000 },
  { id: 'design', advance: 'interaction' as const },
  { id: 'review', advance: 'interaction' as const },
  { id: 'fly', advance: 'auto' as const, duration: 8000 },
  { id: 'debrief', advance: 'trainer' as const },
];

const BRIEFS = [
  {
    id: 'flood',
    title: 'BRIEF 01 — FLOOD WARNING',
    body: 'Kerala needs flood warnings during monsoon. Detect rising water across the whole state, twice daily, and get the data to the district office within one hour.',
    wants: { orbit: 'LEO', payload: 'radar', power: 'medium', revisit: 'twice daily' },
  },
  {
    id: 'fishing',
    title: 'BRIEF 02 — FISHING FLEET',
    body: 'Fishing boats 200 km offshore need weather warnings and a way to call for help. Continuous coverage, low-cost terminals.',
    wants: { orbit: 'GEO', payload: 'transponder', power: 'large', revisit: 'continuous' },
  },
  {
    id: 'crop',
    title: 'BRIEF 03 — CROP HEALTH',
    body: 'Farmers need to know which fields are stressed, field by field, once a week through the growing season.',
    wants: { orbit: 'LEO', payload: 'camera', power: 'medium', revisit: 'weekly' },
  },
];

const ORBITS = [
  { key: 'LEO', label: 'Low Earth Orbit', sub: '~700 km · detailed, fast revisit', mass: 0, cost: 0 },
  { key: 'MEO', label: 'Medium Earth Orbit', sub: '~20,000 km · wide, moderate delay', mass: 40, cost: 25 },
  { key: 'GEO', label: 'Geostationary', sub: '~36,000 km · continuous, high delay', mass: 90, cost: 55 },
];

const PAYLOADS = [
  { key: 'camera', icon: '📷', label: 'Optical Camera', sub: 'Sees detail — daylight and clear skies only', mass: 60, power: 45, cost: 30 },
  { key: 'radar', icon: '📶', label: 'Radar', sub: 'Sees through cloud, day or night', mass: 140, power: 110, cost: 70 },
  { key: 'radiometer', icon: '🌦️', label: 'Radiometer', sub: 'Atmosphere and cloud sounding', mass: 70, power: 55, cost: 35 },
  { key: 'transponder', icon: '📡', label: 'Comms Transponder', sub: 'Relays signals continuously', mass: 80, power: 90, cost: 40 },
];

const POWERS = [
  { key: 'small', label: 'Small Arrays', sub: '60 W', watts: 60, mass: 20, cost: 10 },
  { key: 'medium', label: 'Medium Arrays', sub: '140 W', watts: 140, mass: 45, cost: 25 },
  { key: 'large', label: 'Large Arrays', sub: '260 W', watts: 260, mass: 85, cost: 45 },
];

const FUELS = [
  { key: 'min', label: 'Minimum Propellant', sub: 'Short life, no disposal reserve', mass: 25, cost: 8, responsible: 0 },
  { key: 'nominal', label: 'Nominal Propellant', sub: 'Full life plus disposal', mass: 55, cost: 18, responsible: 25 },
  { key: 'generous', label: 'Generous Propellant', sub: 'Extended life plus disposal', mass: 90, cost: 30, responsible: 25 },
];

const MAX = { mass: 300, power: 260, cost: 120 };

/** Thruster plume flame effect when the main engine ignites */
function ThrusterBurn({ active }: { active: boolean }) {
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!flameRef.current || !active) return;
    const t = state.clock.getElapsedTime();
    flameRef.current.scale.set(
      1 + Math.sin(t * 40) * 0.15,
      1 + Math.cos(t * 30) * 0.25,
      1 + Math.sin(t * 35) * 0.15
    );
  });

  if (!active) return null;

  return (
    <group position={[0, -1.4, 0]}>
      {/* Flame Cone */}
      <mesh ref={flameRef} rotation={[Math.PI, 0, 0]} position={[0, -0.6, 0]}>
        <coneGeometry args={[0.38, 1.5, 16, 1, true]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.88} side={THREE.DoubleSide} />
      </mesh>
      {/* Inner Core Flame */}
      <mesh rotation={[Math.PI, 0, 0]} position={[0, -0.4, 0]}>
        <coneGeometry args={[0.2, 0.9, 16, 1, true]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.95} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright Thrust Light */}
      <pointLight color="#ff6600" intensity={8} distance={6} />
    </group>
  );
}

/** Satellite rig handling orbit transfer elevation burn and payload scanning */
function FlySatelliteRig({
  orbitKey,
  progress,
  isFly,
  powerKey,
}: {
  orbitKey: string;
  progress: number;
  isFly: boolean;
  powerKey: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetY = orbitKey === 'GEO' ? 2.8 : orbitKey === 'MEO' ? 1.6 : 0.6;
  const targetZ = orbitKey === 'GEO' ? -1.8 : orbitKey === 'MEO' ? -0.8 : 0.4;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (isFly) {
      // Orbit transfer movement during thruster burn
      const burnFactor = Math.min(1, progress * 1.5);
      const eased = Math.sin((burnFactor * Math.PI) / 2);

      groupRef.current.position.y = eased * targetY;
      groupRef.current.position.z = eased * targetZ;
      groupRef.current.rotation.y = t * 0.12 + eased * 0.3;
      groupRef.current.rotation.x = (1 - Math.min(1, progress * 2.2)) * 0.22;
    } else {
      groupRef.current.position.set(0, 0, 0);
      groupRef.current.rotation.set(0, t * 0.1, 0);
    }
  });

  const scale = powerKey === 'large' ? 1.2 : powerKey === 'medium' ? 1.0 : 0.85;
  const isBurning = isFly && progress > 0.02 && progress < 0.45;
  const isScanning = isFly && progress >= 0.45;

  return (
    <group ref={groupRef}>
      <Stellar1
        deploy={1}
        spin={0}
        scanning={isScanning}
        wear={isFly ? progress * 0.4 : 0}
        scale={scale}
      />
      <ThrusterBurn active={isBurning} />
    </group>
  );
}

const Slide13: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const brief = useMemo(() => BRIEFS[Math.floor(Math.random() * BRIEFS.length)], []);

  const [orbit, setOrbit] = useState(ORBITS[0]);
  const [payload, setPayload] = useState(PAYLOADS[0]);
  const [power, setPower] = useState(POWERS[1]);
  const [fuel, setFuel] = useState(FUELS[1]);
  const [submitted, setSubmitted] = useState(false);

  const massUsed = 80 + orbit.mass + payload.mass + power.mass + fuel.mass;
  const powerUsed = payload.power;
  const costUsed = 20 + orbit.cost + payload.cost + power.cost + fuel.cost;

  const overBudget = massUsed > MAX.mass || powerUsed > power.watts || costUsed > MAX.cost;

  const checks = [
    { label: 'Orbit suits the requirement', pass: orbit.key === brief.wants.orbit },
    { label: 'Payload can actually see it', pass: payload.key === brief.wants.payload },
    { label: 'Power supports the payload', pass: power.watts >= payload.power },
    { label: 'Disposal was planned for', pass: fuel.responsible > 0 },
  ];
  const passCount = checks.filter((c) => c.pass).length;

  useEffect(() => {
    if (beats.id === 'design' && submitted) beats.completeInteraction();
  }, [beats, submitted]);

  useEffect(() => {
    if (beats.id === 'review' && submitted && passCount >= 3) {
      sfx.unlock();
      beats.completeInteraction();
    }
  }, [beats, submitted, passCount]);

  const score = {
    fitness: passCount * 6,
    efficiency: Math.max(0, 25 - Math.round(((massUsed / MAX.mass) * 25 - 12))),
    lifetime: fuel.key === 'generous' ? 25 : fuel.key === 'nominal' ? 20 : 8,
    responsibility: fuel.responsible,
  };
  const total = score.fitness + score.efficiency + score.lifetime + score.responsibility;
  const rank = total >= 85 ? 'Flight Director' : total >= 65 ? 'Systems Engineer' : 'Trainee';

  const aira =
    beats.id === 'brief'
      ? 'Real brief. Real constraints. Your call.'
      : beats.id === 'design'
        ? overBudget
          ? 'You can have it. Something else has to go.'
          : 'Three budgets, four decisions. Every one takes from the others.'
        : beats.id === 'review'
          ? passCount < 4
            ? "It's a good satellite. It's just not the satellite they asked for."
            : 'That design meets every requirement. Fly it.'
          : beats.id === 'debrief'
            ? "That's what the job is. Now you've done it."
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
      airaMode={beats.id === 'debrief' ? 'celebrate' : 'explain'}
      camera={{ position: [0, 1.5, 8], fov: 45 }}
      scene={
        <>
          <OrbitalLightRig sunPosition={[18, 10, 14]} />
          <Starfield count={3000} radius={320} />
          <EarthPBR radius={14} position={[0, -17, -10]} rotationSpeed={0.008} />
          <FlySatelliteRig
            orbitKey={orbit.key}
            progress={beats.progress}
            isFly={beats.id === 'fly'}
            powerKey={power.key}
          />
        </>
      }
      overlay={
        <>
          {beats.id === 'fly' && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
              <div className="glass-strong rounded-2xl px-6 py-3 border border-cyan-400/40 text-center flex items-center gap-6 shadow-[0_0_30px_rgba(0,212,255,0.25)]">
                <div>
                  <p className="font-orbitron text-[9px] text-cyan-400 font-bold uppercase tracking-wider">Phase</p>
                  <p className="font-orbitron text-sm font-bold text-white">
                    {beats.progress < 0.45 ? '🔥 Thruster Ignition & Orbit Burn' : '📡 Operations & Sensor Sweep'}
                  </p>
                </div>
                <div className="h-6 w-px bg-slate-700" />
                <div>
                  <p className="font-orbitron text-[9px] text-cyan-400 font-bold uppercase tracking-wider">Target Orbit</p>
                  <p className="font-orbitron text-sm font-bold text-amber-300">{orbit.label}</p>
                </div>
                <div className="h-6 w-px bg-slate-700" />
                <div>
                  <p className="font-orbitron text-[9px] text-cyan-400 font-bold uppercase tracking-wider">Payload Status</p>
                  <p className="font-orbitron text-sm font-bold text-emerald-400">
                    {beats.progress < 0.45 ? 'STOWED' : 'ACTIVE ONLINE'}
                  </p>
                </div>
              </div>
            </div>
          )}
          <BigCard
            visible={beats.id === 'brief'}
            eyebrow="Mission Control Challenge"
            title={brief.title}
            body={brief.body}
            tone="info"
          />

          {(beats.id === 'design' || beats.id === 'review') && (
            <SimPanel title="Satellite Configurator" subtitle={brief.title} side="left" width="w-[28rem]">
              <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-widest">Orbit</p>
              {ORBITS.map((o) => (
                <ChoiceButton key={o.key} label={o.label} sublabel={o.sub} selected={orbit.key === o.key} onClick={() => setOrbit(o)} />
              ))}
              <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-widest pt-2">Payload</p>
              {PAYLOADS.map((p) => (
                <ChoiceButton key={p.key} icon={p.icon} label={p.label} sublabel={p.sub} color={THEME.amber} selected={payload.key === p.key} onClick={() => setPayload(p)} />
              ))}
              <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-widest pt-2">Power</p>
              {POWERS.map((p) => (
                <ChoiceButton key={p.key} label={p.label} sublabel={p.sub} color={THEME.emerald} selected={power.key === p.key} onClick={() => setPower(p)} />
              ))}
              <p className="font-orbitron text-[10px] text-slate-400 uppercase tracking-widest pt-2">Propellant</p>
              {FUELS.map((f) => (
                <ChoiceButton key={f.key} label={f.label} sublabel={f.sub} color={THEME.purple} selected={fuel.key === f.key} onClick={() => setFuel(f)} />
              ))}

              <button
                disabled={overBudget}
                onClick={() => {
                  if (overBudget) return;
                  sfx.select();
                  setSubmitted(true);
                  if (beats.id === 'review' || submitted) {
                    sfx.unlock();
                    beats.completeInteraction();
                  } else if (beats.id === 'design') {
                    beats.completeInteraction();
                  }
                }}
                className={`w-full py-3.5 rounded-2xl font-orbitron text-sm font-bold mt-2 cursor-pointer ${
                  overBudget
                    ? 'bg-white/5 border border-red-500/40 text-red-400 cursor-not-allowed'
                    : 'text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-[0_0_20px_rgba(0,212,255,0.4)]'
                }`}
              >
                {overBudget ? 'Over budget — rebalance' : beats.id === 'review' || submitted ? 'Fly it →' : 'Submit for Review'}
              </button>
            </SimPanel>
          )}

          {submitted && (beats.id === 'review' || beats.id === 'design') && (
            <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 w-[22rem] pointer-events-none">
              <div className="glass-strong rounded-3xl p-6 border border-cyan-500/30">
                <p className="font-orbitron text-[11px] text-cyan-400 tracking-[0.3em] uppercase font-bold mb-3">
                  Design Review — {passCount}/4
                </p>
                {checks.map((c) => (
                  <p key={c.label} className={`font-inter text-sm py-1.5 ${c.pass ? 'text-emerald-400' : 'text-red-400'}`}>
                    {c.pass ? '✓' : '✗'} {c.label}
                  </p>
                ))}
              </div>
            </div>
          )}

          {(beats.id === 'design' || beats.id === 'review') && (
            <GaugeStrip>
              <Gauge label="Mass" value={massUsed} unit={`/ ${MAX.mass} kg`} percent={(massUsed / MAX.mass) * 100} warn={massUsed > MAX.mass} />
              <Gauge label="Power draw" value={powerUsed} unit={`/ ${power.watts} W`} percent={(powerUsed / power.watts) * 100} warn={powerUsed > power.watts} color={THEME.emerald} />
              <Gauge label="Cost" value={costUsed} unit={`/ ${MAX.cost}`} percent={(costUsed / MAX.cost) * 100} warn={costUsed > MAX.cost} color={THEME.amber} />
            </GaugeStrip>
          )}

          <BigCard
            visible={beats.id === 'debrief'}
            eyebrow={`${total} / 100 — ${rank}`}
            title="Mission Control Challenge Complete"
            tone={total >= 65 ? 'good' : 'info'}
          >
            <div className="grid grid-cols-2 gap-3 text-left">
              {[
                ['Fitness for purpose', `${score.fitness}/25`],
                ['Efficiency', `${score.efficiency}/25`],
                ['Lifetime', `${score.lifetime}/25`],
                ['Responsibility', `${score.responsibility}/25`],
              ].map(([k, v]) => (
                <div key={k} className="glass rounded-xl px-3 py-2 border border-slate-700/60">
                  <p className="font-orbitron text-[9px] text-slate-400 uppercase tracking-wider">{k}</p>
                  <p className="font-orbitron text-lg font-bold" style={{ color: THEME.cyan }}>{v}</p>
                </div>
              ))}
            </div>
          </BigCard>
        </>
      }
    />
  );
};

export default Slide13;
