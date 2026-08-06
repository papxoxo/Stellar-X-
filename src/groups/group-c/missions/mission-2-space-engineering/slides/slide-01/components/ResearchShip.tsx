import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

/* ═══════════════════════════════════════════════════════════════════════════
   ResearchShip – 3D research vessel floating on Pacific Ocean
   Animated ocean waves · terminal blinking · uplink beam
   ═══════════════════════════════════════════════════════════════════════════ */

// ─── Ocean Water Shader ────────────────────────────────────────────────────
const oceanVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;

  float wave(vec2 p, float t) {
    return sin(p.x * 3.0 + t * 0.8) * 0.04 + sin(p.y * 4.0 + t * 1.2) * 0.03
         + sin((p.x + p.y) * 5.0 + t * 0.6) * 0.02;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.y += wave(pos.xz, uTime);
    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const oceanFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
  }

  void main() {
    vec2 uv = vUv * 8.0 + vec2(uTime * 0.03, uTime * 0.02);
    float n = noise(uv) * 0.5 + noise(uv * 2.0) * 0.3 + noise(uv * 4.0) * 0.2;

    vec3 deepOcean = vec3(0.01, 0.04, 0.12);
    vec3 surfaceOcean = vec3(0.03, 0.10, 0.25);
    vec3 highlight = vec3(0.06, 0.15, 0.35);

    vec3 color = mix(deepOcean, surfaceOcean, n);
    color = mix(color, highlight, pow(n, 3.0));

    // Subtle foam lines
    float foam = smoothstep(0.72, 0.75, noise(vUv * 20.0 + vec2(uTime * 0.1, 0.0)));
    color = mix(color, vec3(0.2, 0.25, 0.3), foam * 0.3);

    gl_FragColor = vec4(color, 0.85);
  }
`;

// ─── Ship Hull ─────────────────────────────────────────────────────────────
function ShipHull() {
  return (
    <group>
      {/* Main hull body */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.3, 0.08, 0.8]} />
        <meshStandardMaterial color="#2a3040" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Hull bottom (rounded keel) */}
      <mesh position={[0, 0.01, 0]} rotation={[0, 0, Math.PI / 4]} scale={[0.7, 0.7, 1]}>
        <boxGeometry args={[0.15, 0.15, 0.75]} />
        <meshStandardMaterial color="#1a2030" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Bow (front tapered) */}
      <mesh position={[0, 0.06, 0.45]}>
        <coneGeometry args={[0.15, 0.2, 4]} />
        <meshStandardMaterial color="#2a3040" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Bridge (superstructure) */}
      <mesh position={[0, 0.16, -0.1]}>
        <boxGeometry args={[0.2, 0.12, 0.25]} />
        <meshStandardMaterial color="#354050" metalness={0.6} roughness={0.5} />
      </mesh>

      {/* Bridge windows */}
      <mesh position={[0, 0.18, 0.03]}>
        <boxGeometry args={[0.18, 0.04, 0.01]} />
        <meshStandardMaterial
          color="#88ccff"
          emissive="#66aadd"
          emissiveIntensity={1.5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Deck equipment */}
      <mesh position={[0.08, 0.12, 0.15]}>
        <boxGeometry args={[0.04, 0.04, 0.04]} />
        <meshStandardMaterial color="#445566" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.08, 0.12, 0.15]}>
        <cylinderGeometry args={[0.015, 0.015, 0.08, 8]} />
        <meshStandardMaterial color="#556677" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Antenna mast */}
      <mesh position={[0, 0.28, -0.1]}>
        <cylinderGeometry args={[0.008, 0.005, 0.12, 6]} />
        <meshStandardMaterial color="#667788" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Starlink terminal dish */}
      <mesh position={[0, 0.24, 0.05]} rotation={[0.3, 0, 0]}>
        <circleGeometry args={[0.04, 16]} />
        <meshStandardMaterial
          color="#dddddd"
          metalness={0.8}
          roughness={0.3}
          emissive="#ffffff"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Wake glow */}
      <mesh position={[0, 0.02, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, 0.3]} />
        <meshStandardMaterial
          color="#4488aa"
          emissive="#224466"
          emissiveIntensity={1}
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// ─── Blinking Terminal Lights ──────────────────────────────────────────────
function TerminalLights() {
  const lightsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!lightsRef.current) return;
    const t = state.clock.getElapsedTime();
    lightsRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.5 + Math.sin(t * (2 + i * 1.3) + i * 3.14) * 1.5;
    });
  });

  return (
    <group ref={lightsRef}>
      <mesh position={[0.12, 0.15, 0]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.12, 0.15, 0.05]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, 0.22, -0.08]}>
        <sphereGeometry args={[0.006, 8, 8]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

// ─── Main ResearchShip Component ───────────────────────────────────────────
export function ResearchShip({
  activated = false,
  onClick,
}: {
  activated?: boolean;
  onClick?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const shipRef = useRef<THREE.Group>(null);

  const oceanMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: oceanVertexShader,
        fragmentShader: oceanFragmentShader,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        side: THREE.DoubleSide,
      }),
    []
  );

  // Entrance animation
  useEffect(() => {
    if (!activated || !groupRef.current) return;
    groupRef.current.scale.setScalar(0.01);

    gsap.to(groupRef.current.scale, {
      x: 1, y: 1, z: 1,
      duration: 1.5,
      delay: 4.5,
      ease: 'power3.out',
    });
  }, [activated]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    oceanMaterial.uniforms.uTime.value = t;

    // Ship bobbing motion
    if (shipRef.current) {
      shipRef.current.position.y = Math.sin(t * 0.8) * 0.015;
      shipRef.current.rotation.x = Math.sin(t * 0.6) * 0.02;
      shipRef.current.rotation.z = Math.sin(t * 0.4 + 1) * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={[2.5, -1.5, 4]}>
      {/* Ocean water patch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[2, 2, 32, 32]} />
        <primitive object={oceanMaterial} attach="material" />
      </mesh>

      {/* Ship */}
      <group ref={shipRef} onClick={onClick}>
        <ShipHull />
        <TerminalLights />
      </group>

      {/* Label */}
      <pointLight position={[0, 0.3, 0]} color="#00d4ff" intensity={0.3} distance={2} />
    </group>
  );
}

export default ResearchShip;
