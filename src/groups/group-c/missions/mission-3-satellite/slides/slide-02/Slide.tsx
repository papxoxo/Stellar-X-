import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import type { SlideProps } from '../types';
import { SlideFrame } from '../../shared/SlideFrame';
import { useBeatSequence } from '../../shared/useBeatSequence';
import { EarthPBR } from '../../shared/EarthPBR';
import { Stellar1 } from '../../shared/Stellar1';
import { Starfield, OrbitalLightRig } from '../../shared/SpaceEnvironment';
import { SimPanel, ToggleRow, BigCard, Toast, Gauge, GaugeStrip } from '../../shared/SimUI';
import { TitleCard } from '../../shared/ui';
import { SERVICE_COLORS } from '../../shared/theme';
import { sfx } from '../../shared/aira';
import { getSlideMeta } from '../manifest';

/**
 * Slide 02 — Why Satellites?  ·  spec: slide-02.md
 * Simulation: Blackout switchboard — kill satellites, watch daily life fail.
 */

const BEATS = [
  { id: 'descend', advance: 'auto' as const, duration: 4200 },
  { id: 'city-alive', advance: 'auto' as const, duration: 4000 },
  { id: 'question', advance: 'trainer' as const },
  { id: 'blackout', advance: 'interaction' as const },
  { id: 'assign', advance: 'auto' as const, duration: 5000 },
];

type ServiceKey = 'communication' | 'navigation' | 'weather' | 'broadcast';

const SERVICES: {
  key: ServiceKey;
  icon: string;
  label: string;
  on: string;
  off: string;
}[] = [
  {
    key: 'communication',
    icon: '📱',
    label: 'Communication',
    on: 'Video calls, phone signal, internet',
    off: 'Signal lost — the call freezes and drops',
  },
  {
    key: 'navigation',
    icon: '🧭',
    label: 'Navigation',
    on: 'Maps, car routes, aircraft approach',
    off: 'Position unknown — the aircraft holds',
  },
  {
    key: 'weather',
    icon: '🌦️',
    label: 'Weather',
    on: 'Forecasts, storm warnings',
    off: 'No forecast — the storm arrives unwarned',
  },
  {
    key: 'broadcast',
    icon: '📺',
    label: 'Broadcast & Banking',
    on: 'TV, ATMs, card machines',
    off: 'Service offline — card declined',
  },
];

/** Night-side city: emissive blocks + service beams from orbit. */
function CityScene({ live, beams }: { live: boolean; beams: Record<ServiceKey, boolean> }) {
  const blocks = useMemo(
    () =>
      Array.from({ length: 90 }).map(() => ({
        x: (Math.random() - 0.5) * 14,
        z: (Math.random() - 0.5) * 8,
        h: 0.3 + Math.random() * 2.2,
        w: 0.28 + Math.random() * 0.4,
        lit: Math.random() > 0.25,
      })),
    []
  );

  return (
    <group position={[0, -3.2, 0]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 24]} />
        <meshStandardMaterial color="#05070f" roughness={1} metalness={0} />
      </mesh>

      {blocks.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]} castShadow>
          <boxGeometry args={[b.w, b.h, b.w]} />
          <meshStandardMaterial
            color="#0b1220"
            emissive={b.lit && live ? '#ffb35c' : '#050810'}
            emissiveIntensity={b.lit && live ? 1.6 : 0.05}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Service beams reaching down from orbit */}
      {SERVICES.map((s, i) => {
        const on = beams[s.key];
        const x = -6 + i * 4;
        return (
          <group key={s.key} position={[x, 0, 0]}>
            <mesh position={[0, 5, 0]}>
              <cylinderGeometry args={[0.05, 0.9, 10, 12, 1, true]} />
              <meshBasicMaterial
                color={on ? SERVICE_COLORS[s.key] : '#333a44'}
                transparent
                opacity={on ? 0.28 : 0.06}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            <pointLight
              position={[0, 1.2, 0]}
              color={SERVICE_COLORS[s.key]}
              intensity={on ? 2.2 : 0}
              distance={6}
            />
          </group>
        );
      })}
    </group>
  );
}

