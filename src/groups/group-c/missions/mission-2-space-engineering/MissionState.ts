import { useState, useCallback, useEffect, useRef } from 'react';
import { groupPathwayManager } from '../../../../engine/GroupPathwayManager';

export type MissionViewMode = 'overview' | 'slides' | 'complete' | 'coding-lab';

export interface Mission2SavedProgress {
  currentSlide: number;
  completedSlides: number;
  isCompleted: boolean;
  totalSlides: number;
  lastSavedTime: number;
}

const STORAGE_KEY = 'stellar_group_c_mission_2_progress';

export function loadSavedMission2Progress(totalSlidesCount: number = 10): Mission2SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const isComp = !!parsed.isCompleted && (parsed.completedSlides >= totalSlidesCount);      return {
        currentSlide: Math.min(Math.max(Number(parsed.currentSlide) || 1, 1), totalSlidesCount),
        completedSlides: isComp ? totalSlidesCount : Math.min(Math.max(Number(parsed.completedSlides) || 0, 0), totalSlidesCount),
        isCompleted: isComp,
        totalSlides: totalSlidesCount,
        lastSavedTime: parsed.lastSavedTime || Date.now(),
      };
    }

    return {
      currentSlide: 1,
      completedSlides: 0,
      isCompleted: false,
      totalSlides: totalSlidesCount,
      lastSavedTime: Date.now(),
    };
  } catch (e) {
    return {
      currentSlide: 1,
      completedSlides: 0,
      isCompleted: false,
      totalSlides: totalSlidesCount,
      lastSavedTime: Date.now(),
    };
  }
}

export function saveMission2Progress(data: Partial<Mission2SavedProgress>, totalSlidesCount: number = 10) {
  try {
    const existing = loadSavedMission2Progress(totalSlidesCount);
    const updated: Mission2SavedProgress = {
      ...existing,
      ...data,
      lastSavedTime: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save Mission 2 progress:', e);
  }
}

export function useMissionState(totalSlides: number = 10) {
  const [viewMode, setViewMode] = useState<MissionViewMode>('overview');
  
  // Hydrate state directly from localStorage
  const savedInitial = loadSavedMission2Progress(totalSlides);
  const [currentSlide, setCurrentSlide] = useState<number>(savedInitial.currentSlide);
  const [completedSlides, setCompletedSlides] = useState<number>(savedInitial.completedSlides);
  const [isCompleted, setIsCompleted] = useState<boolean>(savedInitial.isCompleted);

  // Sync current slide state to LocalStorage immediately on every change
  useEffect(() => {
    saveMission2Progress({
      currentSlide,
      completedSlides,
      isCompleted,
    }, totalSlides);
  }, [currentSlide, completedSlides, isCompleted, totalSlides]);

  // Primary Action Button Handler (Begin / Resume / Review)
  const handlePrimaryAction = useCallback(() => {
    const saved = loadSavedMission2Progress(totalSlides);
    
    // Always load the active saved current slide
    const targetSlide = saved.currentSlide || 1;
    setCurrentSlide(targetSlide);
    setViewMode('slides');
  }, [totalSlides]);

  const restartMission = useCallback(() => {
    setCurrentSlide(1);
    setCompletedSlides(0);
    setIsCompleted(false);
    saveMission2Progress({ currentSlide: 1, completedSlides: 0, isCompleted: false }, totalSlides);
    setViewMode('slides');
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides) {
      const next = currentSlide + 1;
      const newCompleted = Math.max(completedSlides, currentSlide);
      setCurrentSlide(next);
      setCompletedSlides(newCompleted);
      saveMission2Progress({ currentSlide: next, completedSlides: newCompleted, isCompleted: false }, totalSlides);
    } else {
      // Completed slide 10! Mark completed permanently & show Mission Complete screen
      setCompletedSlides(totalSlides);
      setIsCompleted(true);
      saveMission2Progress({ currentSlide: totalSlides, completedSlides: totalSlides, isCompleted: true }, totalSlides);
      groupPathwayManager.markMissionCompleted('group-c', 'mission-2-space-engineering');
      setViewMode('complete');
    }
  }, [currentSlide, completedSlides, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 1) {
      const next = currentSlide - 1;
      setCurrentSlide(next);
      saveMission2Progress({ currentSlide: next }, totalSlides);
    } else {
      setViewMode('overview');
    }
  }, [currentSlide, totalSlides]);

  const backToOverview = useCallback(() => {
    setViewMode('overview');
  }, []);

  const openCodingLab = useCallback(() => {
    setViewMode('coding-lab');
  }, []);

  const backToComplete = useCallback(() => {
    setViewMode('complete');
  }, []);

  const selectSlide = useCallback((slideIndex: number) => {
    setCurrentSlide(slideIndex);
    saveMission2Progress({ currentSlide: slideIndex }, totalSlides);
    setViewMode('slides');
  }, [totalSlides]);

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
    openCodingLab,
    backToComplete,
    selectSlide,
  };
}
