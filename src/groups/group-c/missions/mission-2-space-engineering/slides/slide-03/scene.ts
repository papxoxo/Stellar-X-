import * as THREE from 'three';

// ─── Animated Pulse Signal Beam Shader ─────────────────────────────────────────
export const geoSignalVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const geoSignalFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  uniform vec3 beamColor;

  void main() {
    // Pulse packet moving along line
    float pulse = sin((vUv.y * 3.0 - time * 2.5) * 6.28318) * 0.5 + 0.5;
    pulse = pow(pulse, 3.0);

    vec3 col = mix(beamColor * 0.5, vec3(1.0, 1.0, 1.0), pulse * 0.7);
    float alpha = 0.3 + pulse * 0.7;

    gl_FragColor = vec4(col, alpha);
  }
`;
