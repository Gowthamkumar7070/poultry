import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Moon, Pause, Play, Sun } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useShop } from '@/shop/useShop';
import { useSwipe } from '@/hooks/useSwipe';
import { imageUrl } from '@/utils/imageUrl';
import { Viewer } from './Viewer';

const scenes = [
  ['flock-bright', 'Flock checks', 'We check the birds and select those ready for the shop.'],
  ['shop-bright', 'Order details', 'We confirm the day’s prices, your cuts and quantities.'],
  ['fillets', 'Preparation', 'We trim and pack the chicken for your order.'],
  ['hero-store', 'Collection', 'Pick up at the shop or ask us about delivery.'],
];
function night() {
  const hour = new Date(Date.now() + 19800000).getUTCHours();
  return hour >= 18 || hour < 6;
}
export function FarmTour() {
  const { t } = useShop();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [override, setOverride] = useState<boolean | null>(null);
  const [late, setLate] = useState(night);
  const dusk = override ?? late;
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.25 });
  const reduce = useReducedMotion();
  function move(by: number) {
    setPlaying(false);
    setCurrent((i) => (i + by + scenes.length) % scenes.length);
  }
  const swipe = useSwipe(move);
  useEffect(() => {
    const timer = setInterval(() => setLate(night()), 60000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!visible || !playing) return;
    const timer = setTimeout(() => {
      if (current === scenes.length - 1) setPlaying(false);
      else setCurrent(current + 1);
    }, 6200);
    return () => clearTimeout(timer);
  }, [visible, current, playing]);
  return (
    <div className="journey" id="journey" ref={root} data-dusk={dusk}>
      <div className="tour-media" {...swipe}>
        {scenes.map(([file], i) => (
          <img
            src={imageUrl('/images/' + file + '.webp')}
            alt=""
            key={file}
            loading="lazy"
            className={current === i ? 'present' : ''}
            data-motion={visible && (playing || (!reduce && current === 0))}
          />
        ))}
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
  );
}
