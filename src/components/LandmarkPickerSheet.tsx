import React, { useState } from 'react';
import { Check, MapPin } from 'lucide-react';
import { DIRECTION_META } from '../data/directions';
import { BUILTIN_LANDMARKS, CUSTOM_ICON_CHOICES } from '../data/landmarks';
import type { DirectionKey, LandmarkItem } from '../types/direction';

export interface LandmarkPickerSheetProps {
  readonly selectedDirection: DirectionKey;
  readonly currentLandmark: LandmarkItem;
  readonly onSelectLandmark: (landmark: LandmarkItem) => void;
}

export function LandmarkPickerSheet({
  selectedDirection,
  currentLandmark,
  onSelectLandmark,
}: LandmarkPickerSheetProps): React.ReactElement {
  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState(CUSTOM_ICON_CHOICES[0]);

  const dirMeta = DIRECTION_META[selectedDirection];

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customName.trim();
    if (!cleaned) return;
    onSelectLandmark({
      id: `custom-${Date.now()}`,
      name: cleaned.slice(0, 8),
      emoji: customEmoji,
      category: 'custom',
    });
    setCustomName('');
  };

  return (
    <section className="rounded-3xl border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink p-4 shadow-storybook">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`h-3 w-3 rounded-full ${dirMeta.bgClass}`} />
          <h2 className="text-base font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            选一个地标贴到【{dirMeta.fullLabel}】
          </h2>
        </div>
        <span className="text-xs font-semibold text-soft-sage-slate dark:text-soft-mint-mist/80">
          点卡片立即换
        </span>
      </div>

      {/* 4-column Landmark Sticker Grid */}
      <div className="grid grid-cols-4 gap-2">
        {BUILTIN_LANDMARKS.map((item) => {
          const isSelected = currentLandmark.name === item.name;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectLandmark(item)}
              className={`tactile-btn relative flex min-h-[68px] flex-col items-center justify-center rounded-2xl border-2 p-1.5 transition-all ${
                isSelected
                  ? 'border-mint-meadow-green bg-soft-mint-mist dark:bg-primary/30 shadow-storybook-sm'
                  : 'border-pastel-border-mint/70 dark:border-soft-sage-slate/30 bg-surface-container-low dark:bg-deep-pine-ink/70'
              }`}
            >
              {isSelected && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-mint-meadow-green text-storybook-paper-white">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              )}
              <span className="text-2xl leading-none">{item.emoji}</span>
              <span className="mt-1 truncate max-w-full text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Parent Custom Input */}
      <form onSubmit={handleAddCustom} className="mt-3.5 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <span className="shrink-0 text-xs font-bold text-soft-sage-slate dark:text-soft-mint-mist">
            选图标：
          </span>
          {CUSTOM_ICON_CHOICES.map((icon) => (
            <button
              key={icon}
              type="button"
              onClick={() => setCustomEmoji(icon)}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base transition-all ${
                customEmoji === icon
                  ? 'bg-mint-meadow-green/20 ring-2 ring-mint-meadow-green'
                  : 'bg-surface-container-low dark:bg-deep-pine-ink/60'
              }`}
            >
              {icon}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-cloud-mint-meadow dark:bg-deep-pine-ink/70 py-1.5 pl-3.5 pr-1.5">
          <MapPin className="h-4 w-4 shrink-0 text-soft-sage-slate dark:text-soft-mint-mist" />
          <input
            type="text"
            value={customName}
            maxLength={8}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="输入我家附近的地方(如小区大门)..."
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-deep-pine-ink dark:text-storybook-paper-white placeholder:text-soft-sage-slate/70 focus:outline-none"
          />
          <button
            type="submit"
            className="tactile-btn shrink-0 rounded-full border-b-2 border-deep-meadow-press bg-mint-meadow-green px-4 py-2 text-xs font-extrabold text-storybook-paper-white"
          >
            贴上去
          </button>
        </div>
      </form>
    </section>
  );
}
