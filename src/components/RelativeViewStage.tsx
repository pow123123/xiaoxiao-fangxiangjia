import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Compass, Footprints, RefreshCw } from 'lucide-react';
import { DIRECTION_META, OPPOSITE_DIRECTION } from '../data/directions';
import type { DirectionKey, HomeMapConfig, LandmarkItem, QuizMode } from '../types/direction';

export interface RelativeViewStageProps {
  readonly mode: QuizMode;
  readonly homeMap: HomeMapConfig;
  readonly targetDirection: DirectionKey;
  readonly targetLandmark: LandmarkItem;
  readonly observerAt: 'home' | 'landmark';
  readonly answeredCorrectly: boolean;
  readonly onToggleObserver: () => void;
}

function renderDirectionArrow(dir: DirectionKey): React.ReactElement {
  const cls = 'h-4 w-4 shrink-0 stroke-[2.8]';
  switch (dir) {
    case 'north':
      return <ArrowUp className={cls} />;
    case 'south':
      return <ArrowDown className={cls} />;
    case 'east':
      return <ArrowRight className={cls} />;
    case 'west':
      return <ArrowLeft className={cls} />;
  }
}

export function RelativeViewStage({
  mode,
  homeMap,
  targetDirection,
  targetLandmark,
  observerAt,
  answeredCorrectly,
  onToggleObserver,
}: RelativeViewStageProps): React.ReactElement {
  // Modes 1 & 2: Show cozy mini neighborhood cross map highlighting target direction
  if (mode !== 'relative_swap') {
    const dirMeta = DIRECTION_META[targetDirection];
    const renderMiniTile = (dir: DirectionKey) => {
      const lm = homeMap[dir];
      const meta = DIRECTION_META[dir];
      const isTarget = dir === targetDirection;
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center transition-all ${
            isTarget
              ? 'scale-105 border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 shadow-storybook-sm ring-4 ring-mint-meadow-green/20'
              : 'border-pastel-border-mint/80 dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink/80'
          }`}
        >
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${meta.bgClass} ${
              dir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white'
            }`}
          >
            {meta.label} {meta.emoji}
          </span>
          <span className="mt-1 text-2xl leading-none">
            {isTarget && !answeredCorrectly ? '❓' : lm.emoji}
          </span>
          <span className="mt-1 truncate max-w-[74px] text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            {isTarget && !answeredCorrectly ? '是什么呢' : lm.name}
          </span>
        </div>
      );
    };

    return (
      <div className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            <Compass className="h-4 w-4 text-mint-meadow-green" />
            我家小地图观察台
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${dirMeta.softBgClass} ${dirMeta.textClass}`}>
            找找【{dirMeta.fullLabel}】
          </span>
        </div>
        <div className="grid grid-cols-3 items-center gap-2 rounded-2xl bg-cloud-mint-meadow dark:bg-deep-pine-ink/60 p-3">
          <div />
          {renderMiniTile('north')}
          <div />
          {renderMiniTile('west')}
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-sunflower-buttercup/50 bg-sunflower-buttercup/15 py-3">
            <span className="text-2xl leading-none">🏠</span>
            <span className="mt-1 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
              我家
            </span>
          </div>
          {renderMiniTile('east')}
          <div />
          {renderMiniTile('south')}
          <div />
        </div>
      </div>
    );
  }

  // Mode 3: Relative Perspective Swap Stage (Vertical for N/S, Horizontal for E/W)
  const oppositeDir = OPPOSITE_DIRECTION[targetDirection];
  const isVertical = targetDirection === 'north' || targetDirection === 'south';
  const landmarkFirst = targetDirection === 'north' || targetDirection === 'west';

  const activeLookDir = observerAt === 'home' ? targetDirection : oppositeDir;
  const activeLookMeta = DIRECTION_META[activeLookDir];

  const homeCard = (
    <div
      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-3 transition-all ${
        observerAt === 'home'
          ? 'border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 shadow-storybook-sm ring-4 ring-mint-meadow-green/20'
          : 'border-sunrise-peach-coral/40 bg-storybook-paper-white dark:bg-deep-pine-ink/90'
      }`}
    >
      {observerAt === 'home' && (
        <span className="mb-1.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-storybook-paper-white dark:bg-deep-pine-ink px-2.5 py-1 text-[11px] font-extrabold text-primary dark:text-secondary-container shadow-sm">
          🧒 我站在【我家】看！
        </span>
      )}
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none">🏠</span>
        <div className="text-left">
          <div className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            温馨我家
          </div>
          <div className="text-[11px] font-semibold text-soft-sage-slate dark:text-soft-mint-mist/80">
            {observerAt === 'home' ? '当前出发点' : '要找的目的地'}
          </div>
        </div>
      </div>
    </div>
  );

  const landmarkCard = (
    <div
      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-3 transition-all ${
        observerAt === 'landmark'
          ? 'border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 shadow-storybook-sm ring-4 ring-mint-meadow-green/20'
          : 'border-polaris-sky-blue/40 bg-storybook-paper-white dark:bg-deep-pine-ink/90'
      }`}
    >
      {observerAt === 'landmark' && (
        <span className="mb-1.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-storybook-paper-white dark:bg-deep-pine-ink px-2.5 py-1 text-[11px] font-extrabold text-primary dark:text-secondary-container shadow-sm">
          🧒 我站在【{targetLandmark.name}】看！
        </span>
      )}
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none">{targetLandmark.emoji}</span>
        <div className="text-left">
          <div className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            {targetLandmark.name}
          </div>
          <div className="text-[11px] font-semibold text-soft-sage-slate dark:text-soft-mint-mist/80">
            {observerAt === 'landmark' ? '当前观察点' : `在我家${DIRECTION_META[targetDirection].fullLabel}`}
          </div>
        </div>
      </div>
    </div>
  );

  const lookPillText =
    observerAt === 'home'
      ? `往${DIRECTION_META[targetDirection].label}看${targetLandmark.name}`
      : answeredCorrectly
        ? `往${DIRECTION_META[oppositeDir].label}看我家`
        : '回头看我家在？面';

  const connectorBadge = (
    <div className="flex flex-col items-center justify-center gap-1 py-1">
      <div
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-storybook-sm ${
          observerAt === 'landmark' && !answeredCorrectly
            ? 'bg-sunflower-buttercup text-deep-pine-ink'
            : `${activeLookMeta.bgClass} ${activeLookDir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white'}`
        }`}
      >
        <span>{lookPillText}</span>
        {renderDirectionArrow(activeLookDir)}
      </div>
    </div>
  );

  return (
    <div className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
          <Footprints className="h-4 w-4 text-mint-meadow-green" />
          相对视角观察台
        </span>
        <span className="rounded-full bg-soft-mint-mist dark:bg-primary/30 px-2.5 py-0.5 text-[11px] font-extrabold text-primary dark:text-secondary-container">
          {isVertical ? '北在上 · 南在下' : '西在左 · 东在右'}
        </span>
      </div>

      <div
        className={`rounded-2xl bg-cloud-mint-meadow dark:bg-deep-pine-ink/60 p-4 ${
          isVertical
            ? 'flex flex-col items-center gap-2'
            : 'grid grid-cols-[1fr_auto_1fr] items-center gap-2'
        }`}
      >
        {landmarkFirst ? landmarkCard : homeCard}
        {connectorBadge}
        {landmarkFirst ? homeCard : landmarkCard}
      </div>

      <button
        type="button"
        onClick={onToggleObserver}
        className="tactile-btn mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-mint-meadow-green/40 bg-soft-mint-mist dark:bg-primary/30 py-3 text-sm font-extrabold text-primary dark:text-secondary-container"
      >
        <RefreshCw className="h-4 w-4 stroke-[2.5]" />
        <span>
          走过去看看：当前站在【{observerAt === 'home' ? '我家门口' : `${targetLandmark.name}门口`}】
        </span>
      </button>
    </div>
  );
}
