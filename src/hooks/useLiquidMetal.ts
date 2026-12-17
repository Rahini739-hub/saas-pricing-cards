import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';

interface LiquidMetalState {
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  targetRx: number;
  targetRy: number;
  currentRx: number;
  currentRy: number;
  targetAngle: number;
  currentAngle: number;
  active: boolean;
}

interface UseLiquidMetalOptions {
  maxTilt?: number;
}

/**
 * Provides smoothly damped pointer-tracking specular highlights,
 * directional metallic rim angle, and subtle 3D depth tilt for
 * sculpted liquid-metal interactive surfaces. Respects prefers-reduced-motion.
 */
export function useLiquidMetal<T extends HTMLElement>(
  options: UseLiquidMetalOptions = {}
) {
  const { maxTilt = 7.5 } = options;
  const elementRef = useRef<T | null>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef<LiquidMetalState>({
    targetX: 50,
    targetY: 28,
    currentX: 50,
    currentY: 28,
    targetRx: 0,
    targetRy: 0,
    currentRx: 0,
    currentRy: 0,
    targetAngle: 132,
    currentAngle: 132,
    active: false,
  });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const ensureLoop = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    if (rafRef.current === null) {
      const step = () => {
        const el = elementRef.current;
        const s = stateRef.current;
        if (!el) {
          rafRef.current = null;
          return;
        }

        const ease = s.active ? 0.16 : 0.085;
        s.currentX += (s.targetX - s.currentX) * ease;
        s.currentY += (s.targetY - s.currentY) * ease;
        s.currentRx += (s.targetRx - s.currentRx) * ease;
        s.currentRy += (s.targetRy - s.currentRy) * ease;
        s.currentAngle += (s.targetAngle - s.currentAngle) * ease;

        el.style.setProperty('--lm-x', `${s.currentX.toFixed(2)}%`);
        el.style.setProperty('--lm-y', `${s.currentY.toFixed(2)}%`);
        el.style.setProperty('--lm-rx', `${s.currentRx.toFixed(2)}deg`);
        el.style.setProperty('--lm-ry', `${s.currentRy.toFixed(2)}deg`);
        el.style.setProperty('--lm-angle', `${s.currentAngle.toFixed(1)}deg`);

        const settled =
          !s.active &&
          Math.abs(s.targetX - s.currentX) < 0.08 &&
          Math.abs(s.targetY - s.currentY) < 0.08 &&
          Math.abs(s.targetRx - s.currentRx) < 0.04 &&
          Math.abs(s.targetRy - s.currentRy) < 0.04 &&
          Math.abs(s.targetAngle - s.currentAngle) < 0.2;

        if (settled) {
          rafRef.current = null;
        } else {
          rafRef.current = window.requestAnimationFrame(step);
        }
      };
      rafRef.current = window.requestAnimationFrame(step);
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<T>) => {
    const el = elementRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const relY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    const dx = relX - 0.5;
    const dy = relY - 0.5;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

    stateRef.current.active = true;
    stateRef.current.targetX = relX * 100;
    stateRef.current.targetY = relY * 100;
    stateRef.current.targetRx = -dy * maxTilt;
    stateRef.current.targetRy = dx * maxTilt;
    stateRef.current.targetAngle = 105 + angleDeg * 0.45;

    ensureLoop();
  };

  const handlePointerEnter = () => {
    stateRef.current.active = true;
    ensureLoop();
  };

  const handlePointerLeave = () => {
    stateRef.current.active = false;
    stateRef.current.targetX = 50;
    stateRef.current.targetY = 28;
    stateRef.current.targetRx = 0;
    stateRef.current.targetRy = 0;
    stateRef.current.targetAngle = 132;
    ensureLoop();
  };

  return {
    elementRef,
    pointerHandlers: {
      onPointerMove: handlePointerMove,
      onPointerEnter: handlePointerEnter,
      onPointerLeave: handlePointerLeave,
    },
  };
}