const Slide02: React.FC<SlideProps> = ({ onNext, onPrev, slideIndex, totalSlides }) => {
  const meta = getSlideMeta(slideIndex);
  const beats = useBeatSequence(BEATS, { onComplete: onNext, onPrev });

  const [online, setOnline] = useState<Record<ServiceKey, boolean>>({
    communication: true,
    navigation: true,
    weather: true,
    broadcast: true,
  });
  const [toast, setToast] = useState<string | null>(null);
  const [touched, setTouched] = useState<Set<ServiceKey>>(new Set());

  const offCount = Object.values(online).filter((v) => !v).length;
  const allOff = offCount === 4;

  useEffect(() => {
    if (beats.id === 'blackout' && (touched.size >= 3 || allOff)) {
      beats.completeInteraction();
    }
  }, [beats, touched, allOff]);

  const toggle = (key: ServiceKey) => {
    setOnline((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const svc = SERVICES.find((s) => s.key === key)!;
      if (prev[key]) {
        sfx.wrong();
        setToast(svc.off);
      } else {
        sfx.correct();
        setToast(`${svc.label} restored`);
      }
      setTimeout(() => setToast(null), 2600);
      return next;
    });
    setTouched((t) => new Set(t).add(key));
  };

  const aira =
    beats.id === 'question'
      ? 'Take a guess before we try it. What breaks first?'
      : beats.id === 'blackout'
        ? touched.has('broadcast')
          ? 'Card machines need a timestamp accurate to the microsecond. That comes from space.'
          : "Switch one off. Some of these will surprise you."
        : beats.id === 'assign'
          ? 'Now — what kind of satellite should STELLAR-1 be?'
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
      airaMode={beats.id === 'blackout' ? 'hint' : 'explain'}
      camera={{ position: [0, 4.5, 17], fov: 46 }}
      hideChrome={beats.id === 'descend'}
      bloomIntensity={0.85}
      scene={
        <>
          <OrbitalLightRig sunPosition={[-14, 10, 8]} castShadow={false} />
          <Starfield count={3000} radius={300} />
          <CityScene live={beats.index >= 1} beams={online} />

          {/* Four service satellites in a band above the city */}
          {SERVICES.map((s, i) => (
            <group key={s.key} position={[-6 + i * 4, 4.4, -2]} scale={0.32}>
              <Stellar1 deploy={1} lod={1} spin={0.1} />
            </group>
          ))}

          {/* STELLAR-1 — beam stays dark until it is given a job */}
          <group position={[6.5, 5.4, -1]} scale={0.5}>
            <Stellar1 deploy={1} spin={0.14} scanning={beats.id === 'assign'} />
          </group>

          <EarthPBR radius={26} position={[0, -30, -6]} rotationSpeed={0.006} showClouds={false} />
        </>
      }
      overlay={
        <>
          <TitleCard
            visible={beats.id === 'question'}
            title="WHY DO WE NEED SATELLITES?"
            subtitle="What would stop working if they were gone?"
            position="top"
            size="md"
          />

          {beats.id === 'blackout' && (
            <SimPanel
              title="Blackout Switchboard"
              subtitle="Switch a satellite off and watch what stops working down there."
            >
              {SERVICES.map((s) => (
                <ToggleRow
                  key={s.key}
                  icon={s.icon}
                  label={s.label}
                  sublabel={online[s.key] ? s.on : s.off}
                  on={online[s.key]}
                  color={SERVICE_COLORS[s.key]}
                  onToggle={() => toggle(s.key)}
                />
              ))}
            </SimPanel>
          )}

          {beats.id === 'blackout' && (
            <GaugeStrip>
              <Gauge
                label="Services Online"
                value={`${4 - offCount} / 4`}
                percent={((4 - offCount) / 4) * 100}
                warn={offCount >= 3}
              />
            </GaugeStrip>
          )}

          <Toast text={toast} tone={toast?.includes('restored') ? 'good' : 'bad'} />

          <BigCard
            visible={allOff && beats.id === 'blackout'}
            eyebrow="Total Blackout"
            title="Everything above is held up by machines you never see."
            tone="bad"
          />

          <BigCard
            visible={beats.id === 'assign'}
            eyebrow="Mission Assigned"
            title="STELLAR-1 has been given a job."
            body="Now it needs somewhere to live."
            tone="good"
          />
        </>
      }
    />
  );
};

export default Slide02;
