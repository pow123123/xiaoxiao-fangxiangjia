export type DirectionKey = 'east' | 'south' | 'west' | 'north';

export type ScreenSlot = 'top' | 'right' | 'bottom' | 'left';

export interface DirectionMeta {
  readonly key: DirectionKey;
  readonly label: string;
  readonly fullLabel: string;
  readonly emoji: string;
  readonly poeticTag: string;
  readonly natureCue: string;
  readonly bgClass: string;
  readonly borderPressClass: string;
  readonly softBgClass: string;
  readonly textClass: string;
  readonly ringClass: string;
  readonly hex: string;
}

export interface LandmarkItem {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: 'daily' | 'nature' | 'fun' | 'custom';
}

export type HomeMapConfig = Record<DirectionKey, LandmarkItem>;

export interface ScenePreset {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly map: HomeMapConfig;
}

export type DeductionDifficulty = 'standard' | 'rotated';

export type QuizMode = 'what_is_at' | 'which_is_at' | 'relative_swap';

export interface ProgressState {
  readonly stars: number;
  readonly dailyGoal: number;
  readonly deductionCleared: number;
  readonly quizCleared: number;
  readonly compassExplored: boolean;
  readonly audioEnabled: boolean;
}
