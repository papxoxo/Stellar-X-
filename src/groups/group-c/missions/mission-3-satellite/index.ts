import type { MissionPackage } from '../../../../types/mission';
import { config } from './mission.config';
import Mission from './Mission';

/**
 * NOTE: do not add `export { Mission } from './Mission'` here.
 *
 * There is an unavoidable module cycle — MissionState imports
 * GroupPathwayManager (to mark the mission complete), which imports
 * groups/group-c/index.ts, which imports this file, which imports Mission.tsx,
 * which imports MissionState. A re-export binding is evaluated at module-init
 * time and blows up on that cycle with "Cannot access 'Mission' before
 * initialization". Referencing `Mission` inside the object literal below is
 * deferred and safe. Mission 2's index.ts has the same shape for the same
 * reason.
 */
export const mission3Satellite: MissionPackage = {
  config,
  introduction: [],
  quizzes: [],
  truthOrBluff: [],
  EntryComponent: Mission,
};

export default mission3Satellite;
