import React from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface SpeakerButtonProps {
  readonly text: string;
  readonly label?: string;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly rate?: number;
  readonly className?: string;
}

export function SpeakerButton({
  text,
  label,
  size = 'md',
  rate,
  className = '',
}: SpeakerButtonProps): React.ReactElement {
  const { speech } = useApp();

  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-14 w-14'
        : 'h-12 w-12';

  const iconClass =
    size === 'sm'
      ? 'h-4 w-4'
      : size === 'lg'
        ? 'h-6 w-6'
        : 'h-5 w-5';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    speech.playPop();
    speech.speak(text, { force: true, rate });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label ?? '朗读内容'}
      className={`tactile-btn relative flex shrink-0 flex-col items-center justify-center rounded-full border-b-4 border-polaris-sky-press bg-polaris-sky-blue text-storybook-paper-white shadow-storybook-sm ${sizeClass} ${className}`}
    >
      {speech.isSpeaking && (
        <span className="pointer-events-none absolute inset-0 rounded-full bg-polaris-sky-blue/40 animate-pulse-ring" />
      )}
      <Volume2 className={`${iconClass} stroke-[2.6]`} />
      {label && size === 'lg' && (
        <span className="mt-0.5 text-[10px] font-extrabold leading-none">{label}</span>
      )}
    </button>
  );
}
