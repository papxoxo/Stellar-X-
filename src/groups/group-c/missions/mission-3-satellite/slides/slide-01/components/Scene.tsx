import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EarthPBR } from '../../../shared/EarthPBR';
import { Moon } from '../../../shared/Moon';
import { Stellar1 } from '../../../shared/Stellar1';
import { Starfield, OrbitalLightRig, SpaceDust } from '../../../shared/SpaceEnvironment';
import { Hotspot, InfoBubble } from '../../../shared/ui';
import { THEME } from '../../../shared/theme';
import { useSlide01Camera } from '../CameraSequence';

export type ObjectKey = 'moon' | 'earth' | 'stellar1';

export const OBJECT_INFO: Record<
  ObjectKey,
  { title: string; kind: string; body: string; color: string }
> = {
  moon: {
    title: 'MOON',
    kind: 'Natural Satellite',
    body: 'A natural object that travels around a planet.',
    color: '#cfd6e0',
  },
  stellar1: {
    title: 'STELLAR-1',
    kind: 'Artificial Satellite',
    body: 'A machine made by humans and sent into space.',
    color: THEME.cyan,
  },
  earth: {
    title: 'EARTH',
    kind: 'Planet',
    body: 'An object that satellites can orbit around.',
    color: '#5b9bd5',
  },
};

const SUN_DIRECTION = new THREE.Vector3(24, 12, 16);

