import * as THREE from 'three';

export const exhaustPlumeVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const exhaustPlumeFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;

  void main() {
    float flame = sin((vUv.y * 10.0 - time * 8.0));
    flame = smoothstep(0.2, 0.9, flame);

    vec3 color = mix(vec3(1.0, 0.5, 0.1), vec3(1.0, 0.9, 0.4), flame);
    float alpha = (1.0 - vUv.y) * flame;

    gl_FragColor = vec4(color, alpha);
  }
`;
