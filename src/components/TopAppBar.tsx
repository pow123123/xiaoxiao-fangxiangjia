import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Star, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface TopAppBarProps {
  readonly title?: string;
  readonly showBack?: boolean;
  readonly rightBadge?: string;
}

export function TopAppBar({
  title,
  showBack = false,
  rightBadge,
}: TopAppBarProps): React.ReactElement {
  const navigate = useNavigate();
  const { progress, toggleAudioEnabled, speech } = useApp();

  const handleToggleAudio = () => {
    toggleAudioEnabled();
    if (!progress.audioEnabled) {
      speech.speak('语音小助手已打开！', { force: true });
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full pt-safe bg-cloud-mint-meadow/90 dark:bg-deep-pine-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-4 py-3">
        {showBack ? (
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                speech.playPop();
                navigate(-1);
              }}
              aria-label="返回上一页"
              className="tactile-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink text-deep-pine-ink dark:text-storybook-paper-white shadow-storybook-sm"
            >
              <ArrowLeft className="h-5 w-5 stroke-[2.5]" />
            </button>
            <Link
              to="/"
              className="truncate text-lg font-extrabold tracking-tight text-deep-pine-ink dark:text-storybook-paper-white"
            >
              {title ?? '小小方向家'}
            </Link>
          </div>
        ) : (
          <Link
            to="/"
            onClick={() => speech.playPop()}
            className="tactile-btn flex items-center gap-2 rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink py-1.5 pl-2 pr-4 shadow-storybook-sm"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint-meadow-green text-storybook-paper-white">
              <Compass className="h-5 w-5 stroke-[2.5]" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-deep-pine-ink dark:text-storybook-paper-white">
              {title ?? '小小方向家'}
            </span>
          </Link>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {rightBadge ? (
            <span className="rounded-full border border-mint-meadow-green/30 bg-soft-mint-mist dark:bg-primary/30 px-3 py-1.5 text-xs font-extrabold text-primary dark:text-secondary-container">
              {rightBadge}
            </span>
          ) : (
            <div className="flex items-center gap-1.5 rounded-full border-2 border-sunflower-buttercup/40 bg-storybook-paper-white dark:bg-deep-pine-ink px-3 py-1.5 shadow-storybook-sm">
              <Star className="h-4 w-4 fill-sunflower-buttercup text-sunflower-buttercup" />
              <span className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                {progress.stars}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={progress.audioEnabled ? '关闭语音朗读' : '开启语音朗读'}
            className={`tactile-btn flex h-11 w-11 items-center justify-center rounded-full border-b-4 shadow-storybook-sm ${
              progress.audioEnabled
                ? 'border-polaris-sky-press bg-polaris-sky-blue text-storybook-paper-white'
                : 'border-pastel-border-mint bg-soft-mint-mist dark:bg-deep-pine-ink text-soft-sage-slate dark:text-soft-mint-mist'
            }`}
          >
            {progress.audioEnabled ? (
              <Volume2 className="h-5 w-5 stroke-[2.5]" />
            ) : (
              <VolumeX className="h-5 w-5 stroke-[2.5]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
