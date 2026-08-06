import * as THREE from 'three';

// ─── Fiber Optic Pulse Shader ──────────────────────────────────────────────────
export const fiberVertexShader = /* glsl */ `
  attribute float offset;
  varying float vOffset;
  varying vec3 vPosition;

  void main() {
    vOffset = offset;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fiberFragmentShader = /* glsl */ `
  varying float vOffset;
  varying vec3 vPosition;
  uniform float time;
  uniform vec3 color;

  void main() {
    // Moving light pulse along fibre curve
    float pulse = sin((vOffset - time * 1.5) * 12.0) * 0.5 + 0.5;
    pulse = pow(pulse, 4.0);

    vec3 finalColor = mix(color * 0.4, vec3(1.0, 0.7, 0.2), pulse);
    float alpha = 0.3 + pulse * 0.7;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

// ─── Mobile Signal Wave Shader ─────────────────────────────────────────────────
export const towerWaveVertexShader = /* glsl */ `
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const towerWaveFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  uniform vec3 color;

  void main() {
    float dist = length(vUv - vec2(0.5));
    if (dist > 0.5) discard;

    float wave = sin((dist - time * 0.4) * 40.0);
    wave = smoothstep(0.7, 1.0, wave);

    float fade = 1.0 - smoothstep(0.2, 0.5, dist);
    gl_FragColor = vec4(color, wave * fade * 0.8);
  }
`;

// ─── Satellite Beam Shader ─────────────────────────────────────────────────────
export const satelliteBeamVertexShader = /* glsl */ `
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const satelliteBeamFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;

  void main() {
    float beam = sin((vUv.y - time * 2.0) * 20.0) * 0.5 + 0.5;
    beam = pow(beam, 2.0);

    vec3 coreColor = vec3(0.7, 0.4, 1.0);
    vec3 glowColor = vec3(0.4, 0.1, 0.9);
    vec3 col = mix(glowColor, coreColor, beam);

    float edgeAlpha = 1.0 - abs(vUv.x - 0.5) * 2.0;
    edgeAlpha = pow(edgeAlpha, 3.0);

    gl_FragColor = vec4(col, (0.4 + beam * 0.6) * edgeAlpha);
  }
`;
