import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { CLOCKWISE_DIRECTIONS, DIRECTION_META, OPPOSITE_DIRECTION } from '../data/directions';
import { useApp } from '../context/AppContext';
import type { DirectionKey, LandmarkItem, QuizMode } from '../types/direction';

export interface QuizQuestion {
  readonly round: number;
  readonly mode: QuizMode;
  readonly targetDirection: DirectionKey;
  readonly targetLandmark: LandmarkItem;
  readonly answerDirection: DirectionKey;
  readonly spokenPrompt: string;
  readonly completedSentenceParts: readonly [string, string];
  readonly fullCompletedSentence: string;
}

export interface UseExpressionQuizReturn {
  readonly mode: QuizMode;
  readonly question: QuizQuestion;
  readonly totalRounds: number;
  readonly observerAt: 'home' | 'landmark';
  readonly answeredCorrectly: boolean;
  readonly wrongOptionKey: string | null;
  readonly readAlongHighlight: 0 | 1 | 2;
  readonly landmarkOptions: readonly LandmarkItem[];
  readonly switchMode: (nextMode: QuizMode) => void;
  readonly toggleObserverLocation: () => void;
  readonly submitLandmarkAnswer: (landmark: LandmarkItem) => void;
  readonly submitDirectionAnswer: (dir: DirectionKey) => void;
  readonly speakQuestion: () => void;
  readonly playReadAlong: () => void;
  readonly nextQuestion: () => void;
}

const TOTAL_ROUNDS = 5;
const DIRECTION_SEQUENCE: readonly DirectionKey[] = ['north', 'east', 'south', 'west', 'north'];

