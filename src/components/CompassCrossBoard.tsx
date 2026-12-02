import React from 'react';
import { Home, Lock, PlusCircle } from 'lucide-react';
import { DIRECTION_META } from '../data/directions';
import type { DeductionHintMode } from '../hooks/useDirectionDeduction';
import type { DirectionKey, ScreenSlot } from '../types/direction';

export interface CompassCrossBoardProps {
  readonly lockedSlot: ScreenSlot;
  readonly oppositeOfLockedSlot: ScreenSlot;
  readonly placements: Readonly<Partial<Record<ScreenSlot, DirectionKey>>>;
  readonly selectedSlot: ScreenSlot | null;
  readonly shakeSlot: ScreenSlot | null;
  readonly activeHint: DeductionHintMode;
  readonly hintHighlightSlot: ScreenSlot | null;
  readonly onSelectSlot: (slot: ScreenSlot) => void;
}

export function CompassCrossBoard({
  lockedSlot,
  oppositeOfLockedSlot,
  placements,
  selectedSlot,
  shakeSlot,
  activeHint,
  hintHighlightSlot,
  onSelectSlot,
}: CompassCrossBoardProps): React.ReactElement {
  const isHorizontalOpposite =
    (lockedSlot === 'left' && oppositeOfLockedSlot === 'right') ||
    (lockedSlot === 'right' && oppositeOfLockedSlot === 'left');

  const renderSlot = (slot: ScreenSlot) => {
    const placedDir = placements[slot];
    const isLocked = slot === lockedSlot;
    const isSelected = slot === selectedSlot && !placedDir;
    const isHintHighlighted = slot === hintHighlightSlot;
    const isShaking = slot === shakeSlot;

    if (placedDir) {
      const meta = DIRECTION_META[placedDir];
      const textColor =
        placedDir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white';

      return (
        <div
          className={`relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-b-4 shadow-storybook transition-all ${meta.bgClass} ${meta.borderPressClass} ${textColor} ${
            isHintHighlighted ? 'scale-105 ring-4 ring-mint-meadow-green' : ''
          }`}
        >
          {isLocked && (
            <span className="absolute right-2 top-2 rounded-full bg-storybook-paper-white/25 p-1">
              <Lock className="h-3.5 w-3.5" />
            </span>
          )}
          <span className="text-xl leading-none">{meta.emoji}</span>
          <span className="mt-1 text-3xl font-extrabold leading-none">{meta.label}</span>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onSelectSlot(slot)}
        className={`tactile-btn flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
          isShaking ? 'animate-wiggle-soft border-sunrise-peach-coral bg-sunrise-peach-coral/10' : ''
        } ${
          isHintHighlighted
            ? 'scale-105 border-sunflower-buttercup bg-sunflower-buttercup/20 ring-4 ring-sunflower-buttercup/40'
            : isSelected
              ? 'border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 ring-4 ring-mint-meadow-green/25'
              : 'border-pastel-border-mint dark:border-soft-sage-slate/40 bg-surface-container-low dark:bg-deep-pine-ink/70'
        }`}
      >
        <PlusCircle
          className={`h-6 w-6 ${
            isSelected
              ? 'text-mint-meadow-green'
              : 'text-soft-sage-slate dark:text-soft-mint-mist/70'
          }`}
        />
        <span
          className={`mt-1.5 text-xs font-extrabold ${
            isSelected
              ? 'text-primary dark:text-secondary-container'
              : 'text-soft-sage-slate dark:text-soft-mint-mist/80'
          }`}
        >
          点我贴方向
        </span>
      </button>
    );
  };

  return (
    <div className="relative mx-auto w-full rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-5 shadow-storybook">
      {/* Background SVG Guide Rings & Hint Arrows */}
      <svg
        viewBox="0 0 300 300"
        className="pointer-events-none absolute inset-0 h-full w-full p-5"
        aria-hidden="true"
      >
        <circle
          cx="150"
          cy="150"
          r="98"
          fill="none"
          stroke={activeHint === 'clockwise' ? '#2EC492' : '#D7EFE3'}
          strokeWidth={activeHint === 'clockwise' ? '4.5' : '3'}
          strokeDasharray="10 9"
          className={activeHint === 'clockwise' ? 'animate-dash-flow' : ''}
        />
        {activeHint === 'clockwise' && (
          <g fill="#2EC492">
            <polygon points="222,74 233,86 216,89" />
            <polygon points="222,226 208,233 211,216" />
            <polygon points="78,226 67,214 84,211" />
            <polygon points="78,74 92,67 89,84" />
          </g>
        )}
        {activeHint === 'opposite' && (
          <line
            x1={isHorizontalOpposite ? 55 : 150}
            y1={isHorizontalOpposite ? 150 : 55}
            x2={isHorizontalOpposite ? 245 : 150}
            y2={isHorizontalOpposite ? 150 : 245}
            stroke="#FFB830"
            strokeWidth="5"
            strokeDasharray="8 8"
            className="animate-dash-flow"
          />
        )}
      </svg>

      {/* 3x3 Cross Grid */}
      <div className="relative z-10 grid grid-cols-3 grid-rows-3 place-items-center gap-3">
        <div />
        {renderSlot('top')}
        <div />

        {renderSlot('left')}
        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-soft-mint-mist dark:bg-primary/25 shadow-storybook-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-storybook-paper-white dark:bg-deep-pine-ink text-mint-meadow-green shadow-sm">
            <Home className="h-6 w-6 stroke-[2.4]" />
          </span>
          <span className="mt-1.5 text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            我家
          </span>
        </div>
        {renderSlot('right')}

        <div />
        {renderSlot('bottom')}
        <div />
      </div>
    </div>
  );
}
