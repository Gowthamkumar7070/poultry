import { imageUrl } from '@/utils/imageUrl';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMaximize2 } from 'react-icons/fi';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import { galleryImages } from '@/data/gallery';
import { GalleryImage } from '@/types';

const categories = ['All', 'Farm', 'Products', 'Store', 'Eggs'];

export function GallerySection({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState('All');
  const [preview, setPreview] = useState<GalleryImage | null>(null);
  const images = useMemo(() => {
    const filtered = active === 'All' ? galleryImages : galleryImages.filter((image) => image.category === active);
    return compact ? filtered.slice(0, 8) : filtered;
  }, [active, compact]);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader eyebrow="Gallery" title="A visual story of freshness" description="Masonry gallery with lazy loading, zoom hover, fullscreen preview and farm/product imagery from your uploaded files." />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full px-5 py-2 text-sm font-black transition ${active === category ? 'bg-royal text-white shadow-premium' : 'bg-soft text-slate-600 hover:bg-royal/10 hover:text-royal'}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {images.map((image, index) => (
            <motion.button
              key={image.id}
              onClick={() => setPreview(image)}
              className="group relative mb-5 block w-full overflow-hidden rounded-[2rem] bg-soft text-left shadow-premium"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
            >
              <img src={imageUrl(image.src)} alt={image.title} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-110 ${index % 3 === 0 ? 'h-96' : index % 3 === 1 ? 'h-72' : 'h-80'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 right-4 flex translate-y-4 items-center justify-between opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div>
                  <p className="font-black text-white">{image.title}</p>
                  <p className="text-xs font-bold text-premiumGold">{image.category}</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink"><FiMaximize2 /></span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <ImageLightbox image={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
