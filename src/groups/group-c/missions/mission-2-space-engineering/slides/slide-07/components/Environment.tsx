import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function createStarfield(count = 3000): {
  positions: Float32Array;
  sizes: Float32Array;
  alphas: Float32Array;
} {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r = 180 + Math.random() * 120;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    sizes[i] = 0.2 + Math.random() * 0.8;
    alphas[i] = 0.3 + Math.random() * 0.7;
  }

  return { positions, sizes, alphas };
}

const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 sunDirection;
  uniform float time;
  void main() {
    vec3 viewDir = normalize(-vPosition);
    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
    rim = pow(rim, 2.5);
    float sunFacing = max(dot(vNormal, sunDirection), 0.0);
    vec3 dayColor = mix(vec3(0.1, 0.4, 0.9), vec3(0.4, 0.7, 1.0), sunFacing);
    vec3 nightColor = vec3(0.05, 0.1, 0.3);
    vec3 atmosphereColor = mix(nightColor, dayColor, sunFacing * 0.6 + 0.4);
    float alpha = rim * (0.6 + sunFacing * 0.3);
    gl_FragColor = vec4(atmosphereColor, alpha * 0.85);
  }
`;

const earthVertexShader = /* glsl */ `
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

const earthFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 sunDirection;
  uniform float time;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.1 + vec2(1.7, 9.2); a *= 0.5; }
    return v;
  }

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float landMask = smoothstep(0.48, 0.55, fbm(vUv * 6.0 + vec2(time * 0.002, 0.0)));
    vec3 ocean = mix(vec3(0.04, 0.09, 0.22), vec3(0.06, 0.18, 0.40), fbm(vUv * 12.0) * 0.4);
    vec3 land = mix(vec3(0.12, 0.22, 0.08), vec3(0.35, 0.25, 0.10), fbm(vUv * 8.0));
    vec3 surfaceColor = mix(ocean, land, landMask);
    float cloud = smoothstep(0.52, 0.65, fbm(vUv * 5.0 + vec2(time * 0.005, time * 0.003)));
    surfaceColor = mix(surfaceColor, vec3(0.9, 0.92, 0.95), cloud * 0.8);
    float diffuse = max(dot(vNormal, sunDirection), 0.0);
    gl_FragColor = vec4(surfaceColor * (0.05 + diffuse * 0.95), 1.0);
  }
`;

// ─── Earth Globe (Cached Geometry & Material) ───────────────────────────────────
export function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const sunDir = useMemo(() => new THREE.Vector3(1.5, 0.5, 1).normalize(), []);
  const geometry = useMemo(() => new THREE.SphereGeometry(4, 96, 64), []);
  const earthMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertexShader,
        fragmentShader: earthFragmentShader,
        uniforms: { sunDirection: { value: sunDir }, time: { value: 0 } },
        depthWrite: true,
      }),
    [sunDir]
  );

  useFrame((state) => {
    if (materialRef.current) materialRef.current.uniforms.time.value = state.clock.getElapsedTime();
    if (earthRef.current) earthRef.current.rotation.y = state.clock.getElapsedTime() * 0.04;
  });

  return (
    <mesh ref={earthRef} geometry={geometry} material={earthMaterial} renderOrder={1} />
  );
}

// ─── Atmosphere Glow (Cached Geometry & Material) ──────────────────────────────
export function Atmosphere() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const sunDir = useMemo(() => new THREE.Vector3(1.5, 0.5, 1).normalize(), []);
  const geometry = useMemo(() => new THREE.SphereGeometry(4.35, 64, 32), []);
  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        uniforms: { sunDirection: { value: sunDir }, time: { value: 0 } },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [sunDir]
  );

  useFrame((state) => {
    if (materialRef.current) materialRef.current.uniforms.time.value = state.clock.getElapsedTime();
  });

  return (
    <mesh geometry={geometry} material={atmosphereMaterial} renderOrder={2} />
  );
}

export function Starfield() {
  const { positions, sizes, alphas } = useMemo(() => createStarfield(3000), []);
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    return geo;
  }, [positions, sizes, alphas]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: `attribute float size; attribute float alpha; varying float vAlpha; void main() { vAlpha = alpha; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * (200.0 / -mvPosition.z); gl_Position = projectionMatrix * mvPosition; }`,
        fragmentShader: `varying float vAlpha; void main() { vec2 uv = gl_PointCoord - 0.5; float dist = length(uv); if (dist > 0.5) discard; float brightness = 1.0 - smoothstep(0.0, 0.5, dist); gl_FragColor = vec4(vec3(0.9, 0.95, 1.0), brightness * vAlpha); }`,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  return <points geometry={geometry} material={material} renderOrder={0} />;
}

export function NebulaDust() {
  return null;
}

export function SunLight() {
  return (
    <>
      <directionalLight position={[15, 5, 10]} intensity={1.8} color="#fff8e7" />
      <ambientLight intensity={0.04} color="#0a0a2a" />
    </>
  );
}
