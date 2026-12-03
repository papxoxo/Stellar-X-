import type { MissionPackage, MissionConfig } from '../types/mission';
import { groupAMissions } from '../groups/group-a';
import { groupBMissions } from '../groups/group-b';
import { groupCMissions } from '../groups/group-c';

export interface GroupDefinition {
  id: string; // 'group-a' | 'group-b' | 'group-c'
  name: string;
  gradeRange: string;
  badge: string;
  missions: MissionPackage[];
}

export const GROUPS_CATALOG: Record<string, GroupDefinition> = {
  'group-a': {
    id: 'group-a',
    name: 'Group A',
    gradeRange: 'Grades 3–4',
    badge: '🚀 Space Secrets',
    missions: groupAMissions,
  },
  'group-b': {
    id: 'group-b',
    name: 'Group B',
    gradeRange: 'Grades 5–6',
    badge: '🛰️ Space Tech Explained',
    missions: groupBMissions,
  },
  'group-c': {
    id: 'group-c',
    name: 'Group C',
    gradeRange: 'Grades 7–9',
    badge: '⚙️ Space Engineering',
    missions: groupCMissions,
  },
};

class GroupPathwayManager {
  private activeGroupId: string = 'group-a';
  private completedMissionsByGroup: Map<string, Set<string>> = new Map();

  constructor() {
    this.loadProgressFromStorage();
  }

  public getGroupStorageKey(groupId: string = this.activeGroupId): string {
    return `stellar_group_${groupId}_progress_v2`;
  }

  private loadProgressFromStorage(): void {
    try {
      const activeGroupRaw = localStorage.getItem('stellar_active_group_id_v2');
      if (activeGroupRaw && GROUPS_CATALOG[activeGroupRaw]) {
        this.activeGroupId = activeGroupRaw;
      }

      Object.keys(GROUPS_CATALOG).forEach((gid) => {
        const raw = localStorage.getItem(this.getGroupStorageKey(gid));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.completedMissionIds) {
            this.completedMissionsByGroup.set(gid, new Set(parsed.completedMissionIds));
          }
        }
      });
    } catch (e) {
      console.warn('Failed to load group pathway progress:', e);
    }
  }

  public resetAllProgress(): void {
    this.completedMissionsByGroup.clear();
    this.activeGroupId = 'group-a';

    try {
      // Clear every stellar_ key from localStorage to ensure all slide progress & missions reset from scratch
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('stellar_')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key));
      console.log('📌 [DEBUG LOG] All group pathway & mission progress reset successfully.');
    } catch (e) {
      console.warn('Failed to clear group pathway storage:', e);
    }
  }

  public saveProgressToStorage(): void {
    try {
      localStorage.setItem('stellar_active_group_id_v2', this.activeGroupId);

      this.completedMissionsByGroup.forEach((set, gid) => {
        const key = this.getGroupStorageKey(gid);
        const existingRaw = localStorage.getItem(key);
        const existing = existingRaw ? JSON.parse(existingRaw) : {};
        localStorage.setItem(
          key,
          JSON.stringify({
            ...existing,
            completedMissionIds: Array.from(set),
            lastSavedTime: Date.now(),
          })
        );
      });
    } catch (e) {
      console.warn('Failed to save group pathway progress:', e);
    }
  }

  public setActiveGroup(groupId: string): void {
    if (GROUPS_CATALOG[groupId]) {
      this.activeGroupId = groupId;
      this.saveProgressToStorage();
    }
  }

  public getActiveGroupId(): string {
    return this.activeGroupId;
  }

  public getActiveGroupDefinition(): GroupDefinition {
    return GROUPS_CATALOG[this.activeGroupId] || GROUPS_CATALOG['group-a'];
  }

  public isMissionCompleted(groupId: string, missionId: string): boolean {
    const groupCompleted = this.completedMissionsByGroup.get(groupId);
    return groupCompleted ? groupCompleted.has(missionId) : false;
  }

  public markMissionCompleted(groupId: string, missionId: string): void {
    if (!this.completedMissionsByGroup.has(groupId)) {
      this.completedMissionsByGroup.set(groupId, new Set());
    }
    this.completedMissionsByGroup.get(groupId)!.add(missionId);

    // Generic nextMissionId unlock evaluation
    const pkg = this.getMissionPackage(groupId, missionId);
    if (pkg && pkg.config.nextMissionId) {
      console.log(`Unlocked next mission: ${pkg.config.nextMissionId} for group ${groupId}`);
    }

    this.saveProgressToStorage();
  }

  /**
   * Get title of next unlocked mission for AIRA guidance
   */
  public getNextUnlockedMissionTitle(groupId: string = this.activeGroupId): string {
    const configs = this.getGroupMissionConfigs(groupId);
    const nextMission = configs.find((m) => m.isUnlocked && !this.isMissionCompleted(groupId, m.id));
    return nextMission ? nextMission.title : 'All Missions Completed!';
  }

  /**
   * Sequential Unlock Rule per Group:
   * 1. Stellar Voyage (index 0) is ALWAYS unlocked for every group by default.
   * 2. Mission N (index N > 0) is unlocked if Mission N-1 is completed in THIS group
   *    or if specified as nextMissionId by a completed mission.
   *
   * NOTE: Sequential unlock rule is currently DISABLED for Group C as requested.
   * Set DISABLE_GROUP_C_SEQUENTIAL_UNLOCK to false to re-enable.
   */
  public getGroupMissionConfigs(groupId: string = this.activeGroupId): MissionConfig[] {
    const groupDef = GROUPS_CATALOG[groupId] || GROUPS_CATALOG['group-a'];
    const missions = groupDef.missions;

    // Set to false when requested to re-enable sequential unlocking for Group C
    const DISABLE_GROUP_C_SEQUENTIAL_UNLOCK = true;

    return missions.map((pkg, index) => {
      let isUnlocked = false;

      if (groupId === 'group-c' && DISABLE_GROUP_C_SEQUENTIAL_UNLOCK) {
        isUnlocked = true;
      } else if (index === 0) {
        // Foundation mission (Stellar Voyage) is always unlocked
        isUnlocked = true;
      } else {
        // Unlock Mission N if Mission N-1 (or any preceding mission pointing to it via nextMissionId) is completed in THIS group
        const prevPkg = missions[index - 1];
        const isPrevCompleted = this.isMissionCompleted(groupId, prevPkg.config.id);
        const isTargetOfPrev = prevPkg.config.nextMissionId === pkg.config.id;

        isUnlocked = isPrevCompleted && (isTargetOfPrev || index > 0);
      }

      return {
        ...pkg.config,
        isUnlocked,
      };
    });
  }

  public getMissionPackage(groupId: string, missionId: string): MissionPackage | undefined {
    const groupDef = GROUPS_CATALOG[groupId];
    if (!groupDef) return undefined;
    return groupDef.missions.find((pkg) => pkg.config.id === missionId);
  }
}

export const groupPathwayManager = new GroupPathwayManager();
