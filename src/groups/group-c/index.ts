import type { MissionPackage } from '../../types/mission';
import stellarVoyage from './missions/mission-1-stellar-voyage';
import mission2 from './missions/mission-2-space-engineering';
import mission3 from './missions/mission-3-satellite';
import mission4 from './missions/mission-4';
import mission5 from './missions/mission-5';

export const groupCMissions: MissionPackage[] = [
  stellarVoyage,
  mission2,
  mission3,
  mission4,
  mission5,
];

export default groupCMissions;
