import { useEffect } from 'react';
import { graphicsProfile } from './quality';

export function usePointerEffects() {
  useEffect(() => {
    const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    if (graphicsProfile().compact) return;
    let current: HTMLElement | null = null,
      frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      if (current) {
        for (const key of ['--lean', '--pitch', '--pull-x', '--pull-y', '--shine'])
          current.style.removeProperty(key);
        current = null;
      }
    }
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element))
        return reset();
      const target = event.target.closest<HTMLElement>('.cta,.product-card');
      if (target !== current) reset();
      if (!target || event.target.closest('dialog')) return;
      current = target;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5,
          y = (event.clientY - rect.top) / rect.height - 0.5;
        target.style.setProperty('--pull-x', x * 8 + 'px');
        target.style.setProperty('--pull-y', y * 6 + 'px');
        target.style.setProperty('--lean', x * 9 + 'deg');
        target.style.setProperty('--pitch', -y * 8 + 'deg');
        target.style.setProperty('--shine', (x + 0.5) * 100 + '%');
      });
    }
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    return () => {
      reset();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
    };
  }, []);
}
