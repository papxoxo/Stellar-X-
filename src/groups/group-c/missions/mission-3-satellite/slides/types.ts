/**
 * Slide contract.
 *
 * Lives here rather than in Mission.tsx to avoid a circular import: Mission.tsx
 * lazily imports every slide, so a slide importing its props type back from
 * Mission.tsx creates a cycle. Vite surfaces that as
 * "Cannot access 'Mission' before initialization" at runtime.
 */
export interface SlideProps {
  onNext: () => void;
  onPrev: () => void;
  slideIndex: number;
  totalSlides: number;
}
