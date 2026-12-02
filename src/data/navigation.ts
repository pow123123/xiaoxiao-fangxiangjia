export interface NavTabItem {
  readonly id: 'home' | 'deduction' | 'home-map' | 'quiz';
  readonly path: string;
  readonly label: string;
  readonly speechIntro: string;
}

export interface AdventureCardItem {
  readonly id: string;
  readonly path: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly speechText: string;
  readonly accentClass: string;
  readonly badgeBgClass: string;
  readonly borderClass: string;
}

export const BOTTOM_NAV_TABS: readonly NavTabItem[] = [
  {
    id: 'home',
    path: '/',
    label: '首页',
    speechIntro: '回到童话小镇首页',
  },
  {
    id: 'deduction',
    path: '/deduction',
    label: '找方向',
    speechIntro: '定一推三小能手，用顺时针和相对性找出东南西北',
  },
  {
    id: 'home-map',
    path: '/home-map',
    label: '我家',
    speechIntro: '布置我家的地图，贴上我家东南西北四周有什么',
  },
  {
    id: 'quiz',
    path: '/quiz',
    label: '播报员',
    speechIntro: '小小方向播报员，大声说出东南西北和相对位置',
  },
] as const;

export const ADVENTURE_CARDS: readonly AdventureCardItem[] = [
  {
    id: 'deduction',
    path: '/deduction',
    badge: '基础必玩',
    title: '定一推三',
    subtitle: '顺时针找方位',
    speechText: '定一推三小能手！先看清一个方向，再用顺时针东南西北或者相对好朋友找出另外三个方向！',
    accentClass: 'text-mint-meadow-green',
    badgeBgClass: 'bg-mint-meadow-green/15 text-primary',
    borderClass: 'border-mint-meadow-green/35',
  },
  {
    id: 'home-map',
    path: '/home-map',
    badge: '动手拼贴',
    title: '我家地图',
    subtitle: '贴出四周地标',
    speechText: '布置我家的地图！和爸爸妈妈一起贴一贴，我家的东面、南面、西面、北面分别有什么呀？',
    accentClass: 'text-sunrise-peach-coral',
    badgeBgClass: 'bg-sunrise-peach-coral/15 text-sunrise-peach-press',
    borderClass: 'border-sunrise-peach-coral/35',
  },
  {
    id: 'quiz',
    path: '/quiz',
    badge: '语言表达',
    title: '小小播报员',
    subtitle: '换个位置大声说',
    speechText: '小小方向播报员！练习说清楚我家的北面有什么，什么在我家的北面，还有换个位置看方向！',
    accentClass: 'text-twilight-lavender',
    badgeBgClass: 'bg-twilight-lavender/15 text-twilight-lavender-press',
    borderClass: 'border-twilight-lavender/35',
  },
  {
    id: 'compass',
    path: '/compass',
    badge: '实景探索',
    title: '实景小罗盘',
    subtitle: '转一转找真方位',
    speechText: '神奇实景小罗盘！拿着手机在客厅慢慢转一圈，找出家里真正的东、南、西、北吧！',
    accentClass: 'text-polaris-sky-blue',
    badgeBgClass: 'bg-polaris-sky-blue/15 text-polaris-sky-press',
    borderClass: 'border-polaris-sky-blue/35',
  },
] as const;

export const HOME_WELCOME_SPEECH =
  '你好，小小探险家！欢迎来到童话小镇方向大冒险。你可以先玩定一推三认识东南西北，再布置我家的地图，最后当一名小小方向播报员哦！';
