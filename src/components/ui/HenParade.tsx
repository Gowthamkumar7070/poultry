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
    const duration = small ? 1220 : 2850;

    group.style.visibility = 'hidden';
    Promise.all(birds.map((img) => img.decode()))
      .then(() => {
        if (stopped) return;
        group.style.visibility = '';
        birds.forEach((img, i) => {
          const adult = i === 2;
          const walk = adult ? henStep : chickStep;
          const feed = adult ? henFeed : chickFeed;
          const steps = run ? (adult ? 1 : 2) : adult ? (small ? 2 : 6) : small ? 4 : 11;
          const delay = [290, 130, 0][i];
          const travel = run ? 720 + i * 60 : duration + [150, 80, 0][i];
          const stride = (group.clientWidth * distance) / 100;
          const bird = img.parentElement!;
          // Offset each bird's arrival and match the slowing gait to its final step.
          const timing = { duration: travel, delay, easing: 'cubic-bezier(.3,.34,.73,1)' };
          animations.push(
            bird.animate(
              [
                ...(run
                  ? [{ transform: 'translateX(0)' }, { transform: 'translateX(-15%)', offset: 0.2 }]
                  : [{ transform: 'translateX(-' + stride + 'px)', opacity: 0 }]),
                ...(run ? [] : [{ opacity: 1, offset: 0.12 }]),
                { transform: 'translateX(0)', opacity: 1 },
              ],
              { ...timing, fill: 'backwards' },
            ),
          );
          const cycle = Array.from(
            { length: steps * walk.length },
            (_, frame) => walk[(frame + i) % walk.length],
          );
          const frames = (poses: number[]) =>
            poses.map((index) => ({ transform: pose(index), easing: 'steps(1, end)' }));
          animations.push(img.animate(frames([...cycle, feed[0]]), timing));
          animations.push(
            img.animate(frames(feed), {
              delay: travel + delay + [220, 120, 60][i],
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
      aria-label={t('Feed the hen and two chicks', 'కోడికి, పిల్లలకు మేత వేయండి')}
      onClick={() => setRun(run + 1)}
    >
      <span className="flock" ref={flock} aria-hidden="true">
        <Family />
        {run > 0 && (
          <span className="feed-grains" key={run}>
            {[20, 44, 94].flatMap((x, i) =>
              Array.from({ length: 5 }, (_, j) => (
                <i
                  key={i + '-' + j}
                  style={{
                    left: x + j * 1.35 - 3 + '%',
                    bottom: 4 + ((j * 3) % 5) + '%',
                    animationDelay: j * 48 + 'ms',
                  }}
                />
              )),
            )}
          </span>
        )}
      </span>
    </button>
  );
}

export function Family() {
  return (
    <>
      <Bird chick rest={21} />
      <Bird chick rest={20} />
      <Bird rest={13} />
    </>
  );
}

export function HatchingEgg() {
  const { t } = useShop();
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const shell = imageUrl('/images/shell.webp');
  return (
    <button
      type="button"
      className="hatch"
      disabled={Boolean(reduced)}
      aria-label={t('Replay egg hatching', 'గుడ్డు పొదగడం మళ్లీ చూడండి')}
      onClick={() => setRun(run + 1)}
    >
      <span key={run} className="hatch-scene" aria-hidden="true">
        <img className="hatchling" alt="" src={imageUrl('/images/hatchling.webp')} />
        <img className="shell-bottom" alt="" src={shell} />
        <img className="shell-top" alt="" src={shell} />
        <svg className="hairline" viewBox="0 0 100 100">
          <path
            pathLength={1}
            d="M20 59L31 65 38 52 45 57 51 54 59 64 66 54 73 59 80 55M45 57L47 46 42 42 46 36"
            fill="none"
            stroke="#795039"
            strokeWidth="1.2"
          />
        </svg>
        {[-1, 1, -1, 1].map((_, i) => (
          <i key={i} className={'chip chip-' + i} />
        ))}
      </span>
    </button>
  );
}
