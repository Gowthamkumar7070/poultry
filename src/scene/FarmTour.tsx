import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Moon, Pause, Play, Sun } from 'lucide-react';
import { useInView, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useShop } from '@/shop/useShop';
import { useSwipe } from '@/hooks/useSwipe';
import { imageUrl } from '@/utils/imageUrl';
import { graphicsProfile } from '@/animations/quality';
import { Viewer } from './Viewer';

const scenes = [
  ['flock-bright', 'Flock checks', 'We check the birds and select those ready for the shop.'],
  ['egg-stack', 'Order details', 'We confirm the day’s prices, your cuts and quantities.'],
  ['fillets', 'Preparation', 'We trim and pack the chicken for your order.'],
  ['shop-bright', 'Collection', 'Pick up at the shop or ask us about delivery.'],
];
export function FarmTour() {
  const { t, dark } = useShop();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [override, setOverride] = useState<boolean | null>(null);
  const dusk = override ?? dark;
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start 0.18', 'end 0.86'],
  });
  const clip = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.25 });
  const reduce = useReducedMotion();
  useEffect(() => {
    const media = clip.current!;
    const { compact, metered } = graphicsProfile();
    if (current !== 2) {
      if (media.src) media.currentTime = 0;
      media.classList.remove('active');
      return;
    }
    if (!visible || paused || (!playing && (reduce || metered))) return;
    if (!media.src)
      media.src =
        import.meta.env.BASE_URL +
        'films/' +
        (compact || window.innerWidth <= 700 ? 'mobile/' : '') +
        'strips.mp4';
    if (media.ended) media.currentTime = 0;
    void media.play().catch(() => media.classList.remove('active'));
    return () => {
      media.pause();
    };
  }, [current, visible, reduce, playing, paused]);
  function move(by: number) {
    setPaused(false);
    setPlaying(false);
    setCurrent((i) => (i + by + scenes.length) % scenes.length);
  }
  const swipe = useSwipe(move);
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (!reduce && !playing && root.current)
      root.current.style.setProperty('--tour-progress', String(Math.max(0, Math.min(1, progress))));
    if (!reduce && !playing && window.innerHeight >= 680 && progress >= 0 && progress <= 1) {
      setCurrent(Math.min(3, Math.floor(progress * 4)));
    }
  });
  useEffect(() => {
    if (!visible || !playing) return;
    const timer = setTimeout(() => {
      if (current === scenes.length - 1) setPlaying(false);
      else setCurrent(current + 1);
    }, 6200);
    return () => clearTimeout(timer);
  }, [visible, current, playing]);
  return (
    <div ref={track} className="story-track">
      <div className="journey" id="journey" ref={root} data-dusk={dusk}>
        <div className="tour-media" data-paused={paused} {...swipe}>
          {scenes.map(([file], i) => (
            <img
              src={imageUrl('/images/' + file + '.webp')}
              alt=""
              key={file}
              loading="lazy"
              className={current === i ? 'present' : ''}
              data-motion={visible && (playing || !reduce)}
            />
          ))}
          <video
            className="tour-clip"
            ref={clip}
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={(e) => {
              if (current === 2) e.currentTarget.classList.add('active');
            }}
          />
          <div className="scenic-light" />
          <div className="tour-controls">
            <button onClick={() => setOverride(!dusk)}>
              {dusk ? <Sun size={16} /> : <Moon size={16} />}
              {dusk ? t('Daylight', 'పగలు') : t('Evening', 'సాయంత్రం')}
            </button>
            <Viewer model="hen" label={t('Meet the hen in 3D', '3D కోడిని చూడండి')} />
          </div>
          <div className="tour-caption" key={current}>
            <span>0{current + 1} / 04</span>
            <h2>{t(scenes[current][1])}</h2>
            <p>{t(scenes[current][2])}</p>
          </div>
        </div>
        <div className="tour-strip">
          <button
            aria-label={playing ? t('Pause tour', 'ఆపండి') : t('Play farm tour', 'ఫారం చూడండి')}
            onClick={() => {
              if (!playing && current === 3) setCurrent(0);
              setPaused(playing);
              setPlaying(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          {scenes.map(([, name], i) => (
            <button
              className="tour-index"
              key={i}
              aria-current={current === i}
              aria-label={t(name)}
              onClick={() => {
                setCurrent(i);
                setPaused(false);
                setPlaying(false);
              }}
            >
              <span>{t(name)}</span>
              <i key={String(playing)} data-running={visible && playing && current === i} />
            </button>
          ))}
          <button aria-label={t('Previous scene', 'వెనుకకు')} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={t('Next scene', 'తరువాత')} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
