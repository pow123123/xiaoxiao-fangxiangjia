import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export interface CelebrationModalProps {
  readonly open: boolean;
  readonly title: string;
  readonly subtitle: string;
  readonly rewardStars: number;
  readonly actionLabel: string;
  readonly onAction: () => void;
}

export function CelebrationModal({
  open,
  title,
  subtitle,
  rewardStars,
  actionLabel,
  onAction,
}: CelebrationModalProps): React.ReactElement | null {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-deep-pine-ink/40 p-5 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/50 bg-storybook-paper-white dark:bg-deep-pine-ink p-6 text-center shadow-sticker-dock">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-sunflower-buttercup/20">
          <Sparkles className="h-10 w-10 text-sunflower-buttercup animate-gentle-bob" />
        </div>

        <h2 className="text-2xl font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
          {title}
        </h2>
        <p className="mt-2 text-base font-semibold leading-relaxed text-soft-sage-slate dark:text-soft-mint-mist">
          {subtitle}
        </p>

        <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border-2 border-sunflower-buttercup/40 bg-sunflower-buttercup/15 px-4 py-2">
          <Star className="h-5 w-5 fill-sunflower-buttercup text-sunflower-buttercup" />
          <span className="text-base font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            获得 +{rewardStars} 颗小星星
          </span>
        </div>

        <button
          type="button"
          onClick={onAction}
          className="tactile-btn mt-6 w-full rounded-full border-b-4 border-deep-meadow-press bg-mint-meadow-green py-3.5 text-lg font-extrabold text-storybook-paper-white shadow-storybook"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
