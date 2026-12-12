import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '@/utils/imageUrl';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import { galleryImages } from '@/data/gallery';

const categories = ['All', 'Farm', 'Products', 'Store', 'Eggs'];

export function GallerySection({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState('All');
  const [preview, setPreview] = useState<number | null>(null);
  const filtered = active === 'All' ? galleryImages : galleryImages.filter((image) => image.category === active);
  const images = compact ? filtered.slice(0, 4) : filtered;

  function step(direction: number) {
    setPreview((index) => index === null ? null : (index + direction + images.length) % images.length);
  }

  return (
    <section id="gallery" className="section gallery-section" data-section="/gallery">
      <div className="shell">
        <div className="section-toolbar">
          <SectionHeader eyebrow="Gallery" title={<>At the <em>Farm</em> and the Shop</>} align="left" />
          {compact && <Link className="cta outline" to="/gallery">View Gallery <ArrowRight size={17} /></Link>}
        </div>
        <div className="gallery-filters" aria-label="Filter photos">
          {categories.map((category) => (
            <button type="button" key={category} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>
          ))}
        </div>
        <Reveal className={`gallery-grid ${compact ? 'gallery-compact' : ''}`}>
          {images.map((image, index) => (
            <button type="button" key={image.id} onClick={() => setPreview(index)} className="gallery-item" aria-label={`View ${image.title}`}>
              <img src={imageUrl(image.src)} alt={image.title} loading="lazy" decoding="async" />
              <span className="gallery-caption">{image.title}<Maximize2 size={16} /></span>
            </button>
          ))}
        </Reveal>
      </div>
      <ImageLightbox image={preview === null ? null : images[preview]} onClose={() => setPreview(null)} onStep={images.length > 1 ? step : undefined} />
    </section>
  );
}
