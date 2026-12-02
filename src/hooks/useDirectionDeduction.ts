import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CLOCKWISE_DIRECTIONS,
  DIRECTION_META,
  OPPOSITE_DIRECTION,
  OPPOSITE_SLOT,
  RHYME_CLOCKWISE,
  RHYME_OPPOSITE,
  SCREEN_SLOTS_CLOCKWISE,
  getSlotDirectionMap,
} from '../data/directions';
import { useApp } from '../context/AppContext';
import type { DeductionDifficulty, DirectionKey, ScreenSlot } from '../types/direction';

export interface DeductionPuzzle {
  readonly round: number;
  readonly difficulty: DeductionDifficulty;
  readonly topDirection: DirectionKey;
  readonly lockedSlot: ScreenSlot;
  readonly solution: Readonly<Record<ScreenSlot, DirectionKey>>;
}

export type DeductionHintMode = 'none' | 'clockwise' | 'opposite';

function createPuzzle(
  round: number,
  difficulty: DeductionDifficulty,
  prevTop?: DirectionKey,
  prevLocked?: ScreenSlot
): DeductionPuzzle {
  let topDirection: DirectionKey = 'north';
  if (difficulty === 'rotated') {
    const candidates = CLOCKWISE_DIRECTIONS.filter((d) => d !== prevTop);
    topDirection = candidates[Math.floor(Math.random() * candidates.length)] ?? 'east';
  }

  let lockedSlot: ScreenSlot = 'right';
  if (round > 1 || difficulty === 'rotated') {
    const slotCandidates = SCREEN_SLOTS_CLOCKWISE.filter((s) => s !== prevLocked);
    lockedSlot = slotCandidates[Math.floor(Math.random() * slotCandidates.length)] ?? 'top';
  }

  const solution = getSlotDirectionMap(topDirection);
  return {
    round,
    difficulty,
    topDirection,
    lockedSlot,
    solution,
  };
}

function findNextEmptySlot(
  placements: Partial<Record<ScreenSlot, DirectionKey>>,
  startAfter: ScreenSlot
): ScreenSlot | null {
  const startIdx = SCREEN_SLOTS_CLOCKWISE.indexOf(startAfter);
  for (let offset = 1; offset <= 4; offset += 1) {
    const slot = SCREEN_SLOTS_CLOCKWISE[(startIdx + offset) % 4];
    if (!placements[slot]) {
      return slot;
    }
  }
  return null;
}

export interface UseDirectionDeductionReturn {
  readonly puzzle: DeductionPuzzle;
  readonly totalRounds: number;
  readonly placements: Readonly<Partial<Record<ScreenSlot, DirectionKey>>>;
  readonly selectedSlot: ScreenSlot | null;
  readonly shakeSlot: ScreenSlot | null;
  readonly feedbackMessage: string;
  readonly activeHint: DeductionHintMode;
  readonly hintHighlightSlot: ScreenSlot | null;
  readonly isComplete: boolean;
  readonly usedDirections: ReadonlySet<DirectionKey>;
  readonly lockedDirection: DirectionKey;
  readonly oppositeOfLockedSlot: ScreenSlot;
  readonly selectSlot: (slot: ScreenSlot) => void;
  readonly placeDirection: (dir: DirectionKey) => void;
  readonly switchDifficulty: (nextDifficulty: DeductionDifficulty) => void;
  readonly triggerClockwiseHint: () => void;
  readonly triggerOppositeHint: () => void;
  readonly nextRound: () => void;
  readonly speakPrompt: () => void;
}

const TOTAL_ROUNDS = 5;

