import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, ChoiceButton, BigCard, SimSlider, Gauge, GaugeStrip } from '../../shared/SimUI';
import { Hotspot3D, InfoBubble3D } from '../../shared/SimUI';
import { THEME } from '../../shared/theme';
import { getSlideMeta } from '../manifest';

/**
 * Slide 06 — Built in India  ·  spec: slide-06.md
 * Simulation: facility map + Indian satellite timeline scrub.
 */

const BEATS = [
  { id: 'rise', advance: 'auto' as const, duration: 4500 },
  { id: 'markers', advance: 'auto' as const, duration: 4000 },
  { id: 'explore', advance: 'interaction' as const },
  { id: 'timeline', advance: 'interaction' as const },
  { id: 'belongs', advance: 'auto' as const, duration: 5000 },
];

const FACILITIES = [
  {
    key: 'ursc',
    icon: '🏭',
    name: 'URSC · Bengaluru',
    role: 'Design & Assembly',
    fact: 'Where Indian satellites are designed and built.',
    pos: [0.9, 1.2, 3.4] as [number, number, number],
  },
  {
    key: 'lpsc',
    icon: '🔥',
    name: 'LPSC · Valiamala',
    role: 'Propulsion',
    fact: 'Where the engines and thrusters are made and fired.',
    pos: [0.2, 0.6, 3.7] as [number, number, number],
  },
  {
    key: 'shar',
    icon: '🚀',
    name: 'SDSC SHAR · Sriharikota',
    role: 'Launch',
    fact: "India's spaceport — on an island off the Andhra coast, so rockets fly out over the sea.",
    pos: [1.5, 1.0, 3.3] as [number, number, number],
  },
  {
    key: 'istrac',
    icon: '📡',
    name: 'ISTRAC · Bengaluru',
    role: 'Tracking & Operations',
    fact: 'Where satellites are tracked and commanded after launch.',
    pos: [0.6, 1.6, 3.5] as [number, number, number],
  },
];

const TIMELINE = [
  { year: 1975, name: 'Aryabhata', note: "India's first satellite" },
  { year: 1983, name: 'INSAT-1B', note: 'Communications across the country' },
  { year: 1988, name: 'IRS-1A', note: 'Remote sensing of land and crops' },
  { year: 2008, name: 'Chandrayaan-1', note: 'To the Moon — found water' },
  { year: 2013, name: 'Mangalyaan', note: 'To Mars, first attempt' },
  { year: 2018, name: 'NavIC', note: "India's own navigation system" },
  { year: 2024, name: '100+ missions', note: 'And still counting' },
];

/** Dynamic camera controller for Slide 06:
 *  Zooms in on India for facility markers, then zooms out wide (z=25) during the timeline
 *  beat so the user sees all satellites floating in orbit around Earth. */
function Slide06Camera({ beatId }: { beatId: string }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    let pos: [number, number, number] = [1.5, 2.5, 12];
    let tgt: [number, number, number] = [0.8, 0.8, 0];

    if (beatId === 'rise') {
      pos = [1.5, 2.5, 12];
      tgt = [0.6, 0.6, 0];
    } else if (beatId === 'markers' || beatId === 'explore') {
      pos = [1.2, 2.0, 10.5];
      tgt = [0.8, 0.8, 0];
    } else if (beatId === 'timeline') {
      // Zoom out wide to show Earth surrounded by the orbiting satellite fleet
      pos = [0, 5.5, 25];
      tgt = [0, 0, 0];
    } else if (beatId === 'belongs') {
      pos = [0, 3.5, 18];
      tgt = [0, 0, 0];
    }

    gsap.to(camera.position, {
      x: pos[0],
      y: pos[1],
      z: pos[2],
      duration: 2.2,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });

    gsap.to(target.current, {
      x: tgt[0],
      y: tgt[1],
      z: tgt[2],
      duration: 2.2,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });
  }, [beatId, camera]);

  useFrame(() => {
    camera.lookAt(target.current);
  });

  return null;
}

/** Individual satellite orbiting Earth smoothly in 3D space */
function OrbitingSatellite({ index, total }: { index: number; total: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const angleOffset = (index / total) * Math.PI * 2;
  const radius = 6.8 + (index % 3) * 0.8;
  const inclination = (index % 2 === 0 ? 1 : -1) * (0.2 + (index % 4) * 0.15);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const currentAngle = angleOffset + t * 0.15;

    groupRef.current.position.x = Math.cos(currentAngle) * radius;
    groupRef.current.position.z = Math.sin(currentAngle) * radius;
    groupRef.current.position.y = Math.sin(currentAngle * 2 + index) * inclination * 2.0;
    groupRef.current.rotation.y = currentAngle + Math.PI / 2;
  });

  return (
    <group ref={groupRef} scale={0.38}>
      <Stellar1 deploy={1} lod={2} spin={0.3} />
    </group>
  );
}

