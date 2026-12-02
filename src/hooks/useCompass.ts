import { useCallback, useEffect, useRef, useState } from 'react';
import { getDirectionFromHeading } from '../data/directions';
import type { DirectionKey } from '../types/direction';

export type CompassMode = 'live' | 'manual';

export interface UseCompassReturn {
  readonly mode: CompassMode;
  readonly heading: number;
  readonly displayAngle: number;
  readonly facingDirection: DirectionKey;
  readonly sensorActive: boolean;
  readonly setMode: (nextMode: CompassMode) => void;
  readonly setManualHeading: (deg: number) => void;
  readonly rotateManualBy: (deltaDeg: number) => void;
}

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDelta(from: number, to: number): number {
  let diff = ((to - from + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

interface ExtendedOrientationEvent extends DeviceOrientationEvent {
  readonly webkitCompassHeading?: number;
}

export function useCompass(): UseCompassReturn {
  const [mode, setModeState] = useState<CompassMode>('live');
  const [heading, setHeading] = useState<number>(0);
  const [displayAngle, setDisplayAngle] = useState<number>(0);
  const [sensorActive, setSensorActive] = useState<boolean>(false);

  const smoothHeadingRef = useRef<number>(0);
  const unwrappedAngleRef = useRef<number>(0);

  const applyHeading = useCallback((rawDeg: number, smooth: boolean) => {
    const target = normalizeDeg(rawDeg);
    const delta = shortestDelta(smoothHeadingRef.current, target);
    const step = smooth ? delta * 0.22 : delta;
    const nextSmooth = normalizeDeg(smoothHeadingRef.current + step);
    smoothHeadingRef.current = nextSmooth;
    unwrappedAngleRef.current += step;

    setHeading(Math.round(nextSmooth));
    setDisplayAngle(unwrappedAngleRef.current);
  }, []);

  useEffect(() => {
    if (mode !== 'live' || typeof window === 'undefined') return;

    let receivedAbsolute = false;

    const handleOrientation = (event: Event) => {
      const e = event as ExtendedOrientationEvent;
      let computed: number | null = null;

      if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
        computed = e.webkitCompassHeading;
      } else if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        if (event.type === 'deviceorientationabsolute' || e.absolute) {
          receivedAbsolute = true;
          computed = 360 - e.alpha;
        } else if (!receivedAbsolute) {
          computed = 360 - e.alpha;
        }
      }

      if (computed !== null) {
        setSensorActive(true);
        applyHeading(computed, true);
      }
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [applyHeading, mode]);

  const setMode = useCallback((nextMode: CompassMode) => {
    setModeState(nextMode);
  }, []);

  const setManualHeading = useCallback(
    (deg: number) => {
      applyHeading(deg, false);
    },
    [applyHeading]
  );

  const rotateManualBy = useCallback(
    (deltaDeg: number) => {
      applyHeading(smoothHeadingRef.current + deltaDeg, false);
    },
    [applyHeading]
  );

  return {
    mode,
    heading,
    displayAngle,
    facingDirection: getDirectionFromHeading(heading),
    sensorActive,
    setMode,
    setManualHeading,
    rotateManualBy,
  };
}
