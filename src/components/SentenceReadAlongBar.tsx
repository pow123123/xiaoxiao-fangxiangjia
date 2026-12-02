import React from 'react';
import { Mic, Volume2 } from 'lucide-react';

export interface SentenceReadAlongBarProps {
  readonly parts: readonly [string, string];
  readonly highlightStep: 0 | 1 | 2;
  readonly revealed: boolean;
  readonly onPlayReadAlong: () => void;
}

export function SentenceReadAlongBar({
  parts,
  highlightStep,
  revealed,
  onPlayReadAlong,
}: SentenceReadAlongBarProps): React.ReactElement {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-mint-meadow-green/35 bg-soft-mint-mist dark:bg-primary/25 p-3 shadow-storybook-sm">
      <button
        type="button"
        onClick={onPlayReadAlong}
        aria-label="播放跟读句子"
        className="tactile-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-2 border-deep-meadow-press bg-mint-meadow-green text-storybook-paper-white"
      >
        <Volume2 className="h-5 w-5 stroke-[2.5]" />
      </button>

      <div className="min-w-0 flex-1 text-sm font-bold leading-snug text-deep-pine-ink dark:text-storybook-paper-white">
        <div className="text-[11px] font-extrabold text-primary dark:text-secondary-container">
          跟我大声读：
        </div>
        {revealed ? (
          <p className="mt-0.5 text-sm font-extrabold">
            <span
              className={`rounded-md px-0.5 transition-colors ${
                highlightStep === 1 ? 'bg-sunflower-buttercup/40' : ''
              }`}
            >
              {parts[0]}
            </span>
            <span
              className={`rounded-md px-0.5 text-primary dark:text-secondary-container transition-colors ${
                highlightStep === 2 ? 'bg-sunflower-buttercup/50' : ''
              }`}
            >
              {parts[1]}
            </span>
          </p>
        ) : (
          <p className="mt-0.5 text-xs font-semibold text-soft-sage-slate dark:text-soft-mint-mist">
            选出正确答案后，一起大声把完整句子读出来吧！
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onPlayReadAlong}
        disabled={!revealed}
        className={`tactile-btn flex shrink-0 items-center gap-1 rounded-full border-2 px-3 py-2 text-xs font-extrabold ${
          revealed
            ? 'border-mint-meadow-green/50 bg-storybook-paper-white dark:bg-deep-pine-ink text-primary dark:text-secondary-container'
            : 'cursor-not-allowed border-pastel-border-mint bg-storybook-paper-white/50 text-soft-sage-slate/60'
        }`}
      >
        <Mic className="h-3.5 w-3.5" />
        <span>试着说</span>
      </button>
    </div>
  );
}
