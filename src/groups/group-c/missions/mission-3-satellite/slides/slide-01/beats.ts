import type { Beat } from '../../shared/useBeatSequence';

/**
 * Slide 01 beat sequence — see slide-01.md, "Beat Sequence".
 *
 * B3 (question) and B4 (explore) are the two hold points; everything else
 * flows. B3 holds for the 15–20 second class discussion, B4 holds until all
 * three objects have been inspected.
 */
export const SLIDE_01_BEATS: Beat[] = [
  { id: 'earth-wide', advance: 'auto', duration: 3200 },
  { id: 'satellite-enters', advance: 'auto', duration: 5200 },
  { id: 'identify', advance: 'auto', duration: 4600 },
  { id: 'question', advance: 'trainer' },
  { id: 'explore', advance: 'interaction' },
  { id: 'reveal', advance: 'auto', duration: 6000 },
  { id: 'hook', advance: 'auto', duration: 7000 },
  { id: 'zoom-out', advance: 'trainer' },
];

/** Camera keyframes per beat: position + look-at target. */
export const SLIDE_01_CAMERA: Record<
  string,
  { position: [number, number, number]; target: [number, number, number]; duration: number }
> = {
  // Wide establishing shot — both Earth and the incoming satellite visible
  'earth-wide': { position: [0, 3.0, 22], target: [0, 0, 0], duration: 3.2 },
  // Camera tracks the satellite sweeping into orbit
  'satellite-enters': { position: [5.0, 2.8, 16], target: [2, 1.0, 0], duration: 5.0 },
  // Close on the satellite floating above Earth — clearly in orbit
  identify: { position: [6.0, 3.2, 10], target: [4.0, 1.5, 0], duration: 4.4 },
  // Pull back slightly for the question — both Earth curve + satellite visible
  question: { position: [4.0, 2.8, 12], target: [2.0, 0.8, 0], duration: 2.5 },
  // Wide overhead to see all three objects: Earth, Moon, STELLAR-1
  explore: { position: [0, 4.5, 24], target: [0, 0.5, 0], duration: 3.0 },
  // Moderate pull-back for the concept reveal card
  reveal: { position: [0, 3.0, 20], target: [0, 0.2, 0], duration: 3.0 },
  // Slightly closer, dramatic angle for the "it has a job" hook
  hook: { position: [5.0, 2.0, 10], target: [3.0, 1.2, 0], duration: 3.4 },
  // Big zoom out — Earth surrounded by the satellite fleet
  'zoom-out': { position: [0, 8, 48], target: [0, 0, 0], duration: 5.5 },
};
