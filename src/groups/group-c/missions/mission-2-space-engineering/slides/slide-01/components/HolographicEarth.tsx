import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

/* ═══════════════════════════════════════════════════════════════════════════
   HolographicEarth – Production-quality procedural Earth
   PBR material · atmosphere glow · volumetric clouds · city lights
   holographic grid overlay · rises from projector table
   ═══════════════════════════════════════════════════════════════════════════ */

// ─── Earth Surface Shader ──────────────────────────────────────────────────
const earthVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const earthFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldNormal;

  uniform vec3 uSunDir;
  uniform float uTime;
  uniform float uHoloIntensity;

  // ── Noise functions ──
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p = rot * p * 2.1 + vec2(1.7, 9.2);
      a *= 0.48;
    }
    return v;
  }

  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.3 + vec2(3.2, 1.1);
      a *= 0.45;
    }
    return v;
  }

  void main() {
    vec3 viewDir = normalize(-vPosition);

    // ── Land / Ocean ──
    float continent = fbm(vUv * 7.0 + vec2(3.0, 1.0));
    float landMask = smoothstep(0.44, 0.56, continent);

    // Ocean with depth variation
    vec3 oceanDeep = vec3(0.02, 0.06, 0.18);
    vec3 oceanMid = vec3(0.04, 0.12, 0.30);
    vec3 oceanShallow = vec3(0.06, 0.20, 0.42);
    float oceanVar = fbm(vUv * 14.0 + vec2(uTime * 0.001, 0.0));
    vec3 ocean = mix(oceanDeep, mix(oceanMid, oceanShallow, oceanVar * 0.5), oceanVar * 0.3);

    // Land biomes
    float biome = fbm3(vUv * 9.0 + vec2(42.0, 17.0));
    float latFactor = abs(vUv.y - 0.5) * 2.0;
    float elevation = fbm(vUv * 12.0 + vec2(7.0, 3.0));

    vec3 tropical = vec3(0.06, 0.20, 0.04);
    vec3 temperate = vec3(0.10, 0.18, 0.06);
    vec3 desert = vec3(0.38, 0.28, 0.12);
    vec3 tundra = vec3(0.25, 0.28, 0.25);
    vec3 snow = vec3(0.88, 0.92, 0.95);
    vec3 mountain = vec3(0.22, 0.18, 0.14);

    vec3 land = mix(tropical, temperate, smoothstep(0.0, 0.3, latFactor));
    land = mix(land, desert, smoothstep(0.55, 0.7, biome) * (1.0 - latFactor));
    land = mix(land, tundra, smoothstep(0.6, 0.8, latFactor));
    land = mix(land, snow, smoothstep(0.78, 0.92, latFactor));
    land = mix(land, mountain, smoothstep(0.65, 0.8, elevation) * 0.6);

    vec3 surface = mix(ocean, land, landMask);

    // ── Normal perturbation for relief ──
    float eps = 0.002;
    float hL = fbm(vUv * 7.0 + vec2(-eps, 0.0) + vec2(3.0, 1.0));
    float hR = fbm(vUv * 7.0 + vec2(eps, 0.0) + vec2(3.0, 1.0));
    float hU = fbm(vUv * 7.0 + vec2(0.0, eps) + vec2(3.0, 1.0));
    float hD = fbm(vUv * 7.0 + vec2(0.0, -eps) + vec2(3.0, 1.0));
    vec3 perturbedNormal = normalize(vNormal + vec3((hL - hR), (hD - hU), 0.0) * 1.5 * landMask);

    // ── Lighting ──
    float diffuse = max(dot(perturbedNormal, uSunDir), 0.0);
    float ambient = 0.035;
    float terminator = smoothstep(-0.1, 0.2, dot(vNormal, uSunDir));

    // Specular on ocean
    vec3 reflDir = reflect(-uSunDir, perturbedNormal);
    float spec = pow(max(dot(viewDir, reflDir), 0.0), 80.0);
    float oceanSpec = spec * (1.0 - landMask) * 0.7 * terminator;

    // Roughness: ocean is smooth, land is rough
    float roughness = mix(0.2, 0.85, landMask);
    float finalDiffuse = ambient + diffuse * (0.5 + (1.0 - roughness) * 0.5);

    // ── City lights (night side) ──
    float nightFactor = 1.0 - smoothstep(-0.05, 0.2, diffuse);
    float cityPattern = fbm(vUv * 30.0 + vec2(5.0, 8.0));
    float cityMask = landMask * step(0.55, cityPattern);
    float cityFlicker = 0.7 + 0.3 * sin(uTime * 2.0 + cityPattern * 20.0);
    vec3 cityColor = vec3(1.0, 0.82, 0.45) * cityMask * nightFactor * cityFlicker * 1.8;

    // ── Holographic grid overlay ──
    float holoGridLon = abs(sin(vUv.x * 3.14159 * 24.0));
    float holoGridLat = abs(sin(vUv.y * 3.14159 * 12.0));
    float holoGrid = step(0.97, holoGridLon) + step(0.97, holoGridLat);
    holoGrid = clamp(holoGrid, 0.0, 1.0);
    vec3 holoColor = vec3(0.0, 0.82, 1.0) * holoGrid * uHoloIntensity * 0.15;

    // ── Combine ──
    vec3 finalColor = surface * finalDiffuse + vec3(oceanSpec) + cityColor + holoColor;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// ─── Atmosphere Fresnel Glow ───────────────────────────────────────────────
const atmoVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmoFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 uSunDir;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
    rim = pow(rim, 3.0);

    float sunFacing = max(dot(vNormal, uSunDir), 0.0);
    vec3 dayGlow = mix(vec3(0.15, 0.45, 0.95), vec3(0.4, 0.75, 1.0), sunFacing);
    vec3 nightGlow = vec3(0.03, 0.08, 0.25);
    vec3 color = mix(nightGlow, dayGlow, sunFacing * 0.7 + 0.3);

    // Add holographic cyan tint
    color = mix(color, vec3(0.0, 0.82, 1.0), 0.15);

    float alpha = rim * (0.5 + sunFacing * 0.3);
    gl_FragColor = vec4(color, alpha * 0.9);
  }
