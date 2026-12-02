import type { HomeMapConfig, LandmarkItem, ScenePreset } from '../types/direction';

export const BUILTIN_LANDMARKS: readonly LandmarkItem[] = [
  { id: 'supermarket', name: '超市', emoji: '🛒', category: 'daily' },
  { id: 'park', name: '公园', emoji: '🌳', category: 'nature' },
  { id: 'kindergarten', name: '幼儿园', emoji: '🏫', category: 'daily' },
  { id: 'hospital', name: '医院', emoji: '🏥', category: 'daily' },
  { id: 'playground', name: '游乐场', emoji: '🎠', category: 'fun' },
  { id: 'library', name: '图书馆', emoji: '📚', category: 'daily' },
  { id: 'river', name: '小河', emoji: '🌊', category: 'nature' },
  { id: 'grandma', name: '奶奶家', emoji: '🏡', category: 'daily' },
  { id: 'bakery', name: '蛋糕店', emoji: '🍰', category: 'fun' },
  { id: 'subway', name: '地铁站', emoji: '🚇', category: 'daily' },
  { id: 'market', name: '菜市场', emoji: '🥬', category: 'daily' },
  { id: 'zoo', name: '动物园', emoji: '🦒', category: 'fun' },
] as const;

export const DEFAULT_HOME_MAP: HomeMapConfig = {
  north: BUILTIN_LANDMARKS[0], // 超市
  east: BUILTIN_LANDMARKS[1], // 公园
  south: BUILTIN_LANDMARKS[2], // 幼儿园
  west: BUILTIN_LANDMARKS[3], // 医院
};

export const SCENE_PRESETS: readonly ScenePreset[] = [
  {
    id: 'my-neighborhood',
    name: '小区周边',
    emoji: '🏘️',
    map: DEFAULT_HOME_MAP,
  },
  {
    id: 'happy-weekend',
    name: '周末游玩',
    emoji: '🎈',
    map: {
      north: BUILTIN_LANDMARKS[4], // 游乐场
      east: BUILTIN_LANDMARKS[8], // 蛋糕店
      south: BUILTIN_LANDMARKS[11], // 动物园
      west: BUILTIN_LANDMARKS[5], // 图书馆
    },
  },
  {
    id: 'nature-town',
    name: '森林小镇',
    emoji: '🌲',
    map: {
      north: BUILTIN_LANDMARKS[6], // 小河
      east: BUILTIN_LANDMARKS[1], // 公园
      south: BUILTIN_LANDMARKS[7], // 奶奶家
      west: BUILTIN_LANDMARKS[10], // 菜市场
    },
  },
] as const;

export const CUSTOM_ICON_CHOICES: readonly string[] = [
  '📍',
  '🏠',
  '🏬',
  '🚌',
  '🛝',
  '🌸',
  '🍦',
  '🐼',
] as const;
