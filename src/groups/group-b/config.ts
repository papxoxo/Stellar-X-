import type { GroupDefinition } from '../../engine/GroupPathwayManager';
import { groupBMissions } from './index';

export const groupBConfig: GroupDefinition = {
  id: 'group-b',
  name: 'Group B',
  gradeRange: 'Grades 5–6',
  badge: '🛰️ Space Tech Explained',
  missions: groupBMissions,
};

export default groupBConfig;
