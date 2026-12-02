import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Sparkles, Star, Volume2 } from 'lucide-react';
import { TopAppBar } from '../components/TopAppBar';
import { BottomNavBar } from '../components/BottomNavBar';
import { SpeakerButton } from '../components/SpeakerButton';
import {
  AdventureThumbnail,
  StorybookHeroIllustration,
} from '../components/StorybookIllustrations';
import { useApp } from '../context/AppContext';
import { CLOCKWISE_DIRECTIONS, DIRECTION_META } from '../data/directions';
import { ADVENTURE_CARDS, HOME_WELCOME_SPEECH } from '../data/navigation';

export interface HomePageProps {
  readonly className?: string;
}

export function HomePage({ className = '' }: HomePageProps): React.ReactElement {
  const { progress, speech } = useApp();
  const filledStars = Math.min(3, Math.floor(progress.stars / 4));

  return (
    <div className={`min-h-dvh bg-cloud-mint-meadow dark:bg-deep-pine-ink pb-28 ${className}`}>
      <TopAppBar title="小小方向家" />

      <main className="mx-auto max-w-md space-y-5 px-4 pt-2">
        {/* Hero Welcome Banner matching Stitch Home */}
        <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint-mist dark:bg-primary/30 px-3 py-1 text-xs font-extrabold text-primary dark:text-secondary-container">
            <span>🌱</span>
            <span>快乐认知 · 空间启蒙</span>
          </div>

          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-deep-pine-ink dark:text-storybook-paper-white">
            你好，小小探险家！
          </h1>
          <p className="mt-1 text-sm font-semibold text-soft-sage-slate dark:text-soft-mint-mist/85">
            今天我们一起来寻找神奇的东、南、西、北吧！
          </p>

          {/* Illustrated Town + 4 Direction Emblem Badges */}
          <div className="relative mt-3.5 overflow-hidden rounded-2xl">
            <StorybookHeroIllustration />
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {CLOCKWISE_DIRECTIONS.map((dir) => {
                const meta = DIRECTION_META[dir];
                return (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => {
                      speech.playPop();
                      speech.speak(`${meta.poeticTag}，${meta.natureCue}`, { force: true });
                    }}
                    className="tactile-btn flex items-center gap-2 rounded-full border border-pastel-border-mint dark:border-soft-sage-slate/40 bg-cloud-mint-meadow dark:bg-deep-pine-ink/80 px-2.5 py-1.5 shadow-sm"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${meta.bgClass} ${
                        dir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white'
                      }`}
                    >
                      {meta.label}
                    </span>
                    <span className="truncate text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                      {meta.poeticTag} {meta.emoji}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Listen CTA */}
          <button
            type="button"
            onClick={() => {
              speech.playPop();
              speech.speak(HOME_WELCOME_SPEECH, { force: true });
            }}
            className="tactile-btn mt-4 flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-polaris-sky-press bg-polaris-sky-blue py-3.5 text-base font-extrabold text-storybook-paper-white shadow-storybook-sm"
          >
            <Volume2 className="h-5 w-5 stroke-[2.6]" />
            <span>点我听引导 📣</span>
          </button>

          {/* Today's Star Energy Bar */}
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-cloud-mint-meadow dark:bg-primary/20 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sunflower-buttercup/20">
                <Star className="h-5 w-5 fill-sunflower-buttercup text-sunflower-buttercup" />
              </span>
              <div>
                <div className="text-xs font-bold text-soft-sage-slate dark:text-soft-mint-mist">
                  今日探险能量
                </div>
                <div className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                  {progress.stars} / {progress.dailyGoal} 颗星星
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    idx < filledStars
                      ? 'bg-sunflower-buttercup text-storybook-paper-white'
                      : 'bg-pastel-border-mint/70 dark:bg-soft-sage-slate/40 text-soft-sage-slate'
                  }`}
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Adventure Card Section Header */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-5 w-5 text-sunflower-buttercup" />
            <h2 className="text-lg font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
              方向大冒险
            </h2>
          </div>
          <span className="rounded-full bg-storybook-paper-white dark:bg-deep-pine-ink px-3 py-1 text-xs font-bold text-primary dark:text-secondary-container shadow-sm">
            ● 轻触卡片开玩
          </span>
        </div>

        {/* 2x2 Chunky Sticker Adventure Grid */}
        <section className="grid grid-cols-2 gap-3.5">
          {ADVENTURE_CARDS.map((card) => (
            <div
              key={card.id}
              className={`relative flex flex-col rounded-3xl border-2 border-b-4 bg-storybook-paper-white dark:bg-deep-pine-ink p-3 shadow-storybook ${card.borderClass}`}
            >
              <div className="mb-2 flex items-center justify-between gap-1">
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${card.badgeBgClass}`}>
                  {card.badge}
                </span>
                <SpeakerButton text={card.speechText} size="sm" label={`听${card.title}介绍`} />
              </div>

              <Link
                to={card.path}
                onClick={() => speech.playPop()}
                className="flex flex-1 flex-col"
              >
                <AdventureThumbnail
                  type={card.id as 'deduction' | 'home-map' | 'quiz' | 'compass'}
                />
                <h3 className="mt-2.5 text-base font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-soft-sage-slate dark:text-soft-mint-mist/80">
                  {card.subtitle}
                </p>
              </Link>
            </div>
          ))}
        </section>

        {/* Daily Mini Quest Strip */}
        <section className="flex items-center justify-between gap-3 rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-3.5 shadow-storybook">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sunrise-peach-coral/15 text-sunrise-peach-coral">
              <Gift className="h-6 w-6 stroke-[2.3]" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-sunrise-peach-coral">
                今日亲子小挑战
              </div>
              <p className="truncate text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                说说我家北面有什么吧！
              </p>
            </div>
          </div>
          <Link
            to="/quiz"
            onClick={() => speech.playPop()}
            className="tactile-btn shrink-0 rounded-full border-b-4 border-deep-meadow-press bg-mint-meadow-green px-4 py-2.5 text-sm font-extrabold text-storybook-paper-white shadow-storybook-sm"
          >
            去探险
          </Link>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
}
