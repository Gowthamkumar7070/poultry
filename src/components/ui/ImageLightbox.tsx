import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { imageUrl } from '@/utils/imageUrl';
import { GalleryImage } from '@/types';

export function ImageLightbox({ image, onClose, onStep }: {
  image: GalleryImage | null;
  onClose: () => void;
  onStep?: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = Boolean(image);

  useEffect(() => {
    const element = dialog.current!;
    if (!isOpen) return;
    const trigger = document.activeElement;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Gallery photo preview"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialog.current) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          onStep?.(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      {image && <>
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close preview"><X /></button>
        <figure>
          <img key={image.id} src={imageUrl(image.src)} alt={image.title} />
          <figcaption aria-live="polite">{image.title}</figcaption>
        </figure>
        {onStep && <div className="lightbox-controls">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo"><ChevronLeft /></button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo"><ChevronRight /></button>
        </div>}
      </>}
    </dialog>
  );
}
