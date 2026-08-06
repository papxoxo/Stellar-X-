import * as THREE from 'three';

export const splitScreenVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const splitScreenFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;

  void main() {
    float line = smoothstep(0.495, 0.5, vUv.x) - smoothstep(0.5, 0.505, vUv.x);
    vec3 col = mix(vec3(0.0), vec3(0.0, 0.8, 1.0), line);
    gl_FragColor = vec4(col, line * 0.8);
  }
`;