/** The closing fleet — instanced, with per-instance variation. */
function SatelliteFleet({ visible, opacity }: { visible: boolean; opacity: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const fleet = useMemo(() => {
    const items: {
      radius: number;
      inclination: number;
      phase: number;
      speed: number;
      scale: number;
      hue: number;
    }[] = [];
    for (let i = 0; i < 26; i++) {
      items.push({
        radius: 6.4 + Math.random() * 7,
        inclination: (Math.random() - 0.5) * Math.PI * 0.75,
        phase: Math.random() * Math.PI * 2,
        speed: 0.06 + Math.random() * 0.14,
        scale: 0.16 + Math.random() * 0.16,
        hue: Math.random(),
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const f = fleet[i];
      if (!f) return;
      const a = f.phase + t * f.speed;
      const x = Math.cos(a) * f.radius;
      const z = Math.sin(a) * f.radius;
      const y = Math.sin(a) * Math.sin(f.inclination) * f.radius * 0.55;
      child.position.set(x, y, z * Math.cos(f.inclination));
      child.rotation.y = a + Math.PI / 2;
    });
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {fleet.map((f, i) => (
        <group key={i} scale={f.scale}>
          {/* LOD2 proxies: readable silhouette, minimal geometry */}
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.6, 0.5]} />
            <meshStandardMaterial
              color={f.hue > 0.5 ? THEME.mliGold : THEME.mliSilver}
              metalness={1}
              roughness={0.35}
              transparent
              opacity={opacity}
            />
          </mesh>
          <mesh position={[0.9, 0, 0]}>
            <boxGeometry args={[1.2, 0.02, 0.45]} />
            <meshStandardMaterial
              color="#1b2740"
              metalness={0.6}
              roughness={0.25}
              transparent
              opacity={opacity}
            />
          </mesh>
          <mesh position={[-0.9, 0, 0]}>
            <boxGeometry args={[1.2, 0.02, 0.45]} />
            <meshStandardMaterial
              color="#1b2740"
              metalness={0.6}
              roughness={0.25}
              transparent
              opacity={opacity}
            />
          </mesh>
          {f.hue > 0.6 && (
            <mesh position={[0, -0.45, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.35, 0.3, 12, 1, true]} />
              <meshStandardMaterial
                color={THEME.dishWhite}
                metalness={0.2}
                roughness={0.4}
                side={THREE.DoubleSide}
                transparent
                opacity={opacity}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export interface SceneProps {
  beatId: string;
  opened: Record<ObjectKey, boolean>;
  onOpen: (key: ObjectKey) => void;
  moonPhase: number;
}

/** Minimum distance from origin (Earth centre) the satellite can approach.  
 *  Earth radius in scene units = 4. Safe surface clearance = +1.6 → 5.6.  */
const MIN_ORBIT_RADIUS = 5.6;

export function Scene({ beatId, opened, onOpen, moonPhase }: SceneProps) {
  const satGroupRef = useRef<THREE.Group>(null);
  const satWorldPos = useRef(new THREE.Vector3(14, 2.0, 0));
  const [fleetOpacity, setFleetOpacity] = useState(0);

  useSlide01Camera(beatId, satWorldPos);

  const isExplore = beatId === 'explore';
  const isReveal = beatId === 'reveal';
  const isZoomOut = beatId === 'zoom-out';
  const showHotspots = isExplore;
  const dimBackground = beatId === 'question';

  // STELLAR-1 flight path: enters from frame right, settles into a clear orbit.
  // All targets are ≥ MIN_ORBIT_RADIUS from the Earth centre so the satellite
  // never clips through the Earth sphere.
  useFrame((state, delta) => {
    if (!satGroupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Default orbit position — visible upper-right of Earth, clearly in orbit
    let targetX = 5.8;
    let targetY = 2.2;
    let targetZ = 0;

    if (beatId === 'earth-wide') {
      // Far establishing shot — satellite arrives from off-screen right
      targetX = 15;
      targetY = 3.0;
      targetZ = -3;
    } else if (beatId === 'satellite-enters') {
      // Sweeps in toward its orbit — still comfortably above the surface
      targetX = 8.0;
      targetY = 3.2;
      targetZ = -1.0;
    } else if (beatId === 'identify') {
      // Hold for identification marker — upper right, clearly orbiting
      targetX = 6.4;
      targetY = 2.8;
      targetZ = 0;
    } else if (beatId === 'question') {
      // Same position, camera zooms in — satellite stays put
      targetX = 6.2;
      targetY = 2.6;
      targetZ = 0;
    } else if (isExplore || isReveal) {
      // Wide explore view — satellite visible in upper region
      targetX = 6.2;
      targetY = 2.4;
      targetZ = 0;
    } else if (beatId === 'hook') {
      targetX = 6.4;
      targetY = 2.2;
      targetZ = 0;
    } else if (isZoomOut) {
      targetX = 6.0;
      targetY = 2.4;
      targetZ = 0;
    }

    const p = satGroupRef.current.position;
    const lerpRate = beatId === 'satellite-enters' ? 0.45 : 0.9;
    p.x += (targetX - p.x) * delta * lerpRate;
    p.y += (targetY - p.y) * delta * lerpRate;
    p.z += (targetZ - p.z) * delta * lerpRate;

    // Gentle orbital bob so it never looks pinned in space
    p.y += Math.sin(t * 0.55) * 0.0016;

    // Safety clamp — never let the satellite drift inside the Earth sphere
    const dist = p.length();
    if (dist < MIN_ORBIT_RADIUS) {
      p.normalize().multiplyScalar(MIN_ORBIT_RADIUS);
    }

    satGroupRef.current.getWorldPosition(satWorldPos.current);

    // Fade the closing fleet in over ~3 s
    if (isZoomOut) {
      setFleetOpacity((o) => Math.min(1, o + delta * 0.35));
    }
  });

  return (
    <>
      <OrbitalLightRig sunPosition={[24, 12, 16]} />
      <Starfield count={4200} radius={340} />
      <SpaceDust count={220} spread={45} />

      {/* Earth */}
      <group>
        <EarthPBR
          radius={4}
          sunDirection={SUN_DIRECTION}
          rotationSpeed={0.02}
          initialRotation={-1.1}
        />
        {showHotspots && (
          <>
            <Hotspot
              position={[0, 4.4, 0]}
              label="Earth"
              opened={opened.earth}
              onClick={() => onOpen('earth')}
              color={OBJECT_INFO.earth.color}
            />
            <InfoBubble
              position={[0, 6.2, 0]}
              visible={opened.earth}
              title={OBJECT_INFO.earth.title}
              kind={OBJECT_INFO.earth.kind}
              body={OBJECT_INFO.earth.body}
              color={OBJECT_INFO.earth.color}
            />
          </>
        )}
      </group>

      {/* Moon — only present from the exploration beat onward */}
      {(isExplore || isReveal) && (
        <group>
          <Moon
            radius={1.15}
            position={[0, 0.6, 0]}
            orbitRadius={9.5}
            orbitPhase={moonPhase}
            onClick={() => onOpen('moon')}
          />
          {showHotspots && (
            <>
              <Hotspot
                position={[Math.cos(moonPhase) * 9.5, 2.4, Math.sin(moonPhase) * 9.5]}
                label="Moon"
                opened={opened.moon}
                onClick={() => onOpen('moon')}
                color={OBJECT_INFO.moon.color}
              />
              <InfoBubble
                position={[Math.cos(moonPhase) * 9.5, 4.2, Math.sin(moonPhase) * 9.5]}
                visible={opened.moon}
                title={OBJECT_INFO.moon.title}
                kind={OBJECT_INFO.moon.kind}
                body={OBJECT_INFO.moon.body}
                color={OBJECT_INFO.moon.color}
              />
            </>
          )}
        </group>
      )}

      {/* STELLAR-1 — starts far right and lerps into orbit */}
      <group ref={satGroupRef} position={[15, 3.0, -3]}>
        <Stellar1
          deploy={1}
          explode={0}
          wear={0}
          spin={0.16}
          scale={isExplore || isZoomOut ? 0.62 : 0.86}
          rotation={[0.1, -0.5, 0.06]}
        />
        {showHotspots && (
          <>
            <Hotspot
              position={[0, 1.6, 0]}
              label="STELLAR-1"
              opened={opened.stellar1}
              onClick={() => onOpen('stellar1')}
              color={OBJECT_INFO.stellar1.color}
            />
            <InfoBubble
              position={[0, 3.1, 0]}
              visible={opened.stellar1}
              title={OBJECT_INFO.stellar1.title}
              kind={OBJECT_INFO.stellar1.kind}
              body={OBJECT_INFO.stellar1.body}
              color={OBJECT_INFO.stellar1.color}
            />
          </>
        )}
      </group>

      {/* Closing shot — Earth surrounded by many different satellites */}
      <SatelliteFleet visible={isZoomOut} opacity={fleetOpacity} />

      {/* Background dip for the question beat */}
      {dimBackground && (
        <mesh position={[0, 0, -60]} renderOrder={-5}>
          <planeGeometry args={[400, 400]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.55} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

export default Scene;
