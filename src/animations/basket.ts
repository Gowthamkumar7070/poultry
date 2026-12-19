import { graphicsProfile } from './quality';
import { imageUrl } from '@/utils/imageUrl';

// Travel in viewport coordinates so scrolling and the sticky header don't shift the target.
export async function flyProduct(origin: HTMLElement | undefined, image: string) {
  const target = document.querySelector('.basket-toggle');
  if (
    !origin ||
    !target ||
    graphicsProfile().compact ||
    !origin.animate ||
    matchMedia('(prefers-reduced-motion:reduce)').matches
  )
    return;
  const from = origin.getBoundingClientRect(),
    to = target.getBoundingClientRect();
  const photo = new Image();
  photo.alt = '';
  photo.src = imageUrl(image);
  photo.className = 'flying-product';
  document.body.append(photo);
  const start = [from.left + from.width / 2 - 28, from.top + from.height / 2 - 28];
  const end = [to.left + to.width / 2 - 28, to.top + to.height / 2 - 28];
  try {
    const height = Math.min(120, Math.abs(start[1] - end[1]) * 0.24);
    const frames = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30,
        arc = 4 * t * (1 - t);
      const x = start[0] + (end[0] - start[0]) * t + arc * (start[0] > innerWidth * 0.5 ? -38 : 38);
      const y = start[1] + (end[1] - start[1]) * t - height * arc;
      return {
        transform: `translate3d(${x}px,${y}px,0) rotate(${-12 * arc}deg) scale(${0.6 - 0.38 * t + 0.63 * arc})`,
        opacity: 0.65 + 0.35 * arc,
      };
    });
    await photo.animate(frames, { duration: 510, easing: 'cubic-bezier(.25,.55,.45,1)' }).finished;
    target.animate([{ scale: '1' }, { scale: '1.2' }, { scale: '1' }], { duration: 280 });
  } finally {
    photo.remove();
  }
}
