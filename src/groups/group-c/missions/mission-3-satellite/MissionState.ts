import { useState, useCallback, useEffect } from 'react';
import { TOTAL_SLIDES } from './slides/manifest';

/**
 * GroupPathwayManager is imported lazily, not at module scope.
 *
 * Statically importing it creates a module cycle:
 *   MissionState → GroupPathwayManager → groups/group-c/index
 *   → mission-3-satellite/index → Mission.tsx → MissionState
 *
 * which fails at init with "Cannot access 'Mission' before initialization".
 * Deferring the import to the moment the mission is actually completed breaks
 * the cycle without changing behaviour.
 */
async function markMissionCompleted() {
  try {
    const { groupPathwayManager } = await import('../../../../engine/GroupPathwayManager');
    groupPathwayManager.markMissionCompleted('group-c', 'mission-3-satellite');
  } catch (e) {
    console.warn('Failed to mark Mission 3 complete:', e);
  }
}

export type MissionViewMode = 'overview' | 'slides' | 'complete';

export interface Mission3SavedProgress {
  currentSlide: number;
  completedSlides: number;
  isCompleted: boolean;
  totalSlides: number;
  lastSavedTime: number;
}

const STORAGE_KEY = 'stellar_group_c_mission_3_progress';

function emptyProgress(totalSlidesCount: number): Mission3SavedProgress {
  return {
    currentSlide: 1,
    completedSlides: 0,
    isCompleted: false,
    totalSlides: totalSlidesCount,
    lastSavedTime: Date.now(),
  };
}

export function loadSavedMission3Progress(
  totalSlidesCount: number = TOTAL_SLIDES
): Mission3SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress(totalSlidesCount);

    const parsed = JSON.parse(raw);
    const isComp = !!parsed.isCompleted && parsed.completedSlides >= totalSlidesCount;

    return {
      currentSlide: Math.min(Math.max(Number(parsed.currentSlide) || 1, 1), totalSlidesCount),
      completedSlides: isComp
        ? totalSlidesCount
        : Math.min(Math.max(Number(parsed.completedSlides) || 0, 0), totalSlidesCount),
      isCompleted: isComp,
      totalSlides: totalSlidesCount,
      lastSavedTime: parsed.lastSavedTime || Date.now(),
    };
  } catch {
    return emptyProgress(totalSlidesCount);
  }
}

export function saveMission3Progress(
  data: Partial<Mission3SavedProgress>,
  totalSlidesCount: number = TOTAL_SLIDES
) {
  try {
    const existing = loadSavedMission3Progress(totalSlidesCount);
    const updated: Mission3SavedProgress = {
      ...existing,
      ...data,
      lastSavedTime: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save Mission 3 progress:', e);
  }
}

export function useMissionState(totalSlides: number = TOTAL_SLIDES) {
  const [viewMode, setViewMode] = useState<MissionViewMode>('overview');

  // Hydrate directly from localStorage so a reload lands where the trainer left off.
  const savedInitial = loadSavedMission3Progress(totalSlides);
  const [currentSlide, setCurrentSlide] = useState<number>(savedInitial.currentSlide);
  const [completedSlides, setCompletedSlides] = useState<number>(savedInitial.completedSlides);
  const [isCompleted, setIsCompleted] = useState<boolean>(savedInitial.isCompleted);

  useEffect(() => {
    saveMission3Progress({ currentSlide, completedSlides, isCompleted }, totalSlides);
  }, [currentSlide, completedSlides, isCompleted, totalSlides]);

  // Primary hub action — Begin / Resume / Review
  const handlePrimaryAction = useCallback(() => {
    const saved = loadSavedMission3Progress(totalSlides);
    setCurrentSlide(saved.currentSlide || 1);
    setViewMode('slides');
  }, [totalSlides]);

  const restartMission = useCallback(() => {
    setCurrentSlide(1);
    setCompletedSlides(0);
    setIsCompleted(false);
    saveMission3Progress(
      { currentSlide: 1, completedSlides: 0, isCompleted: false },
      totalSlides
    );
    setViewMode('slides');
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides) {
      const next = currentSlide + 1;
      const newCompleted = Math.max(completedSlides, currentSlide);
      setCurrentSlide(next);
      setCompletedSlides(newCompleted);
      saveMission3Progress(
        { currentSlide: next, completedSlides: newCompleted, isCompleted: false },
        totalSlides
      );
    } else {
      // Final slide cleared — mark the mission complete for the group pathway.
      setCompletedSlides(totalSlides);
      setIsCompleted(true);
      saveMission3Progress(
        { currentSlide: totalSlides, completedSlides: totalSlides, isCompleted: true },
        totalSlides
      );
      void markMissionCompleted();
      setViewMode('complete');
    }
  }, [currentSlide, completedSlides, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 1) {
      const prev = currentSlide - 1;
      setCurrentSlide(prev);
      saveMission3Progress({ currentSlide: prev }, totalSlides);
    } else {
      setViewMode('overview');
    }
  }, [currentSlide, totalSlides]);

  const backToOverview = useCallback(() => {
    setViewMode('overview');
  }, []);

  const selectSlide = useCallback(
    (slideIndex: number) => {
      setCurrentSlide(slideIndex);
      saveMission3Progress({ currentSlide: slideIndex }, totalSlides);
      setViewMode('slides');
    },
    [totalSlides]
  );

  return {
    viewMode,
    currentSlide,
    completedSlides,
    isCompleted,
    totalSlides,
    handlePrimaryAction,
    restartMission,
    nextSlide,
    prevSlide,
    backToOverview,
    selectSlide,
  };
}
