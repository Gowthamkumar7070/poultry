import { useShop } from '@/shop/useShop';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { imageUrl } from '@/utils/imageUrl';
import { useSwipe } from '@/hooks/useSwipe';
import { GalleryImage } from '@/types';

export function ImageLightbox({
  image,
  onClose,
  onStep,
}: {
  image: GalleryImage | null;
  onClose: () => void;
  onStep?: (direction: number) => void;
}) {
  const { t } = useShop();
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const isOpen = Boolean(image);

  function step(direction: number) {
    setZoom(1);
    onStep?.(direction);
  }
  const swipe = useSwipe(step);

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

  function changeZoom(value: number) {
    const level = Math.max(1, Math.min(value, 3));
    setZoom(level);
    if (level > 1) {
      requestAnimationFrame(() => {
        const box = pane.current;
        if (!box) return;
        box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
        box.scrollTop = (box.scrollHeight - box.clientHeight) / 2;
      });
    }
  }

  function close() {
    setZoom(1);
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={t('Gallery photo preview', 'ఫోటో')}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        } else if (['+', '=', '-'].includes(event.key) && !event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          changeZoom(zoom + (event.key === '-' ? -1 : 1));
        }
      }}
    >
      {image && (
        <>
          <button
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label={t('Close preview', 'మూసివేయండి')}
          >
            <X />
          </button>
          <figure {...(zoom === 1 ? swipe : {})}>
            <div
              className={zoom > 1 ? 'zoom-pane enlarged' : 'zoom-pane'}
              ref={pane}
              onDoubleClick={() => changeZoom(zoom > 1 ? 1 : 2)}
              onPointerDown={(event) => {
                if (zoom === 1 || event.pointerType !== 'mouse') return;
                const box = event.currentTarget;
                box.setPointerCapture(event.pointerId);
                drag.current = { x: event.clientX + box.scrollLeft, y: event.clientY + box.scrollTop };
              }}
              onPointerMove={(event) => {
                if (!drag.current) return;
                event.currentTarget.scrollLeft = drag.current.x - event.clientX;
                event.currentTarget.scrollTop = drag.current.y - event.clientY;
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            >
              <div style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
                <img
                  key={image.id}
                  src={imageUrl(image.fullSize || image.src)}
                  data-category={image.category}
                  alt={image.title}
                  draggable={false}
                />
              </div>
            </div>
            <figcaption aria-live="polite">{image.title}</figcaption>
          </figure>
          <div className="lightbox-controls">
            {onStep && (
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t('Previous photo', 'మునుపటి చిత్రం')}
              >
                <ChevronLeft />
              </button>
            )}
            <button
              type="button"
              onClick={() => changeZoom(zoom - 1)}
              aria-label={t('Zoom out', 'చిన్నగా')}
              disabled={zoom === 1}
            >
              <Minus size={19} />
            </button>
            <output aria-label={t('Magnification', 'జూమ్')}>{zoom}×</output>
            <button
              type="button"
              onClick={() => changeZoom(zoom + 1)}
              aria-label={t('Zoom in', 'పెద్దగా')}
              disabled={zoom === 3}
            >
              <Plus size={19} />
            </button>
            {onStep && (
              <button type="button" onClick={() => step(1)} aria-label={t('Next photo', 'తరువాతి చిత్రం')}>
                <ChevronRight />
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
