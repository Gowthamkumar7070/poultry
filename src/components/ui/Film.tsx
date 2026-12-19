import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useShop } from '@/shop/useShop';
import type { cuts } from '@/data/cuts';
import { graphicsProfile } from '@/animations/quality';
import { imageUrl } from '@/utils/imageUrl';

export function Film({
  name,
  active = true,
}: {
  name: 'hens' | (typeof cuts)[number]['id'];
  active?: boolean;
}) {
  const { t } = useShop();
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(video, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [manual, setManual] = useState<boolean | null>(null);
  const [ended, setEnded] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const farm = name === 'hens';
  const { compact, metered } = graphicsProfile();
  const mobile = compact || window.matchMedia('(max-width: 700px)').matches;
  const file = (mobile ? 'mobile/' : '') + (farm ? 'hens-hd' : name);
  const kind = farm ? 'hens' : 'prep';
  const poster = farm ? undefined : imageUrl('/images/cut-' + name + '.webp');

  const run = manual ?? (!reduced && !metered);
  useEffect(() => {
    const el = video.current!;
    if (!active || !visible || !run || failed) return;
    let cancelled = false;
    const src = import.meta.env.BASE_URL + 'films/' + file + '.mp4';
    if (!el.src) el.src = src;
    void el.play().catch(() => {
      if (!cancelled) setManual(false);
    });
    return () => {
      cancelled = true;
      el.pause();
    };
  }, [active, visible, run, failed, file]);
  const label = ended
    ? farm
      ? t('Replay hens', 'కోళ్ల వీడియో మళ్లీ చూడండి')
      : t('Replay cutting animation', 'కటింగ్ మళ్లీ చూడండి')
    : run
      ? t('Pause video', 'వీడియో ఆపండి')
      : t('Play video', 'వీడియో చూడండి');
  return (
    <>
      {poster && <img className="cut-poster" src={poster} alt={t(name[0].toUpperCase() + name.slice(1))} />}
      <video
        ref={video}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className={'film ' + kind + (ready && active && !failed ? ' showing' : '')}
        poster={poster}
        onPlaying={() => setReady(true)}
        onTimeUpdate={
          farm
            ? (e) => {
                const el = e.currentTarget;
                if (!el.paused && el.duration - el.currentTime < 0.65) setReady(false);
              }
            : undefined
        }
        onError={() => setFailed(true)}
        onEnded={() => {
          setEnded(true);
          setManual(false);
          if (farm) setReady(false);
        }}
      />
      {active && !failed && (
        <button
          type="button"
          className={'film-control ' + kind}
          aria-label={label}
          title={label}
          onClick={() => {
            if (ended) video.current!.currentTime = 0;
            setEnded(false);
            setManual(!run);
          }}
        >
          {ended ? <RotateCcw size={17} /> : run ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </>
  );
}
