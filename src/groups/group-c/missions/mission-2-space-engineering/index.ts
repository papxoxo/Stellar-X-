import type { MissionPackage } from '../../../../types/mission';
import { config } from './mission.config';
import Mission from './Mission';

export const mission2SpaceEngineering: MissionPackage = {
  config,
  introduction: [],
  quizzes: [],
  truthOrBluff: [],
  EntryComponent: Mission,
};

export default mission2SpaceEngineering;