`;

// ─── Cloud Layer Shader ───────────────────────────────────────────────────
const cloudVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const cloudFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;
  uniform vec3 uSunDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.2 + vec2(1.3, 2.7); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv + vec2(uTime * 0.003, uTime * 0.001);
    float cloud = fbm(uv * 5.0);
    cloud = smoothstep(0.45, 0.7, cloud);

    float diffuse = max(dot(vNormal, uSunDir), 0.0);
    float light = 0.3 + diffuse * 0.7;

    vec3 cloudColor = vec3(0.92, 0.94, 0.98) * light;

    // Add subtle holographic tint
    cloudColor = mix(cloudColor, vec3(0.7, 0.9, 1.0), 0.08);

    gl_FragColor = vec4(cloudColor, cloud * 0.55);
  }
`;

// ─── Main Component ───────────────────────────────────────────────────────
export function HolographicEarth({
  activated = false,
  onClick,
}: {
  activated?: boolean;
  onClick?: () => void;
}) {
  const earthGroupRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  const sunDir = useMemo(() => new THREE.Vector3(1.5, 0.8, 1).normalize(), []);

  // ── Geometries ──
  const earthGeo = useMemo(() => new THREE.SphereGeometry(2.8, 128, 64), []);
  const cloudGeo = useMemo(() => new THREE.SphereGeometry(2.88, 64, 32), []);
  const atmoGeo = useMemo(() => new THREE.SphereGeometry(3.1, 64, 32), []);

  // ── Materials ──
  const earthMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertexShader,
        fragmentShader: earthFragmentShader,
        uniforms: {
          uSunDir: { value: sunDir },
          uTime: { value: 0 },
          uHoloIntensity: { value: 0.5 },
        },
      }),
    [sunDir]
  );

  const cloudMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: cloudVertexShader,
        fragmentShader: cloudFragmentShader,
        uniforms: {
          uSunDir: { value: sunDir },
          uTime: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    [sunDir]
  );

  const atmoMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmoVertexShader,
        fragmentShader: atmoFragmentShader,
        uniforms: {
          uSunDir: { value: sunDir },
        },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [sunDir]
  );

  // ── Sequence 1: Earth rises from projector ──
  useEffect(() => {
    if (!activated || !earthGroupRef.current) return;

    earthGroupRef.current.position.y = -4;
    earthGroupRef.current.scale.setScalar(0.01);

    gsap.to(earthGroupRef.current.position, {
      y: 1.5,
      duration: 2.5,
      delay: 0.8,
      ease: 'power3.out',
    });
    gsap.to(earthGroupRef.current.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 2.5,
      delay: 0.8,
      ease: 'power3.out',
    });
  }, [activated]);

  // ── Animation loop ──
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (earthMaterial) earthMaterial.uniforms.uTime.value = t;
    if (cloudMaterial) cloudMaterial.uniforms.uTime.value = t;

    // Slow Earth rotation
    if (earthRef.current) earthRef.current.rotation.y = t * 0.03;
    // Cloud layer rotates slightly faster
    if (cloudRef.current) cloudRef.current.rotation.y = t * 0.04;
  });

  return (
    <group ref={earthGroupRef} position={[0, 1.5, 2]}>
      {/* Earth surface */}
      <mesh
        ref={earthRef}
        geometry={earthGeo}
        material={earthMaterial}
        onClick={onClick}
        renderOrder={5}
      >
        {/* Invisible expanded hitbox for easier clicking */}
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudRef} geometry={cloudGeo} material={cloudMaterial} renderOrder={6} />

      {/* Atmosphere glow */}
      <mesh geometry={atmoGeo} material={atmoMaterial} renderOrder={7} />

      {/* Holographic projector base ring glow */}
      <mesh position={[0, -3.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.03, 8, 64]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={4}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Projector beam cone */}
      <mesh position={[0, -1.8, 0]}>
        <coneGeometry args={[1.6, 3.0, 32, 1, true]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.025}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default HolographicEarth;
