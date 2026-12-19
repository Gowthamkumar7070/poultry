import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { graphicsProfile } from '@/animations/quality';
import { imageUrl } from '@/utils/imageUrl';

// Soft translucent vapour rises in three currents. Small glints track the hot oil.
export function RecipePhoto({ cut, title }: { cut: string; title: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const visible = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced || graphicsProfile().compact) return;
    const el = ref.current!,
      ctx = el.getContext('2d');
    if (!ctx) return;
    const puff = document.createElement('canvas');
    puff.width = puff.height = 64;
    const brush = puff.getContext('2d')!;
    const fog = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
    fog.addColorStop(0, 'rgba(255,249,235,.23)');
    fog.addColorStop(1, 'rgba(255,249,235,0)');
    brush.fillStyle = fog;
    brush.fillRect(0, 0, 64, 64);
    let frame = 0,
      last = 0;
    const start = performance.now();
    function draw(now: number) {
      const time = (now - start) / 1000;
      if (time >= 6) {
        ctx!.clearRect(0, 0, 360, 300);
        return;
      }
      frame = requestAnimationFrame(draw);
      if (now - last < 33) return;
      last = now;
      const c = ctx!;
      c.clearRect(0, 0, 360, 300);
      for (let i = 0; i < 60; i++) {
        const t = (time * 0.38 + i / 60) % 1,
          seed = i % 3;
        const x =
          86 + seed * 88 + Math.sin(t * 7 + seed + time * 1.2) * (10 + 27 * t) + 11 * Math.sin(i * 33);
        const y = 180 - 215 * t + 12 * Math.cos(i * 22);
        c.globalAlpha = Math.sin(Math.PI * t) * Math.min(1, time, 6 - time) * 0.58;
        c.drawImage(puff, x - 15 - t * 33, y - 35, 30 + t * 66, 76 + t * 38);
      }
      if (cut !== 'chunks')
        for (let i = 0; i < 27; i++) {
          const age = (time * 2.3 + i * 0.39) % 1;
          c.globalAlpha = Math.pow(Math.sin(Math.PI * age), 6) * 0.7 * Math.min(1, 6 - time);
          c.strokeStyle = '#fff5c6';
          c.beginPath();
          c.arc(55 + ((i * 71) % 248), 112 + ((i * 51) % 96), 1 + age * 2, 3, 5.4);
          c.stroke();
        }
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, 360, 300);
    };
  }, [visible, cut, reduced]);
  return (
    <div className="cooking" data-hot={visible}>
      <img src={imageUrl('/images/recipe-' + cut + '.webp')} loading="lazy" alt={title} />
      <canvas ref={ref} width="360" height="300" aria-hidden="true" />
    </div>
  );
}
