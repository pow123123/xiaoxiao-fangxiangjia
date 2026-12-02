import React, { useRef } from 'react';
import { DIRECTION_META } from '../data/directions';
import type { CompassMode } from '../hooks/useCompass';
import type { DirectionKey, HomeMapConfig } from '../types/direction';

export interface LiveCompassDialProps {
  readonly mode: CompassMode;
  readonly heading: number;
  readonly displayAngle: number;
  readonly facingDirection: DirectionKey;
  readonly homeMap: HomeMapConfig;
  readonly onManualAngleChange: (deg: number) => void;
}

export function LiveCompassDial({
  mode,
  heading,
  displayAngle,
  facingDirection,
  homeMap,
  onManualAngleChange,
}: LiveCompassDialProps): React.ReactElement {
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startPointerAngleRef = useRef(0);
  const startHeadingRef = useRef(0);

  const computePointerAngle = (clientX: number, clientY: number): number => {
    const rect = dialRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 'manual') return;
    draggingRef.current = true;
    startPointerAngleRef.current = computePointerAngle(e.clientX, e.clientY);
    startHeadingRef.current = heading;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || mode !== 'manual') return;
    const currentPointerAngle = computePointerAngle(e.clientX, e.clientY);
    const delta = currentPointerAngle - startPointerAngleRef.current;
    // Turning the dial clockwise decreases heading (just like rotating your body left)
    onManualAngleChange(startHeadingRef.current - delta);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const facingMeta = DIRECTION_META[facingDirection];

  return (
    <div className="flex flex-col items-center">
      {/* Fixed Forward Indicator */}
      <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-deep-pine-ink dark:bg-storybook-paper-white px-4 py-1 text-xs font-extrabold text-storybook-paper-white dark:text-deep-pine-ink shadow-storybook-sm">
        <span>手机正前方</span>
        <span className="text-mint-meadow-green">▲</span>
      </div>

      {/* Circular Storybook Compass Disc */}
      <div
        ref={dialRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex h-72 w-72 items-center justify-center rounded-full border-4 border-pastel-border-mint dark:border-soft-sage-slate/50 bg-storybook-paper-white dark:bg-deep-pine-ink shadow-storybook ${
          mode === 'manual' ? 'cursor-grab active:cursor-grabbing touch-none' : ''
        }`}
      >
        {/* Rotating Disc */}
        <div
          className="relative h-full w-full will-change-transform transition-transform duration-100 ease-out"
          style={{ transform: `rotate(${-displayAngle}deg)` }}
        >
          {/* Dotted Tick Ring */}
          <div className="pointer-events-none absolute inset-3 rounded-full border-2 border-dashed border-pastel-border-mint dark:border-soft-sage-slate/40" />

          {/* North (Top) */}
          <div className="absolute left-1/2 top-3 -translate-x-1/2 flex flex-col items-center">
            <span className="rounded-full bg-polaris-sky-blue px-3.5 py-1 text-sm font-extrabold text-storybook-paper-white shadow-sm">
              北 ⭐
            </span>
            <span className="mt-1 rounded-full bg-cloud-mint-meadow dark:bg-deep-pine-ink/90 px-2 py-0.5 text-[11px] font-bold text-deep-pine-ink dark:text-storybook-paper-white">
              {homeMap.north.emoji} {homeMap.north.name}
            </span>
          </div>

          {/* East (Right) */}
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex flex-col items-center">
            <span className="rounded-full bg-sunrise-peach-coral px-3.5 py-1 text-sm font-extrabold text-storybook-paper-white shadow-sm">
              东 ☀️
            </span>
            <span className="mt-1 rounded-full bg-cloud-mint-meadow dark:bg-deep-pine-ink/90 px-2 py-0.5 text-[11px] font-bold text-deep-pine-ink dark:text-storybook-paper-white">
              {homeMap.east.emoji} {homeMap.east.name}
            </span>
          </div>

          {/* South (Bottom) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="mb-1 rounded-full bg-cloud-mint-meadow dark:bg-deep-pine-ink/90 px-2 py-0.5 text-[11px] font-bold text-deep-pine-ink dark:text-storybook-paper-white">
              {homeMap.south.emoji} {homeMap.south.name}
            </span>
            <span className="rounded-full bg-sunflower-buttercup px-3.5 py-1 text-sm font-extrabold text-deep-pine-ink shadow-sm">
              南 🌻
            </span>
          </div>

          {/* West (Left) */}
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 flex flex-col items-center">
            <span className="rounded-full bg-twilight-lavender px-3.5 py-1 text-sm font-extrabold text-storybook-paper-white shadow-sm">
              西 🌅
            </span>
            <span className="mt-1 rounded-full bg-cloud-mint-meadow dark:bg-deep-pine-ink/90 px-2 py-0.5 text-[11px] font-bold text-deep-pine-ink dark:text-storybook-paper-white">
              {homeMap.west.emoji} {homeMap.west.name}
            </span>
          </div>
        </div>

        {/* Center Medallion (stays upright so kids can easily read degrees!) */}
        <div className="pointer-events-none absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/50 bg-cloud-mint-meadow dark:bg-deep-pine-ink shadow-storybook-sm">
          <svg viewBox="0 0 40 40" className="h-10 w-10">
            <polygon points="20,4 27,20 20,17 13,20" fill="#4DA6FF" />
            <polygon points="20,36 27,20 20,23 13,20" fill="#FFB830" />
            <circle cx="20" cy="20" r="4" fill="#1E3A34" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
          <span className="mt-0.5 rounded-full bg-storybook-paper-white dark:bg-primary/30 px-2.5 py-0.5 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white">
            {heading}° 正{facingMeta.label}
          </span>
        </div>
      </div>

      {/* Manual Quick Snap Buttons */}
      {mode === 'manual' && (
        <div className="mt-3 flex items-center gap-2">
          {[
            { label: '朝北 ⭐', deg: 0 },
            { label: '朝东 ☀️', deg: 90 },
            { label: '朝南 🌻', deg: 180 },
            { label: '朝西 🌅', deg: 270 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onManualAngleChange(preset.deg)}
              className="tactile-btn rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white dark:bg-deep-pine-ink px-3 py-1.5 text-xs font-extrabold text-deep-pine-ink dark:text-storybook-paper-white shadow-storybook-sm"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
