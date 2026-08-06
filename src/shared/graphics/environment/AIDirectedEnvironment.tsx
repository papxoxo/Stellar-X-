import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SemanticSceneBlueprint } from '../../../engine/director/AISceneDirector';
import { ModularEarth } from '../earth/ModularEarth';
import { RichStarfield } from './RichStarfield';
import { AsteroidField } from './AsteroidField';
import { SaturnRingsMesh } from './SaturnRingsMesh';
import { ProceduralNebula } from '../procedural/nebula/ProceduralNebula';
import { ProceduralAurora } from '../procedural/aurora/ProceduralAurora';
import { ISSObjects } from '../../../groups/group-a/missions/mission-1-stellar-voyage/visualizations/iss/ISSObjects';

interface Props {
  blueprint: SemanticSceneBlueprint;
  orbitProgress?: number;
  inShadow?: boolean;
  onHotspotClick?: (id: string) => void;
}

// ----------------------------------------------------
// 1. Q1: Photon Light Beam (Sun to Earth)
// ----------------------------------------------------
const PhotonLightBeam: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 150;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -18 + Math.random() * 32; // x: from Sun (-18) to Earth (14)
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        let x = posAttr.getX(i) + delta * 25; // High-speed light stream
        if (x > 14) x = -18;
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Central Laser Light Beam Tube */}
      <mesh position={[-2, 0, -3.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 32, 16]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.65} />
      </mesh>

      {/* Traveling Energy Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.35} color="#fffde4" transparent opacity={0.95} />
      </points>
    </group>
  );
};

// ----------------------------------------------------
// 2. Q2: Sound in Space (2 Astronauts + Radio Waves)
// ----------------------------------------------------
const SoundInSpaceScene: React.FC = () => {
  const astronaut1Ref = useRef<THREE.Group>(null);
  const astronaut2Ref = useRef<THREE.Group>(null);
  const waveRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (astronaut1Ref.current) {
      astronaut1Ref.current.position.y = Math.sin(t * 0.7) * 0.4;
      astronaut1Ref.current.position.x = -3.5 + Math.cos(t * 0.4) * 0.3;
      astronaut1Ref.current.rotation.z = Math.sin(t * 0.5) * 0.15;
    }
    if (astronaut2Ref.current) {
      astronaut2Ref.current.position.y = Math.cos(t * 0.6) * 0.4;
      astronaut2Ref.current.position.x = 3.5 + Math.sin(t * 0.5) * 0.3;
      astronaut2Ref.current.rotation.y = Math.sin(t * 0.3) * 0.2;
    }
    if (waveRef.current) {
      const scale = 1 + (t * 2 % 1) * 1.5;
      waveRef.current.scale.set(scale, scale, scale);
      const mat = waveRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.85 - (t * 2 % 1) * 0.85);
    }
  });

  return (
    <group>
      {/* Astronaut 1 (Waving) */}
      <group ref={astronaut1Ref} position={[-3.5, 0, 3]} scale={[0.7, 0.7, 0.7]}>
        <mesh castShadow receiveShadow>
          <capsuleGeometry args={[0.7, 1.2, 16, 32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.15} />
        </mesh>
        {/* Blue Metallic Visor */}
        <mesh position={[0, 0.6, 0.3]}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial color="#0284c7" roughness={0.1} metalness={0.9} />
        </mesh>
        {/* Arm Waving */}
        <mesh position={[0.9, 0.4, 0.2]} rotation={[0, 0, THREE.MathUtils.degToRad(-45)]}>
          <capsuleGeometry args={[0.18, 0.8, 8, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
        </mesh>
      </group>

      {/* Astronaut 2 (Floating) */}
      <group ref={astronaut2Ref} position={[3.5, -0.2, 2.5]} scale={[0.7, 0.7, 0.7]}>
        <mesh castShadow receiveShadow>
          <capsuleGeometry args={[0.7, 1.2, 16, 32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.6, 0.3]}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial color="#0284c7" roughness={0.1} metalness={0.9} />
        </mesh>
      </group>

      {/* Pulsing Radio Wave Signal Rings (Radio Communication Works in Vacuum) */}
      <mesh ref={waveRef} position={[0, 0.2, 3]}>
        <ringGeometry args={[0.6, 0.8, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// ----------------------------------------------------
// 3. Q7: Fast Light Speed Circles Earth
// ----------------------------------------------------
const FastLightSpeedCircle: React.FC = () => {
  const ringRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.15; // 7.5 revolutions/sec speed illusion
    }
  });

  return (
    <group ref={ringRef} position={[0, 0, 0]}>
      <mesh>
        <torusGeometry args={[7.2, 0.12, 16, 100]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

// ----------------------------------------------------
// 4. TB8: Asteroid Approaching Earth
// ----------------------------------------------------
const ApproachingAsteroid: React.FC = () => {
  const astRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (astRef.current) {
      const t = state.clock.getElapsedTime();
      astRef.current.position.x = 10 - (t * 0.8) % 20;
      astRef.current.position.y = 5 - (t * 0.4) % 10;
      astRef.current.rotation.x += 0.01;
      astRef.current.rotation.y += 0.015;
    }
  });

  return (
    <group ref={astRef} position={[8, 4, 6]}>
      <mesh castShadow receiveShadow>
        <dodecahedronGeometry args={[1.8, 2]} />
        <meshStandardMaterial color="#78716c" roughness={0.85} metalness={0.2} />
      </mesh>
      {/* Atmospheric Entry Flame Glow */}
      <mesh position={[0.6, 0.4, 0.4]}>
        <sphereGeometry args={[2.2, 16, 16]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.35} />
      </mesh>
    </group>
  );
};

// ----------------------------------------------------
// MAIN AIDirectedEnvironment COMPONENT
// ----------------------------------------------------
export const AIDirectedEnvironment: React.FC<Props> = ({
  blueprint,
  orbitProgress = 0,
  inShadow = false,
  onHotspotClick: _onHotspotClick,
}) => {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const angleRad = useMemo(() => orbitProgress * Math.PI * 2, [orbitProgress]);

  return (
    <group name={`ai-environment-${blueprint.id}`}>
      {/* 1. Deep Space Rich Starfield with Spectral Color Hues */}
      <RichStarfield
        count={blueprint.proceduralEffects.starCount || 5000}
        radius={500}
      />

      {/* 2. Background Parallax Asteroid Belt */}
      <AsteroidField count={45} innerRadius={35} outerRadius={60} />

      {/* 3. Volumetric Space Nebula Clouds */}
      <ProceduralNebula
        glowColor={blueprint.proceduralEffects.nebulaGlowColor || '#4f46e5'}
        density={blueprint.proceduralEffects.dustDensity || 0.5}
      />

      {/* 4. Cinematic Multi-Light Rigging (Sun + Rim + Soft Ambient Fill) */}
      <directionalLight
        ref={sunLightRef}
        position={blueprint.lighting.sunPosition}
        color={blueprint.lighting.sunColor}
        intensity={blueprint.lighting.sunIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      <ambientLight
        color={blueprint.lighting.ambientColor}
        intensity={blueprint.lighting.ambientIntensity}
      />

      {/* Soft Blue Rim Key Light for PBR Depth */}
      <directionalLight
        position={[-20, 10, -15]}
        color="#38bdf8"
        intensity={0.6}
      />

      {/* ---------------------------------------------------- */}
      {/* 16 QUESTION-BASED CINEMATIC 3D SCENE ROUTING        */}
      {/* ---------------------------------------------------- */}

      {/* Q1: SUNLIGHT JOURNEY */}
      {blueprint.environmentType === 'SUNLIGHT_JOURNEY' && (
        <group>
          {/* Sun on Left (Bright White Core, Gold Corona) */}
          <group position={[-18, 0, -5]}>
            <mesh>
              <sphereGeometry args={[7, 64, 64]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh>
              <sphereGeometry args={[8.2, 32, 32]} />
              <meshBasicMaterial color="#f59e0b" transparent opacity={0.35} side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Traveling Photon Light Beam */}
          <PhotonLightBeam />

          {/* Earth on Right */}
          <group position={[14, 0, -2]}>
            <ModularEarth radius={5} rotationSpeed={0.0004} />
          </group>
        </group>
      )}

      {/* Q2: SOUND IN SPACE */}
      {blueprint.environmentType === 'SOUND_IN_SPACE' && (
        <group>
          <group position={[0, -12, -10]}>
            <ModularEarth radius={8} rotationSpeed={0.0008} />
          </group>
          <SoundInSpaceScene />
          <ISSObjects orbitRadiusX={16} orbitRadiusY={16} inclinationDeg={51.6} angleRad={angleRad} inShadow={inShadow} />
        </group>
      )}

      {/* Q3: ISS ORBIT & 16 SUNRISES */}
      {blueprint.environmentType === 'ISS_ORBIT' && (
        <group>
          <ModularEarth radius={6} rotationSpeed={0.001} />
          <ProceduralAurora intensity={0.9} radius={6.1} />
          <group rotation={[0, 0, THREE.MathUtils.degToRad(-51.6)]}>
            <mesh>
              <ringGeometry args={[10.8, 10.95, 128]} />
              <meshBasicMaterial color="#00d4ff" side={THREE.DoubleSide} transparent opacity={0.4} />
            </mesh>
          </group>
          <ISSObjects orbitRadiusX={10.9} orbitRadiusY={10.9} inclinationDeg={51.6} angleRad={angleRad} inShadow={inShadow} />
        </group>
      )}

      {/* Q4: TRUE WHITE SUN COLOR */}
      {blueprint.environmentType === 'SUN_COLOR_REVEAL' && (
        <group>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[6.5, 64, 64]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[7.8, 32, 32]} />
            <meshBasicMaterial color="#e0f2fe" transparent opacity={0.25} side={THREE.BackSide} />
          </mesh>
          <pointLight position={[0, 0, 0]} color="#ffffff" intensity={7} distance={70} />

          <group position={[22, 6, -30]}>
            <ModularEarth radius={3} rotationSpeed={0.0003} />
          </group>
        </group>
      )}

      {/* Q5: CHANDRAYAAN-3 MOON LANDING */}
      {blueprint.environmentType === 'CHANDRAYAAN_LANDING' && (
        <group>
          <mesh castShadow receiveShadow position={[0, -2, 0]}>
            <sphereGeometry args={[6, 64, 64]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.85} metalness={0.15} />
          </mesh>

          <group position={[0, 4.2, 0]} scale={[0.8, 0.8, 0.8]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.5, 1.8, 1.5]} />
              <meshStandardMaterial color="#f8fafc" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[1.55, 0.8, 1.55]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 1.4, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 1.2]} />
              <meshBasicMaterial color="#f97316" />
            </mesh>
          </group>

          <group position={[-20, 10, -25]}>
            <ModularEarth radius={5} rotationSpeed={0.0002} />
          </group>
        </group>
      )}

      {/* Q6: URANUS 98° TILT */}
      {blueprint.environmentType === 'URANUS_TILT' && (
        <group rotation={[0, 0, THREE.MathUtils.degToRad(-98)]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[5, 64, 64]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.35} metalness={0.15} />
          </mesh>
          <SaturnRingsMesh radius={3.5} color="#7dd3fc" tiltDeg={0} />
        </group>
      )}

      {/* Q7: SPEED OF LIGHT (7.5x EARTH ORBIT) */}
      {blueprint.environmentType === 'LIGHT_SPEED' && (
        <group>
          <ModularEarth radius={5.5} rotationSpeed={0.0005} />
          <FastLightSpeedCircle />
        </group>
      )}

      {/* TB8: CHICXULUB ASTEROID EXTINCTION */}
      {blueprint.environmentType === 'ASTEROID_IMPACT' && (
        <group>
          <ModularEarth radius={6} rotationSpeed={0.0003} />
          <ApproachingAsteroid />
        </group>
      )}

      {/* TB9: MARS VALLES MARINERIS CANYON */}
      {blueprint.environmentType === 'MARS_CANYON' && (
        <group>
          <mesh receiveShadow castShadow>
            <sphereGeometry args={[5.8, 64, 64]} />
            <meshStandardMaterial color="#c25535" roughness={0.8} metalness={0.1} />
          </mesh>
          <mesh>
            <sphereGeometry args={[6.1, 32, 32]} />
            <meshBasicMaterial color="#f97316" transparent opacity={0.2} side={THREE.BackSide} />
          </mesh>
        </group>
      )}

      {/* TB10: EINSTEIN TIME DILATION */}
      {blueprint.environmentType === 'TIME_DILATION' && (
        <group>
          <ModularEarth radius={5.5} rotationSpeed={0.0004} />
          <ISSObjects orbitRadiusX={8.5} orbitRadiusY={8.5} inclinationDeg={51.6} angleRad={angleRad} inShadow={inShadow} />
        </group>
      )}

      {/* TB11: SATURN WATER ICE RINGS */}
      {blueprint.environmentType === 'SATURN_RINGS' && (
        <group>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[5.2, 64, 64]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.4} metalness={0.2} />
          </mesh>
          <SaturnRingsMesh radius={5.2} color="#fef08a" tiltDeg={26.7} />
        </group>
      )}

      {/* TB12: MARS 38% LOW GRAVITY JUMP */}
      {blueprint.environmentType === 'MARS_GRAVITY' && (
        <group>
          <mesh receiveShadow castShadow position={[0, -4, 0]}>
            <sphereGeometry args={[6.5, 64, 64]} />
            <meshStandardMaterial color="#c25535" roughness={0.8} metalness={0.1} />
          </mesh>
          <SoundInSpaceScene />
        </group>
      )}

      {/* TB13: SUN RED GIANT TRANSFORMATION */}
      {blueprint.environmentType === 'RED_GIANT_SUN' && (
        <group>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[9.5, 64, 64]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[11.5, 32, 32]} />
            <meshBasicMaterial color="#b91c1c" transparent opacity={0.45} side={THREE.BackSide} />
          </mesh>
          <pointLight position={[0, 0, 0]} color="#dc2626" intensity={8} distance={80} />
        </group>
      )}

      {/* TB14: MARS RADIATION & MAGNETIC SHIELD */}
      {blueprint.environmentType === 'MARS_RADIATION' && (
        <group>
          <mesh receiveShadow castShadow>
            <sphereGeometry args={[5.5, 64, 64]} />
            <meshStandardMaterial color="#c25535" roughness={0.8} metalness={0.1} />
          </mesh>
          <PhotonLightBeam />
        </group>
      )}

      {/* TB15: BLUE GIANT STAR vs YELLOW SUN */}
      {blueprint.environmentType === 'STAR_TEMPERATURE' && (
        <group>
          {/* Blue Supergiant (Hottest, 12,000°C) */}
          <group position={[-6, 0, 0]}>
            <mesh>
              <sphereGeometry args={[6.8, 64, 64]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            <mesh>
              <sphereGeometry args={[8.0, 32, 32]} />
              <meshBasicMaterial color="#0284c7" transparent opacity={0.4} side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Yellow Sun (Cooler, 5,500°C) */}
          <group position={[7, 0, 0]}>
            <mesh>
              <sphereGeometry args={[2.5, 32, 32]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
          </group>
        </group>
      )}

      {/* TB16: OLYMPUS MONS VOLCANO */}
      {blueprint.environmentType === 'OLYMPUS_MONS' && (
        <group>
          <mesh receiveShadow castShadow position={[0, -2, 0]}>
            <sphereGeometry args={[6, 64, 64]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.85} metalness={0.1} />
          </mesh>
        </group>
      )}

      {/* DEEP SPACE FALLBACK */}
      {blueprint.environmentType === 'DEEP_SPACE' && (
        <group>
          <ModularEarth radius={5.5} rotationSpeed={0.0004} />
        </group>
      )}
    </group>
  );
};

export default AIDirectedEnvironment;
