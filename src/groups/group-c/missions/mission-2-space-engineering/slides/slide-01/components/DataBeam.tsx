import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─── Beam Shader (Pulsing Data) ────────────────────────────────────────────
const beamVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const beamFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uSpeed;
  uniform float uGlitch;

  float hash(float n) { return fract(sin(n) * 1e4); }

  void main() {
    // Pulse effect
    float pulse = sin(vUv.x * 15.0 - uTime * uSpeed * 2.0) * 0.5 + 0.5;
    pulse = pow(pulse, 3.0);

    // Packets
    float packetPhase = fract(vUv.x * 20.0 - uTime * uSpeed * 4.0);
    float packet = smoothstep(0.8, 1.0, packetPhase) * smoothstep(1.0, 0.9, packetPhase);

    // Edge
    float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
    edge = smoothstep(0.0, 1.0, edge);

    float glitchOffset = 0.0;
    if (uGlitch > 0.0) {
      glitchOffset = (hash(floor(vUv.x * 30.0 + uTime * 10.0)) - 0.5) * uGlitch;
      edge *= step(0.3, hash(floor(vUv.x * 40.0 + uTime * 5.0)));
    }

    float core = edge * (0.3 + pulse * 0.5 + packet * 1.5);
    vec3 glowColor = uColor * (core + glitchOffset);

    float endFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);

    gl_FragColor = vec4(glowColor, core * uOpacity * endFade);
  }
`;

// ─── Photon Packet Material (Diagnostics) ──────────────────────────────────
const photonVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const photonFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uProgress;
  uniform vec3 uColor;
  
  void main() {
    // Packet is a small bright spot that travels along the path
    float dist = abs(vUv.x - uProgress);
    float glow = smoothstep(0.05, 0.0, dist);
    float core = smoothstep(0.01, 0.0, dist);
    
    // Y-axis fading
    float yGlow = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
    
    float intensity = (glow * 0.5 + core * 1.5) * yGlow;
    
    // Only show packet within 0..1 range
    float mask = step(0.0, uProgress) * step(uProgress, 1.0);
    
    gl_FragColor = vec4(uColor, intensity * mask);
  }
`;

interface DataBeamProps {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color?: string;
  speed?: number;
  glitch?: number;
  curveHeight?: number;
  paused?: boolean;
  opacity?: number;
  isPhotonMode?: boolean; // If true, uses the diagnostics photon animation
  photonProgress?: number; // 0 to 1
}

export function DataBeam({
  start,
  end,
  color = '#00d4ff',
  speed = 1.0,
  glitch = 0.0,
  curveHeight = 1.0,
  paused = false,
  opacity = 1.0,
  isPhotonMode = false,
  photonProgress = 0,
}: DataBeamProps) {

  const geometry = useMemo(() => {
    const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    midPoint.y += curveHeight;

    const curve = new THREE.QuadraticBezierCurve3(start, midPoint, end);
    return new THREE.TubeGeometry(curve, 50, 0.03, 8, false);
  }, [start, end, curveHeight]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: isPhotonMode ? photonVertexShader : beamVertexShader,
      fragmentShader: isPhotonMode ? photonFragmentShader : beamFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: opacity },
        uSpeed: { value: speed },
        uGlitch: { value: glitch },
        uProgress: { value: photonProgress },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  }, [color, opacity, speed, glitch, isPhotonMode, photonProgress]);

  useFrame((_state, delta) => {
    if (!paused) material.uniforms.uTime.value += delta;
    material.uniforms.uOpacity.value = opacity;
    if (isPhotonMode) {
      material.uniforms.uProgress.value = photonProgress;
    }
  });

  return (
    <mesh geometry={geometry}>
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export function NetworkBeams({
  paused = false,
  activated = false,
  diagnosticsPhase = 0,
  photonProgress = 0,
}: {
  paused?: boolean;
  activated?: boolean;
  diagnosticsPhase?: number; // 0=none, 1=Ship->Sat, 2=Sat->Mesh, 3=Mesh->Ground
  photonProgress?: number;
}) {
  // Define positions based on scene layout
  const shipPos = new THREE.Vector3(2.5, -1.5, 4);
  const groundPos = new THREE.Vector3(-2.0, 3.2, 3.5);
  const sat1Pos = new THREE.Vector3(4.2, 1.5, 2); // Approximation of LEO Sat 1
  const sat2Pos = new THREE.Vector3(0, 5.7, 2); // Approximation of LEO Sat 2 (Mesh)
  
  // GEO position for background comparison context
  const geoPos = new THREE.Vector3(-8, 6, -10);
  const earthCenter = new THREE.Vector3(0, 1.5, 2);

  if (!activated) return null;

  return (
    <group>
      {/* Default background beams (only show if not running diagnostics) */}
      {diagnosticsPhase === 0 && (
        <>
          <DataBeam 
            start={shipPos} 
            end={sat1Pos} 
            color="#00d4ff" 
            speed={2.0} 
            curveHeight={0.2}
            paused={paused}
            opacity={0.6}
          />
          {/* Subtle connection to GEO to show it exists */}
          <DataBeam 
            start={earthCenter} 
            end={geoPos} 
            color="#ff8800" 
            speed={0.5} 
            curveHeight={0}
            paused={paused}
            opacity={0.1}
          />
        </>
      )}

      {/* Diagnostics Sequence Beams */}
      {diagnosticsPhase === 1 && (
        <DataBeam 
          start={shipPos} 
          end={sat1Pos} 
          color="#00ffaa"
          isPhotonMode
          photonProgress={photonProgress}
          curveHeight={0.2}
        />
      )}
      {diagnosticsPhase === 2 && (
        <DataBeam 
          start={sat1Pos} 
          end={sat2Pos} 
          color="#00ffaa"
          isPhotonMode
          photonProgress={photonProgress}
          curveHeight={0.5}
        />
      )}
      {diagnosticsPhase === 3 && (
        <DataBeam 
          start={sat2Pos} 
          end={groundPos} 
          color="#00ffaa"
          isPhotonMode
          photonProgress={photonProgress}
          curveHeight={0.5}
        />
      )}
    </group>
  );
}

export default NetworkBeams;
