import { useShop } from '@/shop/useShop';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { imageUrl } from '@/utils/imageUrl';
import { ImageLightbox } from './ImageLightbox';
import type { GalleryImage } from '@/types';

const photos = {
  farm: {
    file: 'flock-bright',
    original: 'farm-chicks-wide.jpeg',
    category: 'Farm',
    title: 'Inside the poultry farm',
    alt: 'White chickens gathered around the water trays inside the poultry farm',
    width: 1448,
    height: 1086,
  },
  about: {
    file: 'shop-bright',
    original: 'hero-store.jpeg',
    category: 'Store',
    title: 'Vijetha Poultry Center',
    alt: 'Vijetha Poultry Center storefront with its blue and red Telugu sign',
    width: 1086,
    height: 1448,
  },
} as const;

export function FeaturePhoto({ scene }: { scene: keyof typeof photos }) {
  const { t } = useShop();
  const { file, original, category, title, alt, width, height } = photos[scene];
  const [preview, setPreview] = useState<number | null>(null);
  const views: GalleryImage[] = [
    {
      id: file,
      src: `/images/${file}.webp`,
      category,
      title: `${t(title)} · ${t('AI-enhanced view', 'AI మెరుగుపరిచిన చిత్రం')}`,
    },
    {
      id: original,
      src: `/images/${original}`,
      category,
      title: `${t(title)} · ${t('Original photo', 'అసలు చిత్రం')}`,
    },
  ];

  return (
    <>
      <button
        type="button"
        className={`editorial-photo ${scene}-photo`}
        aria-label={t(`Enlarge ${title}`, `${t(title)} పెద్దగా చూడండి`)}
        onClick={() => setPreview(0)}
      >
        <img
          src={imageUrl(views[0].src)}
          srcSet={`${imageUrl(`/images/${file}-small.webp`)} 760w, ${imageUrl(views[0].src)} ${width}w`}
          sizes="(max-width: 700px) 95vw, (max-width: 1450px) 44vw, 600px"
          width={width}
          height={height}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        <span className="photo-label">
          {t(title)}
          <Maximize2 size={16} />
        </span>
      </button>
      <ImageLightbox
        image={preview === null ? null : views[preview]}
        onClose={() => setPreview(null)}
        onStep={() => setPreview(preview === 0 ? 1 : 0)}
      />
    </>
  );
}
