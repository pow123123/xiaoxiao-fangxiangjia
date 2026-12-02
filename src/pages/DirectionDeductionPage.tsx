import React from 'react';
import { ArrowLeftRight, RotateCw } from 'lucide-react';
import { TopAppBar } from '../components/TopAppBar';
import { BottomNavBar } from '../components/BottomNavBar';
import { SpeakerButton } from '../components/SpeakerButton';
import { CompassCrossBoard } from '../components/CompassCrossBoard';
import { DirectionStickerTray } from '../components/DirectionStickerTray';
import { CelebrationModal } from '../components/CelebrationModal';
import { DIRECTION_META } from '../data/directions';
import { useDirectionDeduction } from '../hooks/useDirectionDeduction';

export interface DirectionDeductionPageProps {
  readonly className?: string;
}

export function DirectionDeductionPage({
  className = '',
}: DirectionDeductionPageProps): React.ReactElement {
  const {
    puzzle,
    totalRounds,
    placements,
    selectedSlot,
    shakeSlot,
    feedbackMessage,
    activeHint,
    hintHighlightSlot,
    isComplete,
    usedDirections,
    lockedDirection,
    oppositeOfLockedSlot,
    selectSlot,
    placeDirection,
    switchDifficulty,
    triggerClockwiseHint,
    triggerOppositeHint,
    nextRound,
  } = useDirectionDeduction();

  const lockedMeta = DIRECTION_META[lockedDirection];
  const promptSpeech = `这里已经是${lockedMeta.fullLabel}啦，请你用顺时针东南西北或者相对好朋友，把其他三个方向贴上去吧！`;

  return (
    <div className={`min-h-dvh bg-cloud-mint-meadow dark:bg-deep-pine-ink pb-28 ${className}`}>
      <TopAppBar
        title="定一推三小能手"
        showBack
        rightBadge={`第 ${puzzle.round} / ${totalRounds} 关`}
      />

      <main className="mx-auto max-w-md space-y-3.5 px-4 pt-1">
        {/* Difficulty Toggle Pill */}
        <div className="grid grid-cols-2 gap-1.5 rounded-full border border-pastel-border-mint dark:border-soft-sage-slate/40 bg-soft-mint-mist dark:bg-deep-pine-ink/80 p-1.5">
          <button
            type="button"
            onClick={() => switchDifficulty('standard')}
            className={`tactile-btn rounded-full py-2.5 text-xs font-extrabold transition-all ${
              puzzle.difficulty === 'standard'
                ? 'bg-mint-meadow-green text-storybook-paper-white shadow-storybook-sm'
                : 'text-soft-sage-slate dark:text-soft-mint-mist'
            }`}
          >
            太阳升起 · 标准视角
          </button>
          <button
            type="button"
            onClick={() => switchDifficulty('rotated')}
            className={`tactile-btn rounded-full py-2.5 text-xs font-extrabold transition-all ${
              puzzle.difficulty === 'rotated'
                ? 'bg-mint-meadow-green text-storybook-paper-white shadow-storybook-sm'
                : 'text-soft-sage-slate dark:text-soft-mint-mist'
            }`}
          >
            转身挑战 · 旋转视角
          </button>
        </div>

        {/* Audio Instruction Bubble */}
        <section className="flex items-center gap-3 rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-3.5 shadow-storybook-sm">
          <SpeakerButton text={promptSpeech} size="md" label="听题目" />
          <div className="min-w-0 flex-1">
            <p className="text-base font-extrabold leading-snug text-deep-pine-ink dark:text-storybook-paper-white">
              这里已经是
              <span className={`mx-0.5 font-black ${lockedMeta.textClass}`}>
                【{lockedMeta.label}】
              </span>
              面啦，请你把其他三个方向贴上去吧！
            </p>
            {feedbackMessage && (
              <p className="mt-1 text-xs font-bold text-primary dark:text-secondary-container">
                ✨ {feedbackMessage}
              </p>
            )}
          </div>
        </section>

        {/* Center 3x3 Cross Board */}
        <CompassCrossBoard
          lockedSlot={puzzle.lockedSlot}
          oppositeOfLockedSlot={oppositeOfLockedSlot}
          placements={placements}
          selectedSlot={selectedSlot}
          shakeSlot={shakeSlot}
          activeHint={activeHint}
          hintHighlightSlot={hintHighlightSlot}
          onSelectSlot={selectSlot}
        />

        {/* Dual Pedagogical Hint Pills */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={triggerClockwiseHint}
            className={`tactile-btn flex items-center justify-center gap-1.5 rounded-full border-2 py-3 text-xs font-extrabold shadow-storybook-sm ${
              activeHint === 'clockwise'
                ? 'border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 text-primary dark:text-secondary-container'
                : 'border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink text-deep-pine-ink dark:text-storybook-paper-white'
            }`}
          >
            <RotateCw className="h-4 w-4 text-mint-meadow-green stroke-[2.6]" />
            <span>顺时针：东南西北</span>
          </button>

          <button
            type="button"
            onClick={triggerOppositeHint}
            className={`tactile-btn flex items-center justify-center gap-1.5 rounded-full border-2 py-3 text-xs font-extrabold shadow-storybook-sm ${
              activeHint === 'opposite'
                ? 'border-sunflower-buttercup bg-sunflower-buttercup/15 text-deep-pine-ink dark:text-storybook-paper-white'
                : 'border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink text-deep-pine-ink dark:text-storybook-paper-white'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4 text-polaris-sky-blue stroke-[2.6]" />
            <span>相对：东对西南对北</span>
          </button>
        </div>

        {/* Bottom Chunky Direction Sticker Tray */}
        <DirectionStickerTray usedDirections={usedDirections} onPickDirection={placeDirection} />
      </main>

      <CelebrationModal
        open={isComplete}
        title="太厉害啦！"
        subtitle="你已经用顺时针和相对好朋友，把东、南、西、北四个方向全都找出来啦！"
        rewardStars={2}
        actionLabel="挑战下一关"
        onAction={nextRound}
      />

      <BottomNavBar />
    </div>
  );
}
