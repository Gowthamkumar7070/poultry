import { useRef, type Touch, type TouchEvent } from 'react';

export function useSwipe(onStep: (direction: number) => void) {
  const start = useRef<Touch | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.clientX;
      const dy = event.changedTouches[0].clientY - start.current.clientY;
      start.current = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1);
    },
    onTouchCancel() {
      start.current = null;
    },
  };
}
