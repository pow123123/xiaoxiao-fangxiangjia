import React, { useState } from 'react';
import { Pencil, Volume2 } from 'lucide-react';
import { TopAppBar } from '../components/TopAppBar';
import { BottomNavBar } from '../components/BottomNavBar';
import { SpeakerButton } from '../components/SpeakerButton';
import { LandmarkPickerSheet } from '../components/LandmarkPickerSheet';
import { useApp } from '../context/AppContext';
import { DIRECTION_META } from '../data/directions';
import { SCENE_PRESETS } from '../data/landmarks';
import type { DirectionKey, LandmarkItem } from '../types/direction';

export interface MyHomeMapPageProps {
  readonly className?: string;
}

export function MyHomeMapPage({ className = '' }: MyHomeMapPageProps): React.ReactElement {
  const { homeMap, setDirectionLandmark, applyPresetMap, speech } = useApp();
  const [selectedDir, setSelectedDir] = useState<DirectionKey>('north');

  const fullSummarySpeech = `我家的北面有${homeMap.north.name}，东面有${homeMap.east.name}，南面有${homeMap.south.name}，西面有${homeMap.west.name}！`;

  const handleSelectDir = (dir: DirectionKey) => {
    speech.playPop();
    setSelectedDir(dir);
    const dirMeta = DIRECTION_META[dir];
    const lm = homeMap[dir];
    speech.speak(`这是我家的${dirMeta.fullLabel}，现在贴着${lm.name}，点下面贴纸可以更换哦！`);
  };

  const handleAssignLandmark = (landmark: LandmarkItem) => {
    speech.playPop();
    setDirectionLandmark(selectedDir, landmark);
    const dirMeta = DIRECTION_META[selectedDir];
    speech.speak(`贴好啦！我家的${dirMeta.fullLabel}有${landmark.name}！`);
  };

  const renderDirectionSlot = (dir: DirectionKey) => {
    const meta = DIRECTION_META[dir];
    const lm = homeMap[dir];
    const isSelected = selectedDir === dir;

    return (
      <button
        type="button"
        onClick={() => handleSelectDir(dir)}
        className={`tactile-btn relative flex min-h-[104px] w-full flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 transition-all ${
          isSelected
            ? 'scale-[1.03] border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 shadow-storybook ring-4 ring-mint-meadow-green/20'
            : 'border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink/90 shadow-storybook-sm'
        }`}
      >
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold ${meta.bgClass} ${
            dir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white'
          }`}
        >
          {meta.label} {meta.emoji}
        </span>

        <span className="mt-1.5 text-2xl leading-none">{lm.emoji}</span>
        <span className="mt-1 max-w-full truncate text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
          {lm.name}
        </span>

        <span
          className={`absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full ${meta.bgClass} ${
            dir === 'south' ? 'text-deep-pine-ink' : 'text-storybook-paper-white'
          }`}
        >
          <Pencil className="h-2.5 w-2.5" />
        </span>
      </button>
    );
  };

  return (
    <div className={`min-h-dvh bg-cloud-mint-meadow dark:bg-deep-pine-ink pb-28 ${className}`}>
      <TopAppBar title="布置我家的地图" showBack />

      <main className="mx-auto max-w-md space-y-3.5 px-4 pt-1">
        {/* Scene Preset Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {SCENE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                speech.playPop();
                applyPresetMap(preset.map);
                speech.speak(`已切换到${preset.name}场景！`);
              }}
              className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink px-3.5 py-1.5 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white shadow-sm"
            >
              <span>{preset.emoji}</span>
              <span>{preset.name}</span>
            </button>
          ))}
        </div>

        {/* Voice Guide Card */}
        <section className="flex items-center gap-3 rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-3.5 shadow-storybook-sm">
          <SpeakerButton
            text="点一点东、南、西、北四个方向卡片，贴上我们家四周有什么吧！"
            size="md"
            label="听引导"
          />
          <div>
            <p className="text-sm font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
              点一点四个方向，贴上我家四周有什么吧！
            </p>
            <p className="mt-0.5 text-xs font-semibold text-primary dark:text-secondary-container">
              ● 布置好后，播报员题目会自动同步哦
            </p>
          </div>
        </section>

        {/* 3x3 Home Cross Map */}
        <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
          <div className="grid grid-cols-3 items-center gap-2.5">
            <div />
            {renderDirectionSlot('north')}
            <div />

            {renderDirectionSlot('west')}
            <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl border-2 border-sunflower-buttercup/60 bg-sunflower-buttercup/15 p-2 shadow-storybook-sm">
              <span className="text-3xl leading-none">🏠</span>
              <span className="mt-1.5 text-base font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                我家
              </span>
            </div>
            {renderDirectionSlot('east')}

            <div />
            {renderDirectionSlot('south')}
            <div />
          </div>
        </section>

        {/* Landmark Sticker Picker */}
        <LandmarkPickerSheet
          selectedDirection={selectedDir}
          currentLandmark={homeMap[selectedDir]}
          onSelectLandmark={handleAssignLandmark}
        />

        {/* Primary Speak-All CTA & Live Sentence Preview */}
        <section className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              speech.playPop();
              speech.speak(fullSummarySpeech, { force: true, rate: 0.86 });
            }}
            className="tactile-btn flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-deep-meadow-press bg-mint-meadow-green py-3.5 text-base font-extrabold text-storybook-paper-white shadow-storybook"
          >
            <Volume2 className="h-5 w-5 stroke-[2.6]" />
            <span>听听我家四周有什么 📣</span>
          </button>

          <div className="rounded-2xl border border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink px-4 py-3 text-center text-sm font-bold leading-relaxed text-deep-pine-ink dark:text-storybook-paper-white shadow-storybook-sm">
            我家北面有<span className="font-extrabold text-polaris-sky-blue">{homeMap.north.name}</span>，
            东面有<span className="font-extrabold text-sunrise-peach-coral">{homeMap.east.name}</span>，
            南面有<span className="font-extrabold text-sunflower-buttercup-press dark:text-sunflower-buttercup">{homeMap.south.name}</span>，
            西面有<span className="font-extrabold text-twilight-lavender">{homeMap.west.name}</span>。
          </div>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
}
