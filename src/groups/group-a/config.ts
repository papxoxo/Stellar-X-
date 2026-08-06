import type { GroupDefinition } from '../../engine/GroupPathwayManager';
import { groupAMissions } from './index';

export const groupAConfig: GroupDefinition = {
  id: 'group-a',
  name: 'Group A',
  gradeRange: 'Grades 3–4',
  badge: '🚀 Space Secrets',
  missions: groupAMissions,
};

export default groupAConfig;
