import type { MissionPackage, MissionConfig } from '../types/mission';
import { groupPathwayManager } from './GroupPathwayManager';

class MissionRegistry {
  private activeMissionId: string = 'stellar-voyage';

  public getMission(id: string = this.activeMissionId): MissionPackage | undefined {
    const activeGroup = groupPathwayManager.getActiveGroupId();
    return groupPathwayManager.getMissionPackage(activeGroup, id);
  }

  public getAllMissionConfigs(): MissionConfig[] {
    return groupPathwayManager.getGroupMissionConfigs();
  }

  public loadMission(id: string): MissionPackage | undefined {
    this.activeMissionId = id;
    return this.getMission(id);
  }

  public getActiveMissionId(): string {
    return this.activeMissionId;
  }

  public getActiveMission(): MissionPackage | undefined {
    return this.getMission(this.activeMissionId);
  }
}

export const missionRegistry = new MissionRegistry();
export const loadMission = (id: string) => missionRegistry.loadMission(id);
