import type { DirectionKey, DirectionMeta, ScreenSlot } from '../types/direction';

export const CLOCKWISE_DIRECTIONS: readonly DirectionKey[] = [
  'east',
  'south',
  'west',
  'north',
] as const;

export const SCREEN_SLOTS_CLOCKWISE: readonly ScreenSlot[] = [
  'top',
  'right',
  'bottom',
  'left',
] as const;

export const OPPOSITE_DIRECTION: Readonly<Record<DirectionKey, DirectionKey>> = {
  east: 'west',
  west: 'east',
  south: 'north',
  north: 'south',
};

export const OPPOSITE_SLOT: Readonly<Record<ScreenSlot, ScreenSlot>> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

export const DIRECTION_META: Readonly<Record<DirectionKey, DirectionMeta>> = {
  east: {
    key: 'east',
    label: '东',
    fullLabel: '东面',
    emoji: '☀️',
    poeticTag: '东·日出',
    natureCue: '太阳升起方',
    bgClass: 'bg-sunrise-peach-coral',
    borderPressClass: 'border-sunrise-peach-press',
    softBgClass: 'bg-sunrise-peach-coral/15',
    textClass: 'text-sunrise-peach-coral',
    ringClass: 'ring-sunrise-peach-coral',
    hex: '#FF8A65',
  },
  south: {
    key: 'south',
    label: '南',
    fullLabel: '南面',
    emoji: '🌻',
    poeticTag: '南·暖阳',
    natureCue: '暖暖向阳方',
    bgClass: 'bg-sunflower-buttercup',
    borderPressClass: 'border-sunflower-buttercup-press',
    softBgClass: 'bg-sunflower-buttercup/15',
    textClass: 'text-sunflower-buttercup',
    ringClass: 'ring-sunflower-buttercup',
    hex: '#FFB830',
  },
  west: {
    key: 'west',
    label: '西',
    fullLabel: '西面',
    emoji: '🌅',
    poeticTag: '西·彩霞',
    natureCue: '傍晚落日方',
    bgClass: 'bg-twilight-lavender',
    borderPressClass: 'border-twilight-lavender-press',
    softBgClass: 'bg-twilight-lavender/15',
    textClass: 'text-twilight-lavender',
    ringClass: 'ring-twilight-lavender',
    hex: '#B589F5',
  },
  north: {
    key: 'north',
    label: '北',
    fullLabel: '北面',
    emoji: '⭐',
    poeticTag: '北·星光',
    natureCue: '北斗星方向',
    bgClass: 'bg-polaris-sky-blue',
    borderPressClass: 'border-polaris-sky-press',
    softBgClass: 'bg-polaris-sky-blue/15',
    textClass: 'text-polaris-sky-blue',
    ringClass: 'ring-polaris-sky-blue',
    hex: '#4DA6FF',
  },
};

export function getSlotDirectionMap(topDirection: DirectionKey): Record<ScreenSlot, DirectionKey> {
  const topIndex = CLOCKWISE_DIRECTIONS.indexOf(topDirection);
  return {
    top: CLOCKWISE_DIRECTIONS[topIndex],
    right: CLOCKWISE_DIRECTIONS[(topIndex + 1) % 4],
    bottom: CLOCKWISE_DIRECTIONS[(topIndex + 2) % 4],
    left: CLOCKWISE_DIRECTIONS[(topIndex + 3) % 4],
  };
}

export function getDirectionFromHeading(headingDeg: number): DirectionKey {
  const normalized = ((headingDeg % 360) + 360) % 360;
  if (normalized >= 45 && normalized < 135) return 'east';
  if (normalized >= 135 && normalized < 225) return 'south';
  if (normalized >= 225 && normalized < 315) return 'west';
  return 'north';
}

export const RHYME_CLOCKWISE =
  '顺时针转圈圈，东、南、西、北排排站！记住啦，跟着钟表指针的方向，东面过去是南面，南面过去是西面，西面过去是北面！';

export const RHYME_OPPOSITE =
  '方向好朋友面对面：东和西相对，南和北相对！找到一边，它的正对面就是好朋友啦！';

export const RHYME_MORNING_SONG =
  '早上起来，面向太阳，前面是东，后面是西，左面是北，右面是南！东、南、西、北，顺时针转一圈！';
