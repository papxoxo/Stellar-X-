import type { GroupDefinition } from '../../engine/GroupPathwayManager';
import { groupCMissions } from './index';

export const groupCConfig: GroupDefinition = {
  id: 'group-c',
  name: 'Group C',
  gradeRange: 'Grades 7–9',
  badge: '⚙️ Space Engineering',
  missions: groupCMissions,
};

export default groupCConfig;
