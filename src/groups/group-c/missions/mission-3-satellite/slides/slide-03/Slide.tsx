import React, { useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, SimSlider, Gauge, GaugeStrip, BigCard, ChoiceButton } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { SERVICE_COLORS } from '../../shared/theme';
import { setMissionChoice } from '../../shared/missionChoices';
import { getSlideMeta } from '../manifest';

/**
 * Slide 03 — Satellite Family  ·  spec: slide-03.md
 * Simulation: Orbit dial — altitude is a trade, not a ranking.
 */

const BEATS = [
  { id: 'shells', advance: 'auto' as const, duration: 5000 },
  { id: 'family', advance: 'auto' as const, duration: 5500 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'orbit-dial', advance: 'interaction' as const },
  { id: 'confirm', advance: 'auto' as const, duration: 5000 },
];

const R_EARTH = 4;
/** Maps altitude in km to scene radius. Compressed so GEO stays in frame. */
function altToRadius(km: number) {
  return R_EARTH + 1.1 + Math.pow(km / 36000, 0.55) * 12;
}
function orbitalPeriodMin(km: number) {
  const r = 6371 + km;
  return 2 * Math.PI * Math.sqrt((r * 1000) ** 3 / 3.986e14) / 60;
}
function groundSpeed(km: number) {
  const r = 6371 + km;
  return Math.sqrt(3.986e14 / (r * 1000)) / 1000;
}
function coveragePct(km: number) {
  const r = 6371 + km;
  return (1 - 6371 / r) * 50;
}
function latencyMs(km: number) {
  return (km * 2) / 299.792;
}

const FAMILIES = [
  { key: 'weather', icon: '🌦️', label: 'Weather & Observation', alt: 700, color: SERVICE_COLORS.weather },
  { key: 'navigation', icon: '🧭', label: 'Navigation', alt: 20200, color: SERVICE_COLORS.navigation },
  { key: 'communication', icon: '📡', label: 'Communication', alt: 35786, color: SERVICE_COLORS.communication },
  { key: 'science', icon: '🔭', label: 'Science', alt: 12000, color: SERVICE_COLORS.broadcast },
];

function OrbitRing({ radius, color, opacity = 0.22 }: { radius: number; color: string; opacity?: number }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.035, radius + 0.035, 160]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

function OrbitingSat({ radius, speed, scale, phase = 0 }: { radius: number; speed: number; scale: number; phase?: number }) {
  const ref = React.useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const a = phase + s.clock.getElapsedTime() * speed;
    ref.current.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    ref.current.rotation.y = -a;
  });
  return (
    <group ref={ref} scale={scale}>
      <Stellar1 deploy={1} lod={1} />
    </group>
  );
}

