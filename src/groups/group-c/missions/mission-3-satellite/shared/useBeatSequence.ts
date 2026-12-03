import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * The beat machine.
 *
 * Slides are sequences of beats, not fixed timers. This exists because the
 * mission is trainer-led: the specs call for 15–20 second discussion pauses and
 * for interactions that must complete before the slide moves on. Mission 2
 * advances its narration on `setInterval(..., 3500)`, which runs away from a
 * class that is mid-discussion.
 *
 * Advance modes:
 *   auto        — advances after `duration` ms (cinematic moments)
 *   trainer     — holds until the trainer advances (questions, discussion)
 *   interaction — holds until the slide calls `completeInteraction()`
 */

export type BeatAdvance = 'auto' | 'trainer' | 'interaction';

export interface Beat {
  id: string;
  advance: BeatAdvance;
  /** Milliseconds. Only used when advance is 'auto'. */
  duration?: number;
}

export interface BeatSequenceApi {
  /** Index of the current beat. */
  index: number;
  /** The current beat definition. */
  beat: Beat;
  /** Convenience: the current beat's id. */
  id: string;
  /** 0→1 progress through the current beat (auto beats only; 0 otherwise). */
  progress: number;
  /** True when the current beat is waiting on the trainer or an interaction. */
  waiting: boolean;
  /** True once an interaction beat has been satisfied. */
  interactionComplete: boolean;
  next: () => void;
  prev: () => void;
  replay: () => void;
  goTo: (index: number) => void;
  /** Called by the slide when its interaction's success condition is met. */
  completeInteraction: () => void;
  isBefore: (id: string) => boolean;
  isAfter: (id: string) => boolean;
  isAt: (id: string) => boolean;
  total: number;
}

export interface UseBeatSequenceOptions {
  /** Start paused — used while the slide's assets are still loading. */
  autoStart?: boolean;
  /** Fires when the final beat is advanced past. */
  onComplete?: () => void;
  /** Fires when prev is invoked at beat 0 to step back to previous slide. */
  onPrev?: () => void;
  /** Disable keyboard control (e.g. while a modal is open). */
  keyboard?: boolean;
}

export function useBeatSequence(
  beats: Beat[],
  { autoStart = true, onComplete, onPrev, keyboard = true }: UseBeatSequenceOptions = {}
): BeatSequenceApi {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [interactionComplete, setInteractionComplete] = useState(false);
  const [started, setStarted] = useState(autoStart);

  const rafRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onPrevRef = useRef(onPrev);
  onPrevRef.current = onPrev;

  const beat = beats[Math.min(index, beats.length - 1)];

  useEffect(() => {
    if (autoStart) setStarted(true);
  }, [autoStart]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= beats.length - 1) {
        onCompleteRef.current?.();
        return i;
      }
      return i + 1;
    });
    setProgress(0);
    setInteractionComplete(false);
  }, [beats.length]);

  const prev = useCallback(() => {
    setIndex((i) => {
      if (i <= 0) {
        onPrevRef.current?.();
        return 0;
      }
      return i - 1;
    });
    setProgress(0);
    setInteractionComplete(false);
  }, []);

  const replay = useCallback(() => {
    setProgress(0);
    setInteractionComplete(false);
    startedAtRef.current = performance.now();
  }, []);

  const goTo = useCallback(
    (target: number) => {
      setIndex(Math.max(0, Math.min(beats.length - 1, target)));
      setProgress(0);
      setInteractionComplete(false);
    },
    [beats.length]
  );

  const completeInteraction = useCallback(() => {
    setInteractionComplete(true);
  }, []);

  // Auto-advance driver
  useEffect(() => {
    if (!started) return;
    if (!beat || beat.advance !== 'auto') {
      setProgress(0);
      return;
    }

    const duration = beat.duration ?? 3000;
    startedAtRef.current = performance.now();

    const tick = () => {
      const elapsed = performance.now() - startedAtRef.current;
      const p = Math.min(1, elapsed / duration);
      setProgress(p);

      if (p >= 1) {
        next();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [beat, started, next]);

  // Keyboard: Space / → advance, ← back, R replay
  useEffect(() => {
    if (!keyboard) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space' || e.code === 'ArrowRight' || e.code === 'Enter') {
        e.preventDefault();
        // An interaction beat only yields once its success condition is met.
        if (beat?.advance === 'interaction' && !interactionComplete) return;
        next();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key.toLowerCase() === 'r') {
        replay();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboard, next, prev, replay, beat, interactionComplete]);

  const indexById = useMemo(() => {
    const map = new Map<string, number>();
    beats.forEach((b, i) => map.set(b.id, i));
    return map;
  }, [beats]);

  const isBefore = useCallback((id: string) => index < (indexById.get(id) ?? Infinity), [index, indexById]);
  const isAfter = useCallback((id: string) => index > (indexById.get(id) ?? -1), [index, indexById]);
  const isAt = useCallback((id: string) => beat?.id === id, [beat]);

  const waiting =
    beat?.advance === 'trainer' ||
    (beat?.advance === 'interaction' && !interactionComplete);

  return {
    index,
    beat,
    id: beat?.id ?? '',
    progress,
    waiting,
    interactionComplete,
    next,
    prev,
    replay,
    goTo,
    completeInteraction,
    isBefore,
    isAfter,
    isAt,
    total: beats.length,
  };
}
