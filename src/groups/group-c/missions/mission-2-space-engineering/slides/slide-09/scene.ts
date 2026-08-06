import * as THREE from 'three';

export const pinPulseVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const pinPulseFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;

  void main() {
    float dist = length(vUv - vec2(0.5));
    if (dist > 0.5) discard;

    float wave = sin((dist - time * 0.5) * 20.0);
    wave = smoothstep(0.7, 1.0, wave);

    gl_FragColor = vec4(vec3(0.0, 0.9, 1.0), wave * (1.0 - dist * 2.0));
  }
`;
