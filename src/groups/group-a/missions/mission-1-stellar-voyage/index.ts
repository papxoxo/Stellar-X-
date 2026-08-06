import type { MissionPackage } from '../../../../types/mission';
import { config } from './config';
import { introduction } from './content/introduction';
import { quizzes } from './content/quizzes';
import { truthOrBluff } from './content/truthOrBluff';
import Mission from './Mission';

export { config } from './config';
export { introduction } from './content/introduction';
export { quizzes } from './content/quizzes';
export { truthOrBluff } from './content/truthOrBluff';
export { Mission } from './Mission';

export const stellarVoyageMission: MissionPackage = {
  config,
  introduction,
  quizzes,
  truthOrBluff,
  EntryComponent: Mission,
};

export default stellarVoyageMission;
