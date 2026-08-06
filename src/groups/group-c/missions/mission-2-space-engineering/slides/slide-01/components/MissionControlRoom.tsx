import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

/* ═══════════════════════════════════════════════════════════════════════════
   MissionControlRoom – Futuristic command center environment
   NASA Mission Control meets Iron Man HUD
   ═══════════════════════════════════════════════════════════════════════════ */

// ─── Animated Scan-line Screen Material ─────────────────────────────────────
function HoloScreen({
  position,
  rotation = [0, 0, 0],
  width = 1.2,
  height = 0.8,
  color = '#00d4ff',
  delay = 0,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  color?: string;
  delay?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uColor;

          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

          void main() {
            // Scan lines
            float scanLine = sin(vUv.y * 120.0 + uTime * 2.0) * 0.5 + 0.5;
            scanLine = pow(scanLine, 8.0) * 0.15;

            // Data streams scrolling
            float dataStream = step(0.97, hash(floor(vUv * vec2(20.0, 40.0) + vec2(0.0, uTime * 3.0))));

            // Grid pattern
            float gridX = step(0.95, fract(vUv.x * 10.0));
            float gridY = step(0.95, fract(vUv.y * 8.0));
            float grid = max(gridX, gridY) * 0.08;

            // Border glow
            float borderX = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.95, vUv.x);
            float borderY = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.95, vUv.y);
            float border = 1.0 - borderX * borderY;
            border = pow(border, 3.0) * 0.6;

            // Combine
            vec3 color = uColor * (0.04 + scanLine + dataStream * 0.3 + grid + border);
            float alpha = (0.15 + scanLine * 0.3 + dataStream * 0.5 + grid * 0.5 + border) * uOpacity;

            gl_FragColor = vec4(color, alpha * 0.6);
          }
        `,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uColor: { value: new THREE.Color(color) },
        },
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [color]
  );

  useEffect(() => {
    gsap.to(material.uniforms.uOpacity, {
      value: 1,
      duration: 1.5,
      delay: delay,
      ease: 'power2.inOut',
    });
  }, [material, delay]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation as any}
      material={material}
    >
      <planeGeometry args={[width, height]} />
    </mesh>
  );
}

// ─── Console Desk ───────────────────────────────────────────────────────────
function ConsoleDeskRow({
  position,
  rotation = [0, 0, 0],
  count = 5,
  delay = 0,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  count?: number;
  delay?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        if (mesh.material && 'opacity' in mesh.material) {
          (mesh.material as THREE.MeshStandardMaterial).opacity = 0;
          gsap.to(mesh.material, {
            opacity: 1,
            duration: 1.0,
            delay: delay + i * 0.1,
            ease: 'power2.out',
          });
        }
      });
    }
  }, [delay]);

  return (
    <group ref={groupRef} position={position} rotation={rotation as any}>
      {/* Desk surface */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[count * 1.4, 0.06, 0.7]} />
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.8}
          roughness={0.3}
          transparent
          emissive="#001830"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Glowing edge strip */}
      <mesh position={[0, 0.04, 0.34]}>
        <boxGeometry args={[count * 1.4, 0.02, 0.02]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={2}
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* LED strip on front */}
      {Array.from({ length: count * 4 }).map((_, i) => (
        <mesh key={i} position={[-count * 0.65 + i * 0.35, 0.035, 0.36]}>
          <boxGeometry args={[0.08, 0.015, 0.01]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#00ff88' : '#00d4ff'}
            emissive={i % 3 === 0 ? '#00ff88' : '#00d4ff'}
            emissiveIntensity={3}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

// ─── Blinking LED Panel ────────────────────────────────────────────────────
function BlinkingPanel({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const ledsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ledsRef.current) return;
    const t = state.clock.getElapsedTime();
    ledsRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 1.5 + Math.sin(t * (1.5 + i * 0.7) + i * 2.3) * 1.5;
      }
    });
  });

  return (
    <group position={position} rotation={rotation as any} ref={ledsRef}>
      {Array.from({ length: 12 }).map((_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        const colors = ['#00ff88', '#00d4ff', '#ff4444', '#ffaa00'];
        return (
          <mesh key={i} position={[col * 0.08 - 0.12, -row * 0.08 + 0.08, 0]}>
            <circleGeometry args={[0.02, 8]} />
            <meshStandardMaterial
              color={colors[col]}
              emissive={colors[col]}
              emissiveIntensity={2}
              transparent
              opacity={0.9}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// ─── Holographic Table ─────────────────────────────────────────────────────
function HolographicTable({
  position,
}: {
  position: [number, number, number];
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group position={position}>
      {/* Table base */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.15, 32]} />
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.9}
          roughness={0.2}
          emissive="#001020"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Glowing ring */}
      <mesh ref={ringRef} position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.02, 8, 64]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={3}
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Holographic projection cone (faint) */}
      <mesh position={[0, 0.5, 0]}>
        <coneGeometry args={[0.8, 1.5, 32, 1, true]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.03}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// ─── Main Mission Control Room ──────────────────────────────────────────────
export function MissionControlRoom({ activated = false }: { activated?: boolean }) {
  const roomRef = useRef<THREE.Group>(null);
  const lightsRef = useRef<THREE.Group>(null);

  // Sequence 1: Lights power on animation
  useEffect(() => {
    if (!activated || !lightsRef.current) return;

    lightsRef.current.children.forEach((light, i) => {
      if ('intensity' in light) {
        const spotLight = light as THREE.SpotLight;
        spotLight.intensity = 0;
        gsap.to(spotLight, {
          intensity: i < 2 ? 3 : 1.5,
          duration: 2,
          delay: 0.3 + i * 0.4,
          ease: 'power2.inOut',
        });
      }
    });
  }, [activated]);

  return (
    <group ref={roomRef}>
      {/* ── Room Structure ─────────────────────────────────────────────── */}

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial
          color="#060e1a"
          metalness={0.7}
          roughness={0.4}
          emissive="#001020"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Floor grid lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <React.Fragment key={`grid-${i}`}>
          <mesh
            position={[-10 + i * 1.2, -2.48, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.01, 24]} />
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={1}
              transparent
              opacity={0.06}
            />
          </mesh>
          <mesh
            position={[0, -2.48, -10 + i * 1.2]}
            rotation={[-Math.PI / 2, 0, Math.PI / 2]}
          >
            <planeGeometry args={[0.01, 24]} />
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={1}
              transparent
              opacity={0.06}
            />
          </mesh>
        </React.Fragment>
      ))}

      {/* Back wall */}
      <mesh position={[0, 2, -10]} receiveShadow>
        <planeGeometry args={[24, 10]} />
        <meshStandardMaterial
          color="#040a14"
          metalness={0.6}
          roughness={0.5}
        />
      </mesh>

      {/* Side walls */}
      <mesh position={[-12, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[24, 10]} />
        <meshStandardMaterial color="#040a14" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position={[12, 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[24, 10]} />
        <meshStandardMaterial color="#040a14" metalness={0.6} roughness={0.5} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 7, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#020810" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* ── Wall-mounted HUD Screens ──────────────────────────────────── */}
      <HoloScreen position={[-6, 3, -9.9]} width={3} height={2} delay={1.0} />
      <HoloScreen position={[0, 4, -9.9]} width={4} height={2.5} delay={1.3} />
      <HoloScreen position={[6, 3, -9.9]} width={3} height={2} delay={1.6} />

      {/* Side wall screens */}
      <HoloScreen position={[-11.9, 3, -4]} rotation={[0, Math.PI / 2, 0]} width={2.5} height={1.8} delay={1.8} color="#0088ff" />
      <HoloScreen position={[11.9, 3, -4]} rotation={[0, -Math.PI / 2, 0]} width={2.5} height={1.8} delay={2.0} color="#0088ff" />

      {/* ── Console Desks ─────────────────────────────────────────────── */}
      <ConsoleDeskRow position={[0, -1.8, -5]} count={6} delay={0.8} />
      <ConsoleDeskRow position={[0, -2.0, -3]} count={7} delay={1.0} />
      <ConsoleDeskRow position={[0, -2.2, -1]} count={5} delay={1.2} />

      {/* Small screens on desks */}
      {[-3, -1.5, 0, 1.5, 3].map((x, i) => (
        <HoloScreen
          key={`desk-screen-${i}`}
          position={[x, -1.2, -4.9]}
          rotation={[-0.3, 0, 0]}
          width={0.6}
          height={0.4}
          delay={1.5 + i * 0.15}
          color={i % 2 === 0 ? '#00d4ff' : '#00ff88'}
        />
      ))}

      {/* ── Blinking Control Panels ────────────────────────────────────── */}
      <BlinkingPanel position={[-4, -1.5, -4.85]} />
      <BlinkingPanel position={[4, -1.5, -4.85]} />
      <BlinkingPanel position={[-3, -1.7, -2.85]} />
      <BlinkingPanel position={[3, -1.7, -2.85]} />

      {/* ── Holographic Table (Earth Projector) ────────────────────────── */}
      <HolographicTable position={[0, -2.5, 2]} />

      {/* ── Volumetric Lighting ────────────────────────────────────────── */}
      <group ref={lightsRef}>
        {/* Main overhead spots */}
        <spotLight
          position={[0, 6.5, 0]}
          angle={0.6}
          penumbra={0.8}
          intensity={0}
          color="#00a5cc"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight
          position={[-5, 6.5, -3]}
          angle={0.5}
          penumbra={0.7}
          intensity={0}
          color="#0088ff"
          target-position={[-5, 0, -3]}
        />
        <spotLight
          position={[5, 6.5, -3]}
          angle={0.5}
          penumbra={0.7}
          intensity={0}
          color="#0088ff"
          target-position={[5, 0, -3]}
        />
        {/* Accent rim lights */}
        <pointLight position={[-10, 1, -8]} intensity={0} color="#00d4ff" distance={8} />
        <pointLight position={[10, 1, -8]} intensity={0} color="#00d4ff" distance={8} />
      </group>

      {/* Ambient fill (always on, very dim) */}
      <ambientLight intensity={0.02} color="#0a1530" />

      {/* ── Ceiling Light Fixtures ─────────────────────────────────────── */}
      {[-4, 0, 4].map((x) =>
        [-6, -2, 2].map((z) => (
          <mesh key={`fixture-${x}-${z}`} position={[x, 6.95, z]}>
            <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
          </mesh>
        ))
      )}

      {/* ── Architectural accent strips ────────────────────────────────── */}
      {/* Horizontal cyan strips on walls */}
      <mesh position={[0, 0, -9.95]}>
        <boxGeometry args={[24, 0.03, 0.02]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={3} transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, 5.5, -9.95]}>
        <boxGeometry args={[24, 0.03, 0.02]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={3} transparent opacity={0.3} />
      </mesh>

      {/* Vertical accent strips */}
      {[-8, -4, 4, 8].map((x) => (
        <mesh key={`vstrip-${x}`} position={[x, 2.5, -9.95]}>
          <boxGeometry args={[0.02, 6, 0.02]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export default MissionControlRoom;
