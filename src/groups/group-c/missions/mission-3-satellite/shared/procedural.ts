import * as THREE from 'three';

/**
 * Canvas-generated detail maps for STELLAR-1.
 *
 * These exist because the difference between "programmer 3D" and a model that
 * reads as real hardware is surface variation, not polygon count. A flat gold
 * colour reads as plastic; gold with crinkle normals and varying roughness
 * reads as multi-layer insulation. See shared/STELLAR-1.md, rule 2.
 *
 * All maps are generated once and cached — every slide shares one set.
 */

// ─── Value noise ───────────────────────────────────────────────────────────────

function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  // smoothstep
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
}

function fbm(x: number, y: number, seed: number, octaves = 5): number {
  let value = 0;
  let amplitude = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * valueNoise(x * freq, y * freq, seed + i * 17);
    freq *= 2.07;
    amplitude *= 0.5;
  }
  return value;
}

function makeCanvas(size: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function toTexture(canvas: HTMLCanvasElement, srgb = false): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ─── MLI foil: crinkle height → normal + roughness ─────────────────────────────

/**
 * Thermal blanket has a characteristic crumpled, faceted look. We build a height
 * field from ridged noise, derive a normal map from its gradient, and drive
 * roughness from the same field so creases catch light differently from flats.
 */
function foilHeight(x: number, y: number, seed: number): number {
  // Ridged noise gives sharp creases rather than soft bumps.
  const n = fbm(x * 6, y * 6, seed, 4);
  const ridged = 1 - Math.abs(n * 2 - 1);
  const large = fbm(x * 2, y * 2, seed + 91, 3);
  return ridged * 0.65 + large * 0.35;
}

let _foilCache: { normal: THREE.Texture; roughness: THREE.Texture } | null = null;

export function getFoilMaps(size = 512): { normal: THREE.Texture; roughness: THREE.Texture } {
  if (_foilCache) return _foilCache;

  const seed = 3.7;

  // Height field
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      h[y * size + x] = foilHeight(x / size, y / size, seed);
    }
  }

  // Normal map from central differences
  const { canvas: nCanvas, ctx: nCtx } = makeCanvas(size);
  const nImg = nCtx.createImageData(size, size);
  const strength = 2.6;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xl = h[y * size + ((x - 1 + size) % size)];
      const xr = h[y * size + ((x + 1) % size)];
      const yu = h[((y - 1 + size) % size) * size + x];
      const yd = h[((y + 1) % size) * size + x];

      let nx = (xl - xr) * strength;
      let ny = (yu - yd) * strength;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      const nzn = nz / len;

      const i = (y * size + x) * 4;
      nImg.data[i] = (nx * 0.5 + 0.5) * 255;
      nImg.data[i + 1] = (ny * 0.5 + 0.5) * 255;
      nImg.data[i + 2] = (nzn * 0.5 + 0.5) * 255;
      nImg.data[i + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  // Roughness: creases are rougher (0.15 flat → 0.55 crease)
  const { canvas: rCanvas, ctx: rCtx } = makeCanvas(size);
  const rImg = rCtx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = h[i];
    const rough = 0.15 + Math.pow(v, 1.4) * 0.4;
    const c = Math.round(rough * 255);
    rImg.data[i * 4] = c;
    rImg.data[i * 4 + 1] = c;
    rImg.data[i * 4 + 2] = c;
    rImg.data[i * 4 + 3] = 255;
  }
  rCtx.putImageData(rImg, 0, 0);

  _foilCache = {
    normal: toTexture(nCanvas),
    roughness: toTexture(rCanvas),
  };
  return _foilCache;
}

// ─── Solar array: cell grid, busbars, inter-cell gaps ──────────────────────────

let _solarCache: { map: THREE.Texture; roughness: THREE.Texture } | null = null;

/**
 * Solar panels are the most-recognised part of a satellite and the easiest to
 * get wrong. A flat dark-blue box reads as cardboard. Real arrays are a grid of
 * individual cells with visible busbars and gaps, and they are glassy, so the
 * roughness map matters as much as the colour.
 */
