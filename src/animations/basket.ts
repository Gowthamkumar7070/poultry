import { imageUrl } from '@/utils/imageUrl';

// Travel in viewport coordinates so scrolling and the sticky header don't shift the target.
export async function flyProduct(origin: HTMLElement | undefined, image: string) {
  const target = document.querySelector('.basket-toggle');
  if (!origin || !target || !origin.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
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
    await photo.animate(
      [
        { transform: 'translate(' + start[0] + 'px,' + start[1] + 'px) scale(.55)', opacity: 0.5 },
        {
          transform:
            'translate(' +
            (start[0] * 0.63 + end[0] * 0.37) +
            'px,' +
            Math.max(20, start[1] * 0.54 - 45) +
            'px) scale(1.1)',
          opacity: 1,
          offset: 0.45,
        },
        { transform: 'translate(' + end[0] + 'px,' + end[1] + 'px) scale(.25)', opacity: 0.45 },
      ],
      { duration: 510, easing: 'cubic-bezier(.28,.65,.42,1)' },
    ).finished;
    target.animate([{ scale: '1' }, { scale: '1.2' }, { scale: '1' }], { duration: 280 });
  } finally {
    photo.remove();
  }
}