export function useExpressionQuiz(): UseExpressionQuizReturn {
  const { homeMap, speech, recordQuizClear } = useApp();
  const [mode, setMode] = useState<QuizMode>('relative_swap');
  const [round, setRound] = useState(1);
  const [observerAt, setObserverAt] = useState<'home' | 'landmark'>('landmark');
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [wrongOptionKey, setWrongOptionKey] = useState<string | null>(null);
  const [readAlongHighlight, setReadAlongHighlight] = useState<0 | 1 | 2>(0);
  const readTimerRef = useRef<number[]>([]);

  const clearReadTimers = useCallback(() => {
    readTimerRef.current.forEach((id) => window.clearTimeout(id));
    readTimerRef.current = [];
  }, []);

  const targetDirection = DIRECTION_SEQUENCE[(round - 1) % DIRECTION_SEQUENCE.length] ?? 'north';
  const targetLandmark = homeMap[targetDirection];
  const oppositeDirection = OPPOSITE_DIRECTION[targetDirection];

  const question = useMemo<QuizQuestion>(() => {
    const dirFull = DIRECTION_META[targetDirection].fullLabel;
    const oppFull = DIRECTION_META[oppositeDirection].fullLabel;
    const lmName = targetLandmark.name;

    if (mode === 'what_is_at') {
      return {
        round,
        mode,
        targetDirection,
        targetLandmark,
        answerDirection: targetDirection,
        spokenPrompt: `小朋友听好啦：我家的${dirFull}有什么？`,
        completedSentenceParts: [`我家的${dirFull}有`, `${lmName}！`],
        fullCompletedSentence: `我家的${dirFull}有${lmName}！`,
      };
    }

    if (mode === 'which_is_at') {
      return {
        round,
        mode,
        targetDirection,
        targetLandmark,
        answerDirection: targetDirection,
        spokenPrompt: `小朋友想一想：什么在我家的${dirFull}？`,
        completedSentenceParts: [`${lmName}`, `在我家的${dirFull}！`],
        fullCompletedSentence: `${lmName}在我家的${dirFull}！`,
      };
    }

    return {
      round,
      mode,
      targetDirection,
      targetLandmark,
      answerDirection: oppositeDirection,
      spokenPrompt: `${lmName}在我家的${dirFull}，那么我家在${lmName}的哪一面呢？`,
      completedSentenceParts: [`${lmName}在我家的${dirFull}，`, `我家在${lmName}的${oppFull}！`],
      fullCompletedSentence: `${lmName}在我家的${dirFull}，我家在${lmName}的${oppFull}！`,
    };
  }, [mode, oppositeDirection, round, targetDirection, targetLandmark]);

  const landmarkOptions = useMemo<readonly LandmarkItem[]>(() => {
    return CLOCKWISE_DIRECTIONS.map((dir) => homeMap[dir]);
  }, [homeMap]);

  const switchMode = useCallback(
    (nextMode: QuizMode) => {
      clearReadTimers();
      speech.playPop();
      setMode(nextMode);
      setRound(1);
      setAnsweredCorrectly(false);
      setWrongOptionKey(null);
      setReadAlongHighlight(0);
      setObserverAt(nextMode === 'relative_swap' ? 'landmark' : 'home');
    },
    [clearReadTimers, speech]
  );

  const toggleObserverLocation = useCallback(() => {
    speech.playPop();
    setObserverAt((prev) => {
      const next = prev === 'home' ? 'landmark' : 'home';
      const dirFull = DIRECTION_META[targetDirection].fullLabel;
      const oppFull = DIRECTION_META[oppositeDirection].fullLabel;
      if (next === 'landmark') {
        speech.speak(
          `现在我们走到了${targetLandmark.name}门口，回头看看我家，我家就在${targetLandmark.name}的${oppFull}哦！`
        );
      } else {
        speech.speak(
          `现在我们回到我家门口，看看${targetLandmark.name}，${targetLandmark.name}在我家的${dirFull}！`
        );
      }
      return next;
    });
  }, [oppositeDirection, speech, targetDirection, targetLandmark.name]);

  const handleCorrectAnswer = useCallback(() => {
    setAnsweredCorrectly(true);
    setWrongOptionKey(null);
    recordQuizClear();
    speech.playSuccess();
    confetti({
      particleCount: 42,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#2EC492', '#FF8A65', '#FFB830', '#B589F5', '#4DA6FF'],
    });
    speech.speak(`答对啦！跟我大声读一遍：${question.fullCompletedSentence}`);
  }, [question.fullCompletedSentence, recordQuizClear, speech]);

  const submitLandmarkAnswer = useCallback(
    (landmark: LandmarkItem) => {
      if (answeredCorrectly) return;
      if (landmark.id === targetLandmark.id && landmark.name === targetLandmark.name) {
        handleCorrectAnswer();
      } else {
        speech.playGentleTryAgain();
        setWrongOptionKey(landmark.id);
        window.setTimeout(() => setWrongOptionKey(null), 550);
        const dirFull = DIRECTION_META[targetDirection].fullLabel;
        speech.speak(`再看看小地图哦，找一找我家的${dirFull}贴着什么呢？`);
      }
    },
    [answeredCorrectly, handleCorrectAnswer, speech, targetDirection, targetLandmark]
  );

  const submitDirectionAnswer = useCallback(
    (dir: DirectionKey) => {
      if (answeredCorrectly) return;
      if (dir === question.answerDirection) {
        setObserverAt('landmark');
        handleCorrectAnswer();
      } else {
        speech.playGentleTryAgain();
        setWrongOptionKey(dir);
        window.setTimeout(() => setWrongOptionKey(null), 550);
        const dirFull = DIRECTION_META[targetDirection].fullLabel;
        speech.speak(
          `差一点点！点一下“走过去看看”，站在${targetLandmark.name}门口回头望我家，方向和${dirFull}正好相反哦！`
        );
      }
    },
    [
      answeredCorrectly,
      handleCorrectAnswer,
      question.answerDirection,
      speech,
      targetDirection,
      targetLandmark.name,
    ]
  );

  const speakQuestion = useCallback(() => {
    speech.speak(question.spokenPrompt, { force: true });
  }, [question.spokenPrompt, speech]);

  const playReadAlong = useCallback(() => {
    clearReadTimers();
    speech.playPop();
    setReadAlongHighlight(1);
    speech.speak(question.fullCompletedSentence, { force: true, rate: 0.82 });

    const t1 = window.setTimeout(() => setReadAlongHighlight(2), 1400);
    const t2 = window.setTimeout(() => setReadAlongHighlight(0), 3400);
    readTimerRef.current.push(t1, t2);
  }, [clearReadTimers, question.fullCompletedSentence, speech]);

  const nextQuestion = useCallback(() => {
    clearReadTimers();
    speech.playPop();
    setRound((prev) => (prev >= TOTAL_ROUNDS ? 1 : prev + 1));
    setAnsweredCorrectly(false);
    setWrongOptionKey(null);
    setReadAlongHighlight(0);
    setObserverAt('home');
  }, [clearReadTimers, speech]);

  useEffect(() => {
    return () => clearReadTimers();
  }, [clearReadTimers]);

  return {
    mode,
    question,
    totalRounds: TOTAL_ROUNDS,
    observerAt,
    answeredCorrectly,
    wrongOptionKey,
    readAlongHighlight,
    landmarkOptions,
    switchMode,
    toggleObserverLocation,
    submitLandmarkAnswer,
    submitDirectionAnswer,
    speakQuestion,
    playReadAlong,
    nextQuestion,
  };
}
