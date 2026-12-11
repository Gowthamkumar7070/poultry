import { imageUrl } from '@/utils/imageUrl';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { GalleryImage } from '@/types';

export function ImageLightbox({ image, onClose }: { image: GalleryImage | null; onClose: () => void }) {
  return createPortal(
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/85 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            className="absolute right-5 top-5 rounded-full bg-white/15 p-3 text-white backdrop-blur-lg transition hover:bg-white/25"
            onClick={onClose}
            aria-label="Close preview"
          >
            <FiX size={24} />
          </button>
          <motion.figure
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="max-h-[90vh] max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={imageUrl(image.src)} alt={image.title} className="max-h-[78vh] w-full object-contain" loading="eager" />
            <figcaption className="flex items-center justify-between px-6 py-4">
              <span className="font-bold text-ink">{image.title}</span>
              <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-bold text-royal">{image.category}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>, document.body
  );
}
