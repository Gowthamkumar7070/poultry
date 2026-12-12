import { imageUrl } from '@/utils/imageUrl';

export function FarmStory() {
  return (
    <figure className="editorial-photo farm-photo">
      <img src={imageUrl('/images/farm-chicks-2.webp')} alt="A flock of white chickens in the poultry care area" loading="lazy" decoding="async" />
      <figcaption>Inside the poultry farm</figcaption>
    </figure>
  );
}
