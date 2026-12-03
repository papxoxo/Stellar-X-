import { useEffect } from 'react';
import { useGameStore } from '../../../../../shared/store/gameStore';
import { audio } from '../../../../../utils/audio';

export type AiraMode = 'idle' | 'greeting' | 'hint' | 'celebrate' | 'explain' | 'encourage' | 'wave';

/**
 * Drives the real Mission 1 AIRA avatar.
 *
 * Slides push their dialogue into the global game store, which is what
 * <AIRAAssistant /> renders — same avatar, same typewriter bubble, same
 * behaviour as Mission 1. Slides must NOT draw their own AIRA bubble.
 */
export function useAira(text: string | undefined, mode: AiraMode = 'explain') {
  const setAIRAMessage = useGameStore((s) => s.setAIRAMessage);

  useEffect(() => {
    if (!text) return;
    setAIRAMessage(text, mode);
    // Mission 1 plays a cue whenever AIRA speaks.
    if (mode === 'celebrate') audio.celebrate();
    else if (mode === 'hint') audio.hint();
    else audio.hover();
  }, [text, mode, setAIRAMessage]);
}

/** Shared sound cues so every slide's interactions sound like Mission 1. */
export const sfx = {
  select: () => audio.click(),
  hover: () => audio.hover(),
  correct: () => audio.correct(),
  wrong: () => audio.incorrect(),
  reward: () => audio.xpReward(),
  milestone: () => audio.milestone(),
  unlock: () => audio.badgeUnlock(),
  hint: () => audio.hint(),
  navigate: () => audio.navigation(),
  celebrate: () => audio.celebrate(),
};
