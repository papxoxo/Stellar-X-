import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  fiberVertexShader,
  fiberFragmentShader,
  towerWaveVertexShader,
  towerWaveFragmentShader,
  satelliteBeamVertexShader,
  satelliteBeamFragmentShader,
} from '../scene';

// ─── 1. Underground Fibre Cables ──────────────────────────────────────────────
export function FibreNetwork({ active }: { active: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const curves = useMemo(() => {
    // Generate curved paths over Earth surface (radius ~4.05)
    const lineGeometries: THREE.BufferGeometry[] = [];
    const points = [
      [new THREE.Vector3(-3.5, 1.2, 2.0), new THREE.Vector3(-1.0, 2.5, 3.1), new THREE.Vector3(1.5, 1.8, 3.2)],
      [new THREE.Vector3(1.5, 1.8, 3.2), new THREE.Vector3(3.2, 0.5, 2.2), new THREE.Vector3(2.8, -2.0, 2.5)],
      [new THREE.Vector3(-2.8, -1.5, 2.5), new THREE.Vector3(0, -3.2, 2.5), new THREE.Vector3(2.8, -2.0, 2.5)],
    ];

    points.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const curvePoints = curve.getPoints(60);
      const geo = new THREE.BufferGeometry().setFromPoints(curvePoints);

      const offsets = new Float32Array(61);
      for (let i = 0; i <= 60; i++) offsets[i] = i / 60;
      geo.setAttribute('offset', new THREE.BufferAttribute(offsets, 1));
      lineGeometries.push(geo);
    });

    return lineGeometries;
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: fiberVertexShader,
        fragmentShader: fiberFragmentShader,
        uniforms: {
          time: { value: 0 },
          color: { value: new THREE.Color('#ff8c00') },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.getElapsedTime();
    }
  });

  if (!active) return null;

  const curveLines = useMemo(
    () => curves.map((geo) => new THREE.Line(geo, material)),
    [curves, material]
  );

  return (
    <group>
      {/* See slide-03: <line> collides with the SVG intrinsic in R3F. */}
      {curveLines.map((l, idx) => (
        <primitive key={idx} object={l} />
      ))}
    </group>
  );
}

// ─── 2. Cellular Mobile Towers ────────────────────────────────────────────────
export function CellularTowers({ active }: { active: boolean }) {
  const waveMatRef = useRef<THREE.ShaderMaterial>(null);

  const towerPositions: [number, number, number][] = [
    [2.8, 1.8, 2.2],
    [3.2, -0.5, 2.4],
    [-2.2, 2.5, 2.5],
  ];

  const waveMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: towerWaveVertexShader,
        fragmentShader: towerWaveFragmentShader,
        uniforms: {
          time: { value: 0 },
          color: { value: new THREE.Color('#00d4ff') },
        },
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    if (waveMatRef.current) {
      waveMatRef.current.uniforms.time.value = state.clock.getElapsedTime();
    }
  });

  if (!active) return null;

  return (
    <group>
      {towerPositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          {/* Tower pin */}
          <mesh>
            <cylinderGeometry args={[0.02, 0.08, 0.5, 8]} />
            <meshStandardMaterial color="#00d4ff" emissive="#0080ff" emissiveIntensity={0.8} />
          </mesh>
          {/* Signal rings */}
          <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.6, 1.6]} />
            <primitive object={waveMaterial} ref={waveMatRef} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── 3. Satellite Beam ────────────────────────────────────────────────────────
export function SatelliteBeam({ active }: { active: boolean }) {
  const beamMatRef = useRef<THREE.ShaderMaterial>(null);
  const satRef = useRef<THREE.Group>(null);

  const beamMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: satelliteBeamVertexShader,
        fragmentShader: satelliteBeamFragmentShader,
        uniforms: {
          time: { value: 0 },
        },
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (beamMatRef.current) {
      beamMatRef.current.uniforms.time.value = t;
    }
    if (satRef.current) {
      satRef.current.rotation.y = t * 0.2;
    }
  });

  if (!active) return null;

  return (
    <group>
      {/* Geostationary satellite far above Earth */}
      <group ref={satRef} position={[0, 8, 0]}>
        <mesh>
          <boxGeometry args={[0.4, 0.4, 0.4]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} />
        </mesh>
        {/* Solar panels */}
        <mesh position={[0.6, 0, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.04]} />
          <meshStandardMaterial color="#00d4ff" />
        </mesh>
        <mesh position={[-0.6, 0, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.04]} />
          <meshStandardMaterial color="#00d4ff" />
        </mesh>
      </group>

      {/* Beam cone connecting satellite to remote island on Earth */}
      <mesh position={[0, 6, 2.5]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.1, 1.2, 4.2, 16, 1, true]} />
        <primitive object={beamMaterial} ref={beamMatRef} attach="material" />
      </mesh>
    </group>
  );
}
