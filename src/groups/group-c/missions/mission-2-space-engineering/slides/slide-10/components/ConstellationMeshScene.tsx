import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { laserLinkVertexShader, laserLinkFragmentShader } from './laserScene';

export function ConstellationMeshScene() {
  const laserMatRef = useRef<THREE.ShaderMaterial>(null);
  const count = 120;

  // Generate satellite positions around sphere radius 4.8
  const satPositions = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const radius = 4.8;
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      pts.push(
        new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        )
      );
    }
    return pts;
  }, [count]);

  // Inter-satellite laser lines connecting closest neighbors
  const laserLineGeometries = useMemo(() => {
    const geoms: THREE.BufferGeometry[] = [];
    for (let i = 0; i < count; i++) {
      const p1 = satPositions[i];
      // Connect to 2 closest satellites
      let closest1: THREE.Vector3 | null = null;
      let minDistance = 999;
      for (let j = 0; j < count; j++) {
        if (i === j) continue;
        const d = p1.distanceTo(satPositions[j]);
        if (d < minDistance && d < 2.5) {
          minDistance = d;
          closest1 = satPositions[j];
        }
      }

      if (closest1) {
        const geo = new THREE.BufferGeometry().setFromPoints([p1, closest1]);
        geoms.push(geo);
      }
    }
    return geoms;
  }, [count, satPositions]);

  // Points geometry for satellite dots
  const satGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    satPositions.forEach((p, idx) => {
      pos[idx * 3] = p.x;
      pos[idx * 3 + 1] = p.y;
      pos[idx * 3 + 2] = p.z;
    });
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [count, satPositions]);

  const laserMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: laserLinkVertexShader,
        fragmentShader: laserLinkFragmentShader,
        uniforms: { time: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  const laserLines = useMemo(
    () => laserLineGeometries.map((geo) => new THREE.Line(geo, laserMaterial)),
    [laserLineGeometries, laserMaterial]
  );

  useFrame((state) => {
    if (laserMatRef.current) laserMatRef.current.uniforms.time.value = state.clock.getElapsedTime();
  });

  return (
    <group>
      {/* Satellites */}
      <points geometry={satGeometry}>
        <pointsMaterial size={0.12} color="#00ffff" transparent opacity={0.9} />
      </points>

      {/* Optical Laser Links */}
      {/* See slide-03: <line> collides with the SVG intrinsic in R3F. */}
      {laserLines.map((l, idx) => (
        <primitive key={idx} object={l} />
      ))}
    </group>
  );
}