export function getSolarMaps(
  cellsX = 14,
  cellsY = 6,
  size = 1024
): { map: THREE.Texture; roughness: THREE.Texture } {
  if (_solarCache) return _solarCache;

  const { canvas, ctx } = makeCanvas(size);

  // Substrate between cells
  ctx.fillStyle = '#0a0e1c';
  ctx.fillRect(0, 0, size, size);

  const cw = size / cellsX;
  const ch = size / cellsY;
  const gap = Math.max(2, size * 0.0022);

  for (let cy = 0; cy < cellsY; cy++) {
    for (let cx = 0; cx < cellsX; cx++) {
      const x = cx * cw + gap;
      const y = cy * ch + gap;
      const w = cw - gap * 2;
      const h = ch - gap * 2;

      // Slight per-cell variation so the array isn't mechanically uniform
      const v = hash2(cx, cy, 11);
      const base = 26 + v * 10;

      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, `rgb(${base * 0.7}, ${base * 0.95}, ${base * 2.4})`);
      grad.addColorStop(0.5, `rgb(${base * 0.5}, ${base * 0.7}, ${base * 2.0})`);
      grad.addColorStop(1, `rgb(${base * 0.9}, ${base * 0.8}, ${base * 2.6})`);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      // Busbars — two thin silver lines per cell
      ctx.fillStyle = 'rgba(190, 200, 215, 0.55)';
      const bw = Math.max(1, w * 0.012);
      ctx.fillRect(x + w * 0.33, y, bw, h);
      ctx.fillRect(x + w * 0.66, y, bw, h);

      // Fine finger lines
      ctx.strokeStyle = 'rgba(150, 165, 190, 0.16)';
      ctx.lineWidth = Math.max(0.5, size * 0.0007);
      const fingers = 12;
      ctx.beginPath();
      for (let f = 1; f < fingers; f++) {
        const fy = y + (h / fingers) * f;
        ctx.moveTo(x, fy);
        ctx.lineTo(x + w, fy);
      }
      ctx.stroke();
    }
  }

  // Interconnect ribbons along the panel edges
  ctx.fillStyle = 'rgba(205, 210, 220, 0.35)';
  ctx.fillRect(0, 0, size, size * 0.008);
  ctx.fillRect(0, size - size * 0.008, size, size * 0.008);

  // Roughness — cells are glassy, substrate and busbars are not
  const { canvas: rCanvas, ctx: rCtx } = makeCanvas(size);
  rCtx.fillStyle = '#8a8a8a'; // substrate, rough
  rCtx.fillRect(0, 0, size, size);
  for (let cy = 0; cy < cellsY; cy++) {
    for (let cx = 0; cx < cellsX; cx++) {
      const x = cx * cw + gap;
      const y = cy * ch + gap;
      rCtx.fillStyle = '#2b2b2b'; // cover glass, smooth
      rCtx.fillRect(x, y, cw - gap * 2, ch - gap * 2);
    }
  }

  _solarCache = {
    map: toTexture(canvas, true),
    roughness: toTexture(rCanvas),
  };
  return _solarCache;
}

// ─── Brushed aluminium ─────────────────────────────────────────────────────────

let _metalCache: THREE.Texture | null = null;

/** Anisotropic machining marks — keeps bare metal from looking like grey plastic. */
export function getBrushedMetalRoughness(size = 512): THREE.Texture {
  if (_metalCache) return _metalCache;

  const { canvas, ctx } = makeCanvas(size);
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Stretched noise along X gives a brushed direction
      const n = fbm(x / size * 40, y / size * 240, 5.1, 3);
      const rough = 0.22 + n * 0.16;
      const c = Math.round(rough * 255);
      const i = (y * size + x) * 4;
      img.data[i] = c;
      img.data[i + 1] = c;
      img.data[i + 2] = c;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  _metalCache = toTexture(canvas);
  return _metalCache;
}

// ─── Micrometeoroid pitting (drives the `wear` parameter, slides 10–12) ────────

let _wearCache: THREE.Texture | null = null;

/**
 * A sparse mask of impact pits. Sampled against the `wear` uniform so pits
 * appear progressively rather than all at once — see shared/STELLAR-1.md.
 * Red channel holds a per-pit random threshold, green holds the pit shape.
 */
export function getWearMask(size = 512): THREE.Texture {
  if (_wearCache) return _wearCache;

  const { canvas, ctx } = makeCanvas(size);
  ctx.fillStyle = 'rgb(255, 0, 0)'; // threshold 1.0 = never appears
  ctx.fillRect(0, 0, size, size);

  const pits = 220;
  for (let i = 0; i < pits; i++) {
    const x = hash2(i, 1, 21) * size;
    const y = hash2(i, 2, 22) * size;
    const r = 1.5 + hash2(i, 3, 23) * 5;
    const threshold = hash2(i, 4, 24); // when in the wear range this pit appears

    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${Math.round(threshold * 255)}, 255, 0, 1)`);
    grad.addColorStop(0.6, `rgba(${Math.round(threshold * 255)}, 140, 0, 1)`);
    grad.addColorStop(1, 'rgba(255, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  _wearCache = toTexture(canvas);
  return _wearCache;
}

/** Frees cached maps. Call on mission unmount. */
export function disposeProceduralTextures() {
  _foilCache?.normal.dispose();
  _foilCache?.roughness.dispose();
  _solarCache?.map.dispose();
  _solarCache?.roughness.dispose();
  _metalCache?.dispose();
  _wearCache?.dispose();
  _foilCache = null;
  _solarCache = null;
  _metalCache = null;
  _wearCache = null;
}
