import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_HOME_MAP } from '../data/landmarks';
import { useSpeech, type SpeechController } from '../hooks/useSpeech';
import type { DirectionKey, HomeMapConfig, LandmarkItem, ProgressState } from '../types/direction';

const STORAGE_MAP_KEY = 'xxfxj_home_map_v1';
const STORAGE_PROGRESS_KEY = 'xxfxj_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  stars: 0,
  dailyGoal: 12,
  deductionCleared: 0,
  quizCleared: 0,
  compassExplored: false,
  audioEnabled: true,
};

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export interface AppContextValue {
  readonly homeMap: HomeMapConfig;
  readonly progress: ProgressState;
  readonly speech: SpeechController;
  readonly setDirectionLandmark: (dir: DirectionKey, landmark: LandmarkItem) => void;
  readonly applyPresetMap: (map: HomeMapConfig) => void;
  readonly addStar: (amount?: number) => void;
  readonly recordDeductionClear: () => void;
  readonly recordQuizClear: () => void;
  readonly markCompassExplored: () => void;
  readonly toggleAudioEnabled: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export interface AppProviderProps {
  readonly children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps): React.ReactElement {
  const [homeMap, setHomeMap] = useState<HomeMapConfig>(() =>
    readStoredJson<HomeMapConfig>(STORAGE_MAP_KEY, DEFAULT_HOME_MAP)
  );
  const [progress, setProgress] = useState<ProgressState>(() =>
    readStoredJson<ProgressState>(STORAGE_PROGRESS_KEY, DEFAULT_PROGRESS)
  );

  const speech = useSpeech(progress.audioEnabled);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MAP_KEY, JSON.stringify(homeMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [homeMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const setDirectionLandmark = useCallback((dir: DirectionKey, landmark: LandmarkItem) => {
    setHomeMap((prev) => ({
      ...prev,
      [dir]: landmark,
    }));
  }, []);

  const applyPresetMap = useCallback((map: HomeMapConfig) => {
    setHomeMap(map);
  }, []);

  const addStar = useCallback((amount = 1) => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + amount,
    }));
  }, []);

  const recordDeductionClear = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + 2,
      deductionCleared: prev.deductionCleared + 1,
    }));
  }, []);

  const recordQuizClear = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + 1,
      quizCleared: prev.quizCleared + 1,
    }));
  }, []);

  const markCompassExplored = useCallback(() => {
    setProgress((prev) => {
      if (prev.compassExplored) return prev;
      return {
        ...prev,
        stars: prev.stars + 1,
        compassExplored: true,
      };
    });
  }, []);

  const toggleAudioEnabled = useCallback(() => {
    setProgress((prev) => {
      const next = !prev.audioEnabled;
      if (!next) {
        speech.stop();
      }
      return { ...prev, audioEnabled: next };
    });
  }, [speech]);

  const value = useMemo<AppContextValue>(
    () => ({
      homeMap,
      progress,
      speech,
      setDirectionLandmark,
      applyPresetMap,
      addStar,
      recordDeductionClear,
      recordQuizClear,
      markCompassExplored,
      toggleAudioEnabled,
    }),
    [
      homeMap,
      progress,
      speech,
      setDirectionLandmark,
      applyPresetMap,
      addStar,
      recordDeductionClear,
      recordQuizClear,
      markCompassExplored,
      toggleAudioEnabled,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