const Slide03: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [alt, setAlt] = useState(700);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [committed, setCommitted] = useState<number | null>(null);

  const band = alt < 2000 ? 'LEO' : alt < 30000 ? 'MEO' : 'GEO';

  useEffect(() => {
    setVisited((v) => (v.has(band) ? v : new Set(v).add(band)));
  }, [band]);

  useEffect(() => {
    if (beats.id === 'orbit-dial' && committed !== null) beats.completeInteraction();
  }, [beats, committed]);

  const radius = altToRadius(alt);
  const period = orbitalPeriodMin(alt);

  const aira =
    beats.id === 'question'
      ? "Higher up means it can see more of Earth. So why doesn't everything just go as high as possible?"
      : beats.id === 'orbit-dial'
        ? band === 'GEO'
          ? 'From up here it can see nearly half the planet — but the signal takes far longer to arrive.'
          : "Watch the four numbers. They don't all improve together."
        : beats.id === 'confirm'
          ? 'Orbit locked. That choice follows STELLAR-1 for the rest of its life.'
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
      airaMode={beats.id === 'orbit-dial' ? 'hint' : 'explain'}
      camera={{ position: [0, 9, 34], fov: 46 }}
      scene={
        <>
          <OrbitalLightRig sunPosition={[24, 12, 16]} />
          <Starfield count={4000} radius={340} />
          <EarthPBR radius={R_EARTH} rotationSpeed={0.02} />

          {/* Three orbital shells, drawn in sequence */}
          <OrbitRing radius={altToRadius(700)} color={SERVICE_COLORS.weather} />
          {beats.index >= 1 && <OrbitRing radius={altToRadius(20200)} color={SERVICE_COLORS.navigation} />}
          {beats.index >= 1 && <OrbitRing radius={altToRadius(35786)} color={SERVICE_COLORS.communication} />}

          {/* Family exemplars */}
          {beats.index >= 1 &&
            FAMILIES.map((f, i) => (
              <OrbitingSat
                key={f.key}
                radius={altToRadius(f.alt)}
                speed={0.5 / Math.sqrt(f.alt / 700)}
                scale={0.22}
                phase={i * 1.6}
              />
            ))}

          {/* STELLAR-1 on the dial */}
          <group position={[radius, 0, 0]} scale={0.42}>
            <Stellar1 deploy={1} spin={0.1} />
          </group>
          <OrbitRing radius={radius} color="#ffffff" opacity={0.5} />

          {/* Coverage footprint cap */}
          {committed !== null && (
            <mesh position={[R_EARTH * 0.62, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[R_EARTH * (coveragePct(alt) / 50) * 0.9, R_EARTH * 0.8, 32, 1, true]} />
              <meshBasicMaterial color={SERVICE_COLORS.communication} transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
          )}
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHERE SHOULD STELLAR-1 LIVE?"
            subtitle="Every orbit gives something and takes something away."
            position="top"
            size="md"
          />

          {beats.id === 'orbit-dial' && (
            <SimPanel
              title="Orbit Dial"
              subtitle="Drag the altitude. Visit all three bands, then commit."
            >
              <SimSlider
                label="Altitude"
                min={300}
                max={35786}
                step={100}
                value={alt}
                format={(v) => `${v.toLocaleString()} km`}
                onChange={setAlt}
              />

              <div className="flex gap-2">
                {(['LEO', 'MEO', 'GEO'] as const).map((b) => (
                  <span
                    key={b}
                    className={`flex-1 text-center font-orbitron text-[11px] font-bold py-2 rounded-xl border ${
                      band === b
                        ? 'border-cyan-400 text-cyan-300 bg-cyan-500/15'
                        : visited.has(b)
                          ? 'border-emerald-600/50 text-emerald-400'
                          : 'border-slate-700 text-slate-500'
                    }`}
                  >
                    {visited.has(b) && band !== b ? '✓ ' : ''}
                    {b}
                  </span>
                ))}
              </div>

              {FAMILIES.map((f) => (
                <ChoiceButton
                  key={f.key}
                  icon={f.icon}
                  label={f.label}
                  sublabel={`${f.alt.toLocaleString()} km`}
                  color={f.color}
                  selected={Math.abs(alt - f.alt) < 400}
                  onClick={() => setAlt(f.alt)}
                />
              ))}

              <button
                disabled={visited.size < 3}
                onClick={() => {
                  setCommitted(alt);
                  setMissionChoice('orbitKm', alt);
                  setMissionChoice('orbitBand', band);
                }}
                className={`w-full py-3.5 rounded-2xl font-orbitron text-sm font-bold transition-all ${
                  visited.size < 3
                    ? 'bg-white/5 border border-white/10 text-white/30 cursor-not-allowed'
                    : 'text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 cursor-pointer'
                }`}
              >
                {visited.size < 3 ? `Visit all three bands (${visited.size}/3)` : 'Commit Orbit →'}
              </button>
            </SimPanel>
          )}

          {beats.id === 'orbit-dial' && (
            <GaugeStrip>
              <Gauge label="Altitude" value={alt.toLocaleString()} unit="km" />
              <Gauge
                label="Period"
                value={period < 90 ? period.toFixed(0) : (period / 60).toFixed(1)}
                unit={period < 90 ? 'min' : 'h'}
              />
              <Gauge label="Speed" value={groundSpeed(alt).toFixed(1)} unit="km/s" />
              <Gauge label="Coverage" value={coveragePct(alt).toFixed(0)} unit="% of Earth" />
              <Gauge
                label="Signal Delay"
                value={latencyMs(alt).toFixed(0)}
                unit="ms"
                warn={latencyMs(alt) > 150}
              />
            </GaugeStrip>
          )}

          <BigCard
            visible={beats.id === 'confirm'}
            eyebrow="Orbit Selected"
            title={`STELLAR-1 will fly in ${band}`}
            body={`${alt.toLocaleString()} km · one lap every ${period < 90 ? `${period.toFixed(0)} minutes` : `${(period / 60).toFixed(1)} hours`}`}
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide03;
