import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { geoSignalVertexShader, geoSignalFragmentShader } from '../scene';

export function GEOSatelliteScene() {
  const satRef = useRef<THREE.Group>(null);

  // Positions
  const earthUserPos = useMemo(() => new THREE.Vector3(-2.2, 2.5, 2.5), []);
  const groundStationPos = useMemo(() => new THREE.Vector3(2.5, 1.8, 2.4), []);
  const satPos = useMemo(() => new THREE.Vector3(0, 11, 0), []); // 36,000 km altitude representation

  // Signal beam curves
  const userToSatGeo = useMemo(() => {
    const pts = [earthUserPos, new THREE.Vector3(-1.0, 6.8, 1.2), satPos];
    return new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(50));
  }, [earthUserPos, satPos]);

  const satToStationGeo = useMemo(() => {
    const pts = [satPos, new THREE.Vector3(1.2, 6.4, 1.2), groundStationPos];
    return new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(50));
  }, [satPos, groundStationPos]);

  // Signal beam shader materials
  const beamMat1 = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: geoSignalVertexShader,
        fragmentShader: geoSignalFragmentShader,
        uniforms: {
          time: { value: 0 },
          beamColor: { value: new THREE.Color('#00d4ff') },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const beamMat2 = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: geoSignalVertexShader,
        fragmentShader: geoSignalFragmentShader,
        uniforms: {
          time: { value: 0 },
          beamColor: { value: new THREE.Color('#a855f7') },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const userToSatLine = useMemo(
    () => new THREE.Line(userToSatGeo, beamMat1),
    [userToSatGeo, beamMat1]
  );
  const satToStationLine = useMemo(
    () => new THREE.Line(satToStationGeo, beamMat2),
    [satToStationGeo, beamMat2]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (beamMat1.uniforms) beamMat1.uniforms.time.value = t;
    if (beamMat2.uniforms) beamMat2.uniforms.time.value = t;
    if (satRef.current) satRef.current.rotation.y = t * 0.1;
  });

  return (
    <group>
      {/* GEO Orbit Ring Line */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10.95, 11.05, 128]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Single Gigantic GEO Satellite */}
      <group ref={satRef} position={satPos}>
        {/* Central bus */}
        <mesh>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Large Parabolic Dish Dish */}
        <mesh position={[0, -0.6, 0]} rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.7, 0.1, 0.3, 32]} />
          <meshStandardMaterial color="#00d4ff" metalness={0.8} />
        </mesh>

        {/* Extended Solar Array Panels */}
        <mesh position={[2.2, 0, 0]}>
          <boxGeometry args={[3.2, 0.6, 0.05]} />
          <meshStandardMaterial color="#1e293b" emissive="#00d4ff" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-2.2, 0, 0]}>
          <boxGeometry args={[3.2, 0.6, 0.05]} />
          <meshStandardMaterial color="#1e293b" emissive="#00d4ff" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* User Ground Terminal (Dish on Home) */}
      <group position={earthUserPos}>
        <mesh>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" />
        </mesh>
      </group>

      {/* Internet Gateway Ground Station */}
      <group position={groundStationPos}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.4, 0.3, 16]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" />
        </mesh>
      </group>

      {/* Signal beams.
          NOTE: never use <line> in R3F — React resolves it to the SVG <line>
          element, not THREE.Line, which throws inside the reconciler and takes
          the whole scene down. Build the Line object and mount it via
          <primitive> instead. */}
      <primitive object={userToSatLine} />
      <primitive object={satToStationLine} />
    </group>
  );
}
