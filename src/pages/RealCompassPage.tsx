import React, { useEffect } from 'react';
import { Compass, Hand, Music, Users, Volume2 } from 'lucide-react';
import { TopAppBar } from '../components/TopAppBar';
import { BottomNavBar } from '../components/BottomNavBar';
import { SpeakerButton } from '../components/SpeakerButton';
import { LiveCompassDial } from '../components/LiveCompassDial';
import { useApp } from '../context/AppContext';
import { DIRECTION_META, RHYME_MORNING_SONG } from '../data/directions';
import { useCompass } from '../hooks/useCompass';

export interface RealCompassPageProps {
  readonly className?: string;
}

export function RealCompassPage({
  className = '',
}: RealCompassPageProps): React.ReactElement {
  const { homeMap, speech, markCompassExplored } = useApp();
  const {
    mode,
    heading,
    displayAngle,
    facingDirection,
    sensorActive,
    setMode,
    setManualHeading,
  } = useCompass();

  useEffect(() => {
    markCompassExplored();
  }, [markCompassExplored]);

  const facingMeta = DIRECTION_META[facingDirection];
  const facingLandmark = homeMap[facingDirection];

  const liveAnnouncementText = `现在你正面向${facingMeta.fullLabel}！我家的${facingMeta.fullLabel}有${facingLandmark.name}哦！`;

  return (
    <div className={`min-h-dvh bg-cloud-mint-meadow dark:bg-deep-pine-ink pb-28 ${className}`}>
      <TopAppBar title="神奇实景小罗盘" showBack />

      <main className="mx-auto max-w-md space-y-4 px-4 pt-1">
        {/* Live vs Manual Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 rounded-full border border-pastel-border-mint dark:border-soft-sage-slate/40 bg-soft-mint-mist dark:bg-deep-pine-ink/80 p-1.5">
          <button
            type="button"
            onClick={() => {
              speech.playPop();
              setMode('live');
              speech.speak('已切换到真实小罗盘模式，拿着手机慢慢转身吧！');
            }}
            className={`tactile-btn inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-extrabold transition-all ${
              mode === 'live'
                ? 'bg-mint-meadow-green text-storybook-paper-white shadow-storybook-sm'
                : 'text-soft-sage-slate dark:text-soft-mint-mist'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>真实小罗盘</span>
          </button>
          <button
            type="button"
            onClick={() => {
              speech.playPop();
              setMode('manual');
              speech.speak('已切换到手动转一转模式，用小手拨动罗盘转圈吧！');
            }}
            className={`tactile-btn inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-extrabold transition-all ${
              mode === 'manual'
                ? 'bg-mint-meadow-green text-storybook-paper-white shadow-storybook-sm'
                : 'text-soft-sage-slate dark:text-soft-mint-mist'
            }`}
          >
            <Hand className="h-4 w-4" />
            <span>手动转一转</span>
          </button>
        </div>

        {/* Live Direction Announcement Card */}
        <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint-mist dark:bg-primary/30 px-2.5 py-0.5 text-[11px] font-extrabold text-primary dark:text-secondary-container">
              <span className="h-2 w-2 rounded-full bg-mint-meadow-green animate-pulse" />
              {mode === 'live'
                ? sensorActive
                  ? '罗盘感应中 · 随身体转动实时更新'
                  : '等待感应 · 若在室内可切换手动转盘'
                : '手动模拟中 · 拖动罗盘或点快捷方向'}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${facingMeta.softBgClass} ${facingMeta.textClass}`}>
              {facingMeta.poeticTag}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <SpeakerButton text={liveAnnouncementText} size="lg" label="听方向" />
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                你正面向
                <span className={`ml-1 font-black underline decoration-wavy ${facingMeta.textClass}`}>
                  【{facingMeta.fullLabel} {facingMeta.emoji}】
                </span>
              </h1>
              <p className="mt-1 text-xs font-bold text-soft-sage-slate dark:text-soft-mint-mist">
                ✨ {facingMeta.natureCue}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cloud-mint-meadow dark:bg-primary/20 px-3 py-1 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                <span>{facingLandmark.emoji}</span>
                <span>正对我家的：{facingLandmark.name}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Center Interactive Compass Dial */}
        <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white/80 dark:bg-deep-pine-ink/90 px-3 py-5 shadow-storybook">
          <LiveCompassDial
            mode={mode}
            heading={heading}
            displayAngle={displayAngle}
            facingDirection={facingDirection}
            homeMap={homeMap}
            onManualAngleChange={setManualHeading}
          />
          <p className="mt-3 text-center text-xs font-bold text-soft-sage-slate dark:text-soft-mint-mist">
            🌱 {mode === 'live' ? '拿着手机慢慢转一圈，方向跟着走哦～' : '手指按住罗盘圆盘轻轻转一圈试试吧！'}
          </p>
        </section>

        {/* Two Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              speech.playPop();
              speech.speak(liveAnnouncementText, { force: true });
            }}
            className="tactile-btn flex items-center justify-center gap-2 rounded-full border-b-4 border-deep-meadow-press bg-mint-meadow-green py-3.5 text-sm font-extrabold text-storybook-paper-white shadow-storybook-sm"
          >
            <Volume2 className="h-4 w-4 stroke-[2.6]" />
            <span>听当前方向</span>
          </button>

          <button
            type="button"
            onClick={() => {
              speech.playPop();
              speech.speak(RHYME_MORNING_SONG, { force: true, rate: 0.85 });
            }}
            className="tactile-btn flex items-center justify-center gap-2 rounded-full border-b-4 border-sunrise-peach-press bg-sunrise-peach-coral py-3.5 text-sm font-extrabold text-storybook-paper-white shadow-storybook-sm"
          >
            <Music className="h-4 w-4 stroke-[2.6]" />
            <span>顺时针口诀歌</span>
          </button>
        </div>

        {/* Rhyme Strip */}
        <div className="flex items-center gap-3 rounded-2xl border border-mint-meadow-green/30 bg-secondary-container/45 dark:bg-primary/30 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-meadow-green text-storybook-paper-white">
            <Music className="h-4 w-4" />
          </span>
          <div className="text-xs font-bold leading-relaxed text-deep-pine-ink dark:text-storybook-paper-white">
            <div className="font-extrabold text-primary dark:text-secondary-container">
              方向顺时针儿歌：
            </div>
            “早上起来面朝东，东、南、西、北 顺时针～”
          </div>
        </div>

        {/* Parent-Child Play Guide Card */}
        <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-soft-mint-mist dark:bg-deep-pine-ink/90 p-4">
          <div className="mb-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary dark:text-secondary-container" />
              <h2 className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                亲子客厅小游戏
              </h2>
            </div>
            <span className="rounded-full bg-storybook-paper-white dark:bg-primary/30 px-2.5 py-0.5 text-[11px] font-extrabold text-primary dark:text-secondary-container">
              一起找找看
            </span>
          </div>
          <p className="text-xs font-semibold leading-relaxed text-soft-sage-slate dark:text-soft-mint-mist">
            和宝贝一起拿着手机面向阳台窗户或客厅大门转一圈，找出太阳公公升起的【东面】，再顺时针数一数客厅的东、南、西、北各有什么家具吧！
          </p>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
}
