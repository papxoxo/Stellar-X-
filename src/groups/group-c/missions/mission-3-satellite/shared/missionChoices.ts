/**
 * The learner's decisions, carried across slides.
 *
 * Slide 3 picks an orbit, slide 5 picks a payload, slide 7 records test
 * repairs, slide 8 records insertion accuracy, slide 10 the retirement year,
 * slide 11 the disposal method. Later slides read these back, which is what
 * turns the mission from a sequence into a story.
 */

export interface MissionChoices {
  orbitKm: number;
  orbitBand: string;
  payload: string;
  payloadLabel: string;
  testsFailed: number;
  insertionAccuracy: number; // 0..1
  retirementYear: number;
  fuelAtRetirement: number; // percent
  disposal: string;
}

const KEY = 'stellar_group_c_mission_3_choices';

const DEFAULTS: MissionChoices = {
  orbitKm: 700,
  orbitBand: 'LEO',
  payload: 'camera',
  payloadLabel: 'Optical Camera',
  testsFailed: 0,
  insertionAccuracy: 1,
  retirementYear: 13,
  fuelAtRetirement: 18,
  disposal: 'deorbit',
};

export function getMissionChoices(): MissionChoices {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

export function setMissionChoice<K extends keyof MissionChoices>(key: K, value: MissionChoices[K]) {
  try {
    const current = getMissionChoices();
    localStorage.setItem(KEY, JSON.stringify({ ...current, [key]: value }));
  } catch {
    /* storage unavailable — the mission still runs, just without continuity */
  }
}

export function resetMissionChoices() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
