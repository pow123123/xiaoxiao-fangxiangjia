import React from 'react';
import { CLOCKWISE_DIRECTIONS, DIRECTION_META } from '../data/directions';
import type { DirectionKey } from '../types/direction';

export interface DirectionStickerTrayProps {
  readonly usedDirections: ReadonlySet<DirectionKey>;
  readonly onPickDirection: (dir: DirectionKey) => void;
}

export function DirectionStickerTray({
  usedDirections,
  onPickDirection,
}: DirectionStickerTrayProps): React.ReactElement {
  return (
    <div className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-3 shadow-storybook">
      <div className="grid grid-cols-4 gap-2.5">
        {CLOCKWISE_DIRECTIONS.map((dir) => {
          const meta = DIRECTION_META[dir];
          const isUsed = usedDirections.has(dir);
          const textColor =
            dir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white';

          return (
            <button
              key={dir}
              type="button"
              disabled={isUsed}
              onClick={() => onPickDirection(dir)}
              className={`tactile-btn flex min-h-[76px] flex-col items-center justify-center rounded-2xl border-b-4 transition-all ${
                isUsed
                  ? 'cursor-not-allowed border-pastel-border-mint bg-soft-mint-mist/60 dark:bg-deep-pine-ink/50 opacity-40'
                  : `${meta.bgClass} ${meta.borderPressClass} ${textColor} shadow-storybook-sm`
              }`}
            >
              <span className="text-lg leading-none">{meta.emoji}</span>
              <span className="mt-1 text-2xl font-extrabold leading-none">{meta.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
