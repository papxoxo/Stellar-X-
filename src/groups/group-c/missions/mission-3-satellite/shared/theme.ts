/**
 * Mission 3 theme tokens.
 *
 * Matches Mission 1 / Mission 2: cyan primary, purple accent, Orbitron display
 * type, Inter body type, near-black space background.
 */

export const THEME = {
  // Brand
  cyan: '#00d4ff',
  purple: '#8b5cf6',
  emerald: '#10b981',
  amber: '#ffa726',
  gold: '#c8962e',
  danger: '#ef4444',
  bg: '#020408',

  // Scene lighting (see shared/STELLAR-1.md — "Lighting requirements")
  sunColor: '#fff4e6',
  sunIntensity: 3.0,
  earthFill: '#4a7fd4',
  earthFillIntensity: 0.4,
  rimColor: '#8fb4ff',
  rimIntensity: 0.6,

  // Materials
  mliGold: '#c8962e',
  mliSilver: '#c9ccd1',
  aluminium: '#9aa0a6',
  radiatorWhite: '#eef1f4',
  dishWhite: '#e8eaed',
  anodisedBlack: '#141619',
  nozzleScorch: '#3a3230',
  kapton: '#b8862b',
} as const;

/** Section colours, shared between slide 2's services and slide 3's families. */
export const SERVICE_COLORS = {
  communication: '#00d4ff',
  navigation: '#8b5cf6',
  weather: '#10b981',
  broadcast: '#ffa726',
} as const;

export type ServiceKey = keyof typeof SERVICE_COLORS;
