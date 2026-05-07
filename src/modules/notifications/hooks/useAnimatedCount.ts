import { useEffect, useRef, useState } from 'react';

/**
 * Anima un numero desde el valor anterior hasta el nuevo en `durationMs`.
 * Usa requestAnimationFrame con easing easeOutCubic para una sensacion fluida.
 */
export function useAnimatedCount(target: number, durationMs = 800): number {
  const [value, setValue] = useState(target);
  const prevTargetRef = useRef(target);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (target === prevTargetRef.current) return;

    const startValue = value;
    const delta = target - startValue;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / durationMs, 1);
      // easeOutCubic: arranca rapido y desacelera al final
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(startValue + delta * eased));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        prevTargetRef.current = target;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, durationMs]);

  return value;
}
