import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════════════════════════════════
   DustParticles – Subtle floating dust motes inside Mission Control
   ═══════════════════════════════════════════════════════════════════════════ */

const DUST_COUNT = 200;

const dustVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aSpeed;
  varying float vAlpha;
  uniform float uTime;

  void main() {
    vAlpha = aAlpha;

    // Gentle drifting motion
    vec3 pos = position;
    pos.x += sin(uTime * aSpeed * 0.3 + position.y * 2.0) * 0.15;
    pos.y += sin(uTime * aSpeed * 0.2 + position.x * 1.5) * 0.1 + uTime * aSpeed * 0.02;
    pos.z += cos(uTime * aSpeed * 0.25 + position.z * 1.8) * 0.12;

    // Wrap around vertically
    pos.y = mod(pos.y + 5.0, 10.0) - 5.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (80.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const dustFragmentShader = /* glsl */ `
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    float brightness = 1.0 - smoothstep(0.0, 0.5, dist);
    brightness = pow(brightness, 2.0);

    vec3 color = vec3(0.6, 0.8, 1.0);
    gl_FragColor = vec4(color, brightness * vAlpha * 0.15);
  }
`;

export function DustParticles() {

  const { geometry } = useMemo(() => {
    const positions = new Float32Array(DUST_COUNT * 3);
    const sizes = new Float32Array(DUST_COUNT);
    const alphas = new Float32Array(DUST_COUNT);
    const speeds = new Float32Array(DUST_COUNT);

    for (let i = 0; i < DUST_COUNT; i++) {
      // Distribute within Mission Control room volume
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;

      sizes[i] = 1.0 + Math.random() * 2.5;
      alphas[i] = 0.2 + Math.random() * 0.8;
      speeds[i] = 0.3 + Math.random() * 0.7;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    return { geometry: geo };
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dustVertexShader,
        fragmentShader: dustFragmentShader,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <points geometry={geometry} material={material} renderOrder={10} />
  );
}

export default DustParticles;
