import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useShop } from '@/shop/useShop';
import { imageUrl } from '@/utils/imageUrl';

// Four poses per row. Each pose is aligned to the same ground plane.
const sheet = imageUrl('/images/flock-poses.webp');
const chickStep = [8, 9, 10, 11];
const chickFeed = [20, 21, 21, 20, 22, 23, 23, 22, 20, 20, 22, 23, 22, 20, 21, 20];
const henStep = [0, 1, 2, 7, 3, 4];
const henFeed = [13, 12, 12, 14, 17, 15, 18, 19, 19, 18, 15, 18, 19, 18, 15, 17, 14, 13];

function pose(index: number) {
  return `translate3d(${-25 * (index % 4)}%, ${(-100 * Math.floor(index / 4)) / 6}%, 0)`;
}

function Bird({ rest, chick = false }: { rest: number; chick?: boolean }) {
  return (
    <span className={chick ? 'bird-sprite chick' : 'bird-sprite hen'}>
      <img src={sheet} draggable={false} alt="" width="880" height="1320" style={{ transform: pose(rest) }} />
    </span>
  );
}

export function HenParade() {
  const { t } = useShop();
  const [run, setRun] = useState(0);
  const flock = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const group = flock.current;
    if (!group || reduced) return;
    const birds = Array.from(group.querySelectorAll('img'));
    const animations: Animation[] = [];
    let stopped = false;
    const small = window.matchMedia('(max-width: 700px)').matches;
    const distance = small ? 38 : 138;
    const duration = small ? 980 : 2790;

    group.style.visibility = 'hidden';
    Promise.all(birds.map((img) => img.decode()))
      .then(() => {
        if (stopped) return;
        group.style.visibility = '';
        animations.push(
          group.animate(
            [
              { transform: `translateX(-${distance}%)`, opacity: 0 },
              { opacity: 1, offset: 0.1 },
              { transform: 'translateX(0)', opacity: 1 },
            ],
            { duration, fill: 'both' },
          ),
        );

        birds.forEach((img, i) => {
          const adult = i === 2;
          const walk = adult ? henStep : chickStep;
          const feed = adult ? henFeed : chickFeed;
          const steps = adult ? (small ? 2 : 6) : small ? 3 : 10;
          const cycle = Array.from(
            { length: steps * walk.length },
            (_, frame) => walk[(frame + i) % walk.length],
          );
          const frames = (poses: number[]) =>
            poses.map((index) => ({ transform: pose(index), easing: 'steps(1, end)' }));
          animations.push(img.animate(frames([...cycle, feed[0]]), { duration }));
          animations.push(
            img.animate(frames(feed), {
              delay: duration + [360, 115, 20][i],
              duration: [1500, 1800, 1650][i],
            }),
          );
        });
      })
      .catch(() => {
        group.style.visibility = '';
      });
    return () => {
      stopped = true;
      group.style.visibility = '';
      animations.forEach((animation) => animation.cancel());
    };
  }, [run, reduced]);

  return (
    <button
      className="hen-parade"
      type="button"
      disabled={Boolean(reduced)}
      aria-label={t('Replay the hen and two chicks', 'కోడి, రెండు పిల్లలను మళ్లీ చూడండి')}
      onClick={() => setRun(run + 1)}
    >
      <span className="flock" ref={flock} aria-hidden="true">
        <Bird chick rest={21} />
        <Bird chick rest={20} />
        <Bird rest={13} />
      </span>
    </button>
  );
}

export function HatchingEgg() {
  const { t } = useShop();
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  return (
    <button
      type="button"
      className="hatch"
      disabled={Boolean(reduced)}
      aria-label={t('Replay egg hatching', 'గుడ్డు పొదగడం మళ్లీ చూడండి')}
      onClick={() => setRun(run + 1)}
    >
      <span key={run} className="hatch-scene" aria-hidden="true">
        <Bird chick rest={21} />
        <svg
          className="shell-bottom"
          viewBox="0 0 100 100"
          fill="url(#egg-porcelain)"
          stroke="#f8e2be"
          strokeWidth="1.3"
          strokeLinejoin="round"
        >
          <defs>
            <radialGradient id="egg-porcelain" gradientUnits="userSpaceOnUse" cx="60" cy="30" r="67">
              <stop stopColor="#fffdf9" />
              <stop offset=".55" stopColor="#ffeacf" />
              <stop offset=".88" stopColor="#dbb48d" />
              <stop offset="1" stopColor="#ac7757" />
            </radialGradient>
          </defs>
          <path d="M18 60L33 70L45 54L59 67L73 55L84 62C83 108 15 108 18 60Z" />
          <path d="M24 70Q38 98 76 75C67 96 32 99 24 70" stroke="none" fill="#a97452" opacity=".18" />
        </svg>
        <svg
          className="shell-top"
          viewBox="0 0 100 100"
          fill="url(#egg-porcelain)"
          stroke="#ffedcd"
          strokeWidth="1.3"
          strokeLinejoin="round"
        >
          <path d="M18 60C16 24 42 6 50 6C64 6 85 33 84 62L73 55L59 67L45 54L33 70Z" />
          <path stroke="#ffffff" opacity=".75" strokeWidth="5" strokeLinecap="round" d="M40 23Q33 28 30 38" />
        </svg>
        <svg
          className="crack-rays"
          viewBox="0 0 100 100"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M20 36L5 29M28 23L17 9M80 35L95 25M73 22L80 7" />
        </svg>
      </span>
    </button>
  );
}
