import { TimelineEngine } from '../../../../../../engine/TimelineEngine';

export interface ISSTimelineState {
  orbitProgress: number; // 0 to 1
  orbitCount: number; // 1 to 16
  inShadow: boolean;
  sunrises: number;
  sunsets: number;
}

export function createISSTimeline(
  timelineEngine: TimelineEngine,
  onStateUpdate: (state: ISSTimelineState) => void
): void {
  const tl = timelineEngine.getRawTimeline();
  const obj = { progress: 0 };

  // Total 24s sequence representing 16 orbits (~90m each)
  tl.to(obj, {
    progress: 16,
    duration: 24,
    ease: 'none',
    onUpdate: () => {
      const currentProgress = obj.progress;
      const count = Math.max(1, Math.min(16, Math.ceil(currentProgress)));
      const angle = (currentProgress % 1) * Math.PI * 2;
      const inShadow = Math.cos(angle) < -0.2;

      onStateUpdate({
        orbitProgress: angle / (Math.PI * 2),
        orbitCount: count,
        inShadow,
        sunrises: count,
        sunsets: count,
      });
    },
  });
}