const Slide06: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const [year, setYear] = useState(1975);

  useEffect(() => {
    if (beats.id === 'explore' && visited.size === FACILITIES.length) beats.completeInteraction();
  }, [beats, visited]);

  useEffect(() => {
    if (beats.id === 'timeline' && year >= 2024) beats.completeInteraction();
  }, [beats, year]);

  const launched = TIMELINE.filter((t) => t.year <= year);
  const latest = launched[launched.length - 1];

  const aira =
    beats.id === 'markers'
      ? 'Everything you just built happens in four different places — all of them in India.'
      : beats.id === 'explore'
        ? active === 'shar'
          ? 'An island on the east coast, so rockets fly out over the sea and not over people.'
          : 'Click each facility. A satellite passes through all four before it flies.'
        : beats.id === 'timeline'
          ? 'Every one of these was somebody’s first day at work.'
          : 'Built. Not yet trusted. That comes next.';

  return (
    <SlideFrame
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      title={meta.title}
      beats={beats}
      onNext={onNext}
      onPrev={onPrev}
      aira={aira}
      camera={{ position: [1.5, 2.5, 12], fov: 44 }}
      scene={
        <>
          <Slide06Camera beatId={beats.id} />
          <OrbitalLightRig sunPosition={[14, 8, 20]} />
          <Starfield count={2500} radius={320} />
          {/* Framed on the Indian subcontinent */}
          <EarthPBR radius={4} rotationSpeed={0.004} initialRotation={-1.35} />

          {beats.index >= 1 &&
            FACILITIES.map((f) => (
              <group key={f.key}>
                <Hotspot3D
                  position={f.pos}
                  label={f.name.split(' · ')[0]}
                  opened={visited.has(f.key)}
                  color={THEME.amber}
                  onClick={() => {
                    setActive(f.key);
                    setVisited((v) => new Set(v).add(f.key));
                  }}
                />
                <InfoBubble3D
                  position={[f.pos[0], f.pos[1] + 1.6, f.pos[2]]}
                  visible={active === f.key}
                  kind={f.role}
                  title={f.name}
                  body={f.fact}
                  color={THEME.amber}
                />
              </group>
            ))}

          {/* Satellites accumulating in orbit as the timeline advances */}
          {beats.id === 'timeline' &&
            launched.map((t, i) => (
              <OrbitingSatellite key={t.year} index={i} total={TIMELINE.length} />
            ))}

          {beats.id === 'belongs' && (
            <group position={[0, 0, 6]} scale={0.7}>
              <Stellar1 deploy={0} spin={0.15} />
            </group>
          )}
        </>
      }
      overlay={
        <>
          {beats.id === 'explore' && (
            <SimPanel title="ISRO Facility Map" subtitle="Visit all four sites a satellite passes through.">
              {FACILITIES.map((f) => (
                <ChoiceButton
                  key={f.key}
                  icon={f.icon}
                  label={f.name}
                  sublabel={f.role}
                  color={THEME.amber}
                  selected={visited.has(f.key)}
                  onClick={() => {
                    setActive(f.key);
                    setVisited((v) => new Set(v).add(f.key));
                  }}
                />
              ))}
            </SimPanel>
          )}

          {beats.id === 'timeline' && (
            <SimPanel title="Indian Satellites" subtitle="Scrub the years through to today.">
              <SimSlider
                label="Year"
                min={1975}
                max={2024}
                value={year}
                format={(v) => String(v)}
                color={THEME.amber}
                onChange={setYear}
              />
              {latest && (
                <div className="glass rounded-2xl p-4 border border-amber-500/30">
                  <p className="font-orbitron text-lg font-bold text-white">
                    {latest.year} · {latest.name}
                  </p>
                  <p className="font-inter text-slate-300 text-sm mt-1">{latest.note}</p>
                </div>
              )}
            </SimPanel>
          )}

          {beats.id === 'timeline' && (
            <GaugeStrip>
              <Gauge label="Year" value={year} color={THEME.amber} />
              <Gauge label="Milestones" value={`${launched.length} / ${TIMELINE.length}`} color={THEME.amber} />
            </GaugeStrip>
          )}

          <BigCard
            visible={beats.id === 'belongs'}
            eyebrow="Built in India"
            title="STELLAR-1 is ready for testing."
            body="Designed, built, fuelled and tracked — all within one country."
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide06;
