import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { TopAppBar } from '../components/TopAppBar';
import { BottomNavBar } from '../components/BottomNavBar';
import { SpeakerButton } from '../components/SpeakerButton';
import { RelativeViewStage } from '../components/RelativeViewStage';
import { SentenceReadAlongBar } from '../components/SentenceReadAlongBar';
import { useApp } from '../context/AppContext';
import { CLOCKWISE_DIRECTIONS, DIRECTION_META } from '../data/directions';
import { useExpressionQuiz } from '../hooks/useExpressionQuiz';
import type { QuizMode } from '../types/direction';

export interface ExpressionQuizPageProps {
  readonly className?: string;
}

const QUIZ_MODES: readonly { readonly id: QuizMode; readonly label: string }[] = [
  { id: 'what_is_at', label: '我家有什么' },
  { id: 'which_is_at', label: '什么在我家' },
  { id: 'relative_swap', label: '换个位置看' },
] as const;

export function ExpressionQuizPage({
  className = '',
}: ExpressionQuizPageProps): React.ReactElement {
  const { homeMap } = useApp();
  const {
    mode,
    question,
    totalRounds,
    observerAt,
    answeredCorrectly,
    wrongOptionKey,
    readAlongHighlight,
    landmarkOptions,
    switchMode,
    toggleObserverLocation,
    submitLandmarkAnswer,
    submitDirectionAnswer,
    playReadAlong,
    nextQuestion,
  } = useExpressionQuiz();

  const targetDirMeta = DIRECTION_META[question.targetDirection];
  const answerDirMeta = DIRECTION_META[question.answerDirection];

  const modeSubtitle =
    mode === 'what_is_at'
      ? '我家的某面有什么'
      : mode === 'which_is_at'
        ? '什么在我家的某面'
        : '相对视角挑战';

  return (
    <div className={`min-h-dvh bg-cloud-mint-meadow dark:bg-deep-pine-ink pb-28 ${className}`}>
      <TopAppBar title="小小方向播报员" showBack />

      <main className="mx-auto max-w-md space-y-3.5 px-4 pt-1">
        {/* 3-Mode Segmented Pill Switcher */}
        <div className="grid grid-cols-3 gap-1 rounded-full border border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink/90 p-1.5 shadow-storybook-sm">
          {QUIZ_MODES.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchMode(tab.id)}
                className={`tactile-btn inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-mint-meadow-green text-storybook-paper-white shadow-sm'
                    : 'text-soft-sage-slate dark:text-soft-mint-mist'
                }`}
              >
                {active && <Compass className="h-3.5 w-3.5 shrink-0" />}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Progress Pill Row */}
        <div className="flex items-center justify-between px-1">
          <span className="rounded-full bg-soft-mint-mist dark:bg-primary/30 px-3 py-1 text-xs font-extrabold text-primary dark:text-secondary-container">
            ✨ 第 {question.round}/{totalRounds} 题 · {modeSubtitle}
          </span>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalRounds }, (_, i) => {
              const stepNum = i + 1;
              const isCurrent = stepNum === question.round;
              const isPast = stepNum < question.round;
              return (
                <span
                  key={stepNum}
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold ${
                    isCurrent
                      ? 'bg-sunflower-buttercup text-deep-pine-ink scale-110'
                      : isPast
                        ? 'bg-mint-meadow-green text-storybook-paper-white'
                        : 'bg-pastel-border-mint dark:bg-soft-sage-slate/40'
                  }`}
                >
                  {isCurrent ? stepNum : ''}
                </span>
              );
            })}
          </div>
        </div>

        {/* Spoken Question Card */}
        <section className="flex items-center gap-3.5 rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
          <SpeakerButton text={question.spokenPrompt} size="lg" label="听题目" />

          <div className="min-w-0 flex-1">
            {mode === 'what_is_at' && (
              <p className="text-lg font-extrabold leading-snug text-deep-pine-ink dark:text-storybook-paper-white">
                我家的
                <span className={`mx-0.5 font-black underline decoration-wavy ${targetDirMeta.textClass}`}>
                  【{targetDirMeta.label}】面
                </span>
                有什么？
              </p>
            )}

            {mode === 'which_is_at' && (
              <p className="text-lg font-extrabold leading-snug text-deep-pine-ink dark:text-storybook-paper-white">
                <span className="mr-1 inline-block rounded-lg border-2 border-dashed border-sunflower-buttercup bg-sunflower-buttercup/15 px-2 py-0.5 text-sunflower-buttercup-press dark:text-sunflower-buttercup">
                  什么
                </span>
                在我家的
                <span className={`mx-0.5 font-black underline decoration-wavy ${targetDirMeta.textClass}`}>
                  【{targetDirMeta.label}】面
                </span>
                ？
              </p>
            )}

            {mode === 'relative_swap' && (
              <p className="text-base font-extrabold leading-relaxed text-deep-pine-ink dark:text-storybook-paper-white">
                {question.targetLandmark.name}在我家的
                <span className={`mx-0.5 font-black underline decoration-wavy ${targetDirMeta.textClass}`}>
                  【{targetDirMeta.label}】面
                </span>
                ，那么我家在{question.targetLandmark.name}的（
                <span
                  className={`mx-1 inline-block rounded-lg border-2 px-2.5 py-0.5 font-black ${
                    answeredCorrectly
                      ? `border-mint-meadow-green bg-soft-mint-mist ${answerDirMeta.textClass}`
                      : 'border-dashed border-sunflower-buttercup bg-sunflower-buttercup/15 text-sunflower-buttercup-press'
                  }`}
                >
                  {answeredCorrectly ? answerDirMeta.label : '？'}
                </span>
                ）面？
              </p>
            )}

            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-soft-mint-mist dark:bg-primary/25 px-2.5 py-0.5 text-[11px] font-bold text-primary dark:text-secondary-container">
              🔊 点击蓝色喇叭随时重听题目
            </span>
          </div>
        </section>

        {/* Interactive Perspective / Mini Map Stage */}
        <RelativeViewStage
          mode={mode}
          homeMap={homeMap}
          targetDirection={question.targetDirection}
          targetLandmark={question.targetLandmark}
          observerAt={observerAt}
          answeredCorrectly={answeredCorrectly}
          onToggleObserver={toggleObserverLocation}
        />

        {/* 2x2 Oversized Choice Grid */}
        <section>
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
              {mode === 'relative_swap' ? '请选出正确方向贴纸：' : '请选出正确地标贴纸：'}
            </span>
            <span className="text-[11px] font-semibold text-soft-sage-slate dark:text-soft-mint-mist">
              轻触大贴纸作答
            </span>
          </div>

          {mode === 'relative_swap' ? (
            <div className="grid grid-cols-2 gap-3">
              {CLOCKWISE_DIRECTIONS.map((dir) => {
                const meta = DIRECTION_META[dir];
                const isCorrectHighlight = answeredCorrectly && dir === question.answerDirection;
                const isWrongShake = wrongOptionKey === dir;
                return (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => submitDirectionAnswer(dir)}
                    className={`tactile-btn flex min-h-[96px] flex-col items-center justify-center rounded-2xl border-2 border-b-4 bg-storybook-paper-white dark:bg-deep-pine-ink p-3 shadow-storybook-sm transition-all ${
                      isWrongShake ? 'animate-wiggle-soft border-sunrise-peach-coral' : ''
                    } ${
                      isCorrectHighlight
                        ? 'scale-[1.03] border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 ring-4 ring-mint-meadow-green/25'
                        : `border-pastel-border-mint dark:border-soft-sage-slate/40 ${meta.borderPressClass}`
                    }`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xl ${meta.softBgClass}`}>
                      {meta.emoji}
                    </span>
                    <span className="mt-1 text-3xl font-extrabold leading-none text-deep-pine-ink dark:text-storybook-paper-white">
                      {meta.label}
                    </span>
                    <span className="mt-1 text-xs font-bold text-soft-sage-slate dark:text-soft-mint-mist">
                      {meta.natureCue}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {landmarkOptions.map((item) => {
                const isCorrectHighlight =
                  answeredCorrectly && item.name === question.targetLandmark.name;
                const isWrongShake = wrongOptionKey === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => submitLandmarkAnswer(item)}
                    className={`tactile-btn flex min-h-[88px] flex-col items-center justify-center rounded-2xl border-2 border-b-4 bg-storybook-paper-white dark:bg-deep-pine-ink p-3 shadow-storybook-sm transition-all ${
                      isWrongShake ? 'animate-wiggle-soft border-sunrise-peach-coral' : ''
                    } ${
                      isCorrectHighlight
                        ? 'scale-[1.03] border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 ring-4 ring-mint-meadow-green/25'
                        : 'border-pastel-border-mint border-b-mint-meadow-green/40 dark:border-soft-sage-slate/40'
                    }`}
                  >
                    <span className="text-3xl leading-none">{item.emoji}</span>
                    <span className="mt-1.5 text-lg font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Read-Along Strip & Next Question CTA */}
        <SentenceReadAlongBar
          parts={question.completedSentenceParts}
          highlightStep={readAlongHighlight}
          revealed={answeredCorrectly}
          onPlayReadAlong={playReadAlong}
        />

        {answeredCorrectly && (
          <button
            type="button"
            onClick={nextQuestion}
            className="tactile-btn flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-deep-meadow-press bg-mint-meadow-green py-3.5 text-base font-extrabold text-storybook-paper-white shadow-storybook"
          >
            <span>太棒啦！继续下一题</span>
            <ArrowRight className="h-5 w-5 stroke-[2.6]" />
          </button>
        )}
      </main>

      <BottomNavBar />
    </div>
  );
}