export function useDirectionDeduction(): UseDirectionDeductionReturn {
  const { speech, recordDeductionClear } = useApp();
  const [difficulty, setDifficulty] = useState<DeductionDifficulty>('standard');
  const [puzzle, setPuzzle] = useState<DeductionPuzzle>(() => createPuzzle(1, 'standard'));
  const [placements, setPlacements] = useState<Partial<Record<ScreenSlot, DirectionKey>>>(() => ({
    [puzzle.lockedSlot]: puzzle.solution[puzzle.lockedSlot],
  }));
  const [selectedSlot, setSelectedSlot] = useState<ScreenSlot | null>(() =>
    findNextEmptySlot({ [puzzle.lockedSlot]: puzzle.solution[puzzle.lockedSlot] }, puzzle.lockedSlot)
  );
  const [shakeSlot, setShakeSlot] = useState<ScreenSlot | null>(null);
  const [activeHint, setActiveHint] = useState<DeductionHintMode>('none');
  const [hintHighlightSlot, setHintHighlightSlot] = useState<ScreenSlot | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const hintTimersRef = useRef<number[]>([]);

  const clearHintTimers = useCallback(() => {
    hintTimersRef.current.forEach((id) => window.clearTimeout(id));
    hintTimersRef.current = [];
  }, []);

  const lockedDirection = puzzle.solution[puzzle.lockedSlot];
  const oppositeOfLockedSlot = OPPOSITE_SLOT[puzzle.lockedSlot];

  const promptText = useMemo(() => {
    const dirLabel = DIRECTION_META[lockedDirection].label;
    return `这里已经是${dirLabel}面啦，请你把其他三个方向贴上去吧！`;
  }, [lockedDirection]);

  const resetForPuzzle = useCallback(
    (nextPuzzle: DeductionPuzzle, shouldSpeak: boolean) => {
      clearHintTimers();
      const initial: Partial<Record<ScreenSlot, DirectionKey>> = {
        [nextPuzzle.lockedSlot]: nextPuzzle.solution[nextPuzzle.lockedSlot],
      };
      setPuzzle(nextPuzzle);
      setPlacements(initial);
      setSelectedSlot(findNextEmptySlot(initial, nextPuzzle.lockedSlot));
      setShakeSlot(null);
      setActiveHint('none');
      setHintHighlightSlot(null);
      setIsComplete(false);
      setFeedbackMessage('');
      if (shouldSpeak) {
        const label = DIRECTION_META[nextPuzzle.solution[nextPuzzle.lockedSlot]].label;
        speech.speak(`第${nextPuzzle.round}关！这里已经是${label}面啦，请你把其他三个方向贴上去吧！`);
      }
    },
    [clearHintTimers, speech]
  );

  const switchDifficulty = useCallback(
    (nextDifficulty: DeductionDifficulty) => {
      speech.playPop();
      setDifficulty(nextDifficulty);
      const nextPuzzle = createPuzzle(1, nextDifficulty);
      resetForPuzzle(nextPuzzle, true);
    },
    [resetForPuzzle, speech]
  );

  const selectSlot = useCallback(
    (slot: ScreenSlot) => {
      if (slot === puzzle.lockedSlot || placements[slot] || isComplete) return;
      speech.playPop();
      setSelectedSlot(slot);
    },
    [isComplete, placements, puzzle.lockedSlot, speech]
  );

  const placeDirection = useCallback(
    (dir: DirectionKey) => {
      if (isComplete) return;
      const targetSlot = selectedSlot ?? findNextEmptySlot(placements, puzzle.lockedSlot);
      if (!targetSlot) return;

      const expectedDir = puzzle.solution[targetSlot];
      if (dir === expectedDir) {
        speech.playPop();
        const updated: Partial<Record<ScreenSlot, DirectionKey>> = {
          ...placements,
          [targetSlot]: dir,
        };
        setPlacements(updated);
        setActiveHint('none');
        setHintHighlightSlot(null);

        const remaining = findNextEmptySlot(updated, targetSlot);
        setSelectedSlot(remaining);

        const dirLabel = DIRECTION_META[dir].fullLabel;
        if (!remaining) {
          setIsComplete(true);
          setFeedbackMessage('太棒啦！东、南、西、北四个方向全部贴对啦！');
          recordDeductionClear();
          speech.playSuccess();
          confetti({
            particleCount: 55,
            spread: 68,
            origin: { y: 0.6 },
            colors: ['#2EC492', '#FF8A65', '#FFB830', '#B589F5', '#4DA6FF'],
          });
          speech.speak('太棒啦！东、南、西、北四个方向全部找对啦，奖励你两颗小星星！');
        } else {
          setFeedbackMessage(`答对啦，这里就是${dirLabel}！再找下一个方向吧～`);
          speech.speak(`真聪明，这里就是${dirLabel}！`);
        }
      } else {
        speech.playGentleTryAgain();
        setShakeSlot(targetSlot);
        window.setTimeout(() => setShakeSlot(null), 500);

        const oppositeLabel = DIRECTION_META[OPPOSITE_DIRECTION[lockedDirection]].fullLabel;
        const lockedLabel = DIRECTION_META[lockedDirection].fullLabel;
        const hintLine =
          targetSlot === oppositeOfLockedSlot
            ? `再想想哦！${lockedLabel}的对面是好朋友${oppositeLabel}呀！`
            : `差一点点！试试顺时针数一数：东、南、西、北！`;
        setFeedbackMessage(hintLine);
        speech.speak(hintLine);
      }
    },
    [
      isComplete,
      lockedDirection,
      oppositeOfLockedSlot,
      placements,
      puzzle.lockedSlot,
      puzzle.solution,
      recordDeductionClear,
      selectedSlot,
      speech,
    ]
  );

  const triggerClockwiseHint = useCallback(() => {
    clearHintTimers();
    speech.playPop();
    setActiveHint('clockwise');
    setFeedbackMessage('顺时针转一圈：东 ➔ 南 ➔ 西 ➔ 北！');
    speech.speak(RHYME_CLOCKWISE);

    const eastSlot =
      SCREEN_SLOTS_CLOCKWISE.find((slot) => puzzle.solution[slot] === 'east') ?? 'right';
    const startIdx = SCREEN_SLOTS_CLOCKWISE.indexOf(eastSlot);

    for (let step = 0; step < 4; step += 1) {
      const slot = SCREEN_SLOTS_CLOCKWISE[(startIdx + step) % 4];
      const timerId = window.setTimeout(() => {
        setHintHighlightSlot(slot);
      }, step * 750);
      hintTimersRef.current.push(timerId);
    }

    const endId = window.setTimeout(() => {
      setHintHighlightSlot(null);
    }, 3400);
    hintTimersRef.current.push(endId);
  }, [clearHintTimers, puzzle.solution, speech]);

  const triggerOppositeHint = useCallback(() => {
    clearHintTimers();
    speech.playPop();
    setActiveHint('opposite');
    setHintHighlightSlot(oppositeOfLockedSlot);
    const lockedLabel = DIRECTION_META[lockedDirection].fullLabel;
    const oppLabel = DIRECTION_META[OPPOSITE_DIRECTION[lockedDirection]].fullLabel;
    setFeedbackMessage(`${lockedLabel}与${oppLabel}正相对！先贴出它的对面吧～`);
    speech.speak(`${RHYME_OPPOSITE} 现在已知${lockedLabel}，它的对面就是${oppLabel}！`);

    const endId = window.setTimeout(() => {
      setHintHighlightSlot(null);
    }, 3400);
    hintTimersRef.current.push(endId);
  }, [clearHintTimers, lockedDirection, oppositeOfLockedSlot, speech]);

  const nextRound = useCallback(() => {
    speech.playPop();
    const nextRoundNum = puzzle.round >= TOTAL_ROUNDS ? 1 : puzzle.round + 1;
    const nextPuzzle = createPuzzle(
      nextRoundNum,
      difficulty,
      puzzle.topDirection,
      puzzle.lockedSlot
    );
    resetForPuzzle(nextPuzzle, true);
  }, [difficulty, puzzle.lockedSlot, puzzle.round, puzzle.topDirection, resetForPuzzle, speech]);

  const speakPrompt = useCallback(() => {
    speech.speak(promptText, { force: true });
  }, [promptText, speech]);

  const usedDirections = useMemo(() => {
    const set = new Set<DirectionKey>();
    Object.values(placements).forEach((d) => {
      if (d) set.add(d);
    });
    return set;
  }, [placements]);

  useEffect(() => {
    return () => clearHintTimers();
  }, [clearHintTimers]);

  return {
    puzzle,
    totalRounds: TOTAL_ROUNDS,
    placements,
    selectedSlot,
    shakeSlot,
    feedbackMessage,
    activeHint,
    hintHighlightSlot,
    isComplete,
    usedDirections,
    lockedDirection,
    oppositeOfLockedSlot,
    selectSlot,
    placeDirection,
    switchDifficulty,
    triggerClockwiseHint,
    triggerOppositeHint,
    nextRound,
    speakPrompt,
  };
}
