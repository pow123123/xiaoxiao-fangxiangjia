import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

export interface SpeechController {
  readonly isSpeaking: boolean;
  readonly speak: (text: string, options?: { force?: boolean; rate?: number }) => Promise<void>;
  readonly stop: () => Promise<void>;
  readonly playPop: () => void;
  readonly playSuccess: () => void;
  readonly playGentleTryAgain: () => void;
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playToneSequence(notes: readonly { freq: number; duration: number; delay: number }[]): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.delay);
      gain.gain.setValueAtTime(0.001, now + note.delay);
      gain.gain.exponentialRampToValueAtTime(0.14, now + note.delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.delay + note.duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.delay);
      osc.stop(now + note.delay + note.duration + 0.02);
    }
  } catch {
    // Ignore audio context restrictions before user gesture
  }
}

export function useSpeech(audioEnabled: boolean): SpeechController {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speakIdRef = useRef(0);

  const stop = useCallback(async () => {
    speakIdRef.current += 1;
    setIsSpeaking(false);
    try {
      if (Capacitor.isNativePlatform()) {
        await TextToSpeech.stop();
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore stop errors if no speech is active
    }
  }, []);

  const speak = useCallback(
    async (text: string, options?: { force?: boolean; rate?: number }) => {
      if (!audioEnabled && !options?.force) return;
      const trimmed = text.trim();
      if (!trimmed) return;

      const currentId = speakIdRef.current + 1;
      speakIdRef.current = currentId;

      try {
        if (Capacitor.isNativePlatform()) {
          try {
            await TextToSpeech.stop();
          } catch {
            // Safe ignore
          }
          setIsSpeaking(true);
          await TextToSpeech.speak({
            text: trimmed,
            lang: 'zh-CN',
            rate: options?.rate ?? 0.9,
            pitch: 1.08,
            volume: 1.0,
            category: 'ambient',
          });
          if (speakIdRef.current === currentId) {
            setIsSpeaking(false);
          }
          return;
        }

        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(trimmed);
          utterance.lang = 'zh-CN';
          utterance.rate = options?.rate ?? 0.92;
          utterance.pitch = 1.08;
          const voices = window.speechSynthesis.getVoices();
          const zhVoice = voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
          if (zhVoice) {
            utterance.voice = zhVoice;
          }
          utterance.onstart = () => {
            if (speakIdRef.current === currentId) setIsSpeaking(true);
          };
          utterance.onend = () => {
            if (speakIdRef.current === currentId) setIsSpeaking(false);
          };
          utterance.onerror = () => {
            if (speakIdRef.current === currentId) setIsSpeaking(false);
          };
          window.speechSynthesis.speak(utterance);
        }
      } catch {
        if (speakIdRef.current === currentId) {
          setIsSpeaking(false);
        }
      }
    },
    [audioEnabled]
  );

  const playPop = useCallback(() => {
    if (audioEnabled) {
      playToneSequence([{ freq: 520, duration: 0.08, delay: 0 }]);
    }
    if (Capacitor.isNativePlatform()) {
      Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    }
  }, [audioEnabled]);

  const playSuccess = useCallback(() => {
    if (audioEnabled) {
      playToneSequence([
        { freq: 523.25, duration: 0.12, delay: 0 },
        { freq: 659.25, duration: 0.12, delay: 0.1 },
        { freq: 783.99, duration: 0.14, delay: 0.2 },
        { freq: 1046.5, duration: 0.28, delay: 0.3 },
      ]);
    }
    if (Capacitor.isNativePlatform()) {
      Haptics.notification({ type: NotificationType.Success }).catch(() => {});
    }
  }, [audioEnabled]);

  const playGentleTryAgain = useCallback(() => {
    if (audioEnabled) {
      playToneSequence([
        { freq: 392, duration: 0.14, delay: 0 },
        { freq: 330, duration: 0.18, delay: 0.14 },
      ]);
    }
    if (Capacitor.isNativePlatform()) {
      Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
    }
  }, [audioEnabled]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    isSpeaking,
    speak,
    stop,
    playPop,
    playSuccess,
    playGentleTryAgain,
  };
}
