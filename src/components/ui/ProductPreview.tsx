import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBasket, X } from 'lucide-react';
import { useSwipe } from '@/hooks/useSwipe';
import { useBasket } from '@/hooks/useBasket';
import { useShop } from '@/shop/useShop';
import { currentPrices, rupees, unitOf } from '@/shop/model';
import { imageUrl } from '@/utils/imageUrl';
import type { Product } from '@/types';

export function ProductPreview({
  list,
  start,
  close,
}: {
  list: Product[];
  start: number;
  close: () => void;
}) {
  const { t, data, online } = useShop();
  const basket = useBasket();
  const [index, setIndex] = useState(start);
  const modal = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setIndex((i) => (i + by + list.length) % list.length);
  const swipe = useSwipe(step);
  const item = list[index];
  const price =
    online &&
    data &&
    currentPrices(data.prices) &&
    data.prices[basket.wholesale ? 'wholesale' : 'retail'][item.id];
  useEffect(() => {
    const el = modal.current!;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog
      className="product-preview"
      ref={modal}
      onCancel={close}
      aria-label={t('Product details', 'ఉత్పత్తి వివరాలు')}
      onClick={(e) => {
        if (e.target === modal.current) close();
      }}
      onKeyDown={(e) => {
        if (list.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div {...swipe}>
        <button className="preview-dismiss" onClick={close} aria-label={t('Close', 'మూసివేయండి')}>
          <X />
        </button>
        <img src={imageUrl(item.image)} alt={t(item.name)} key={item.id} draggable={false} />
        <div className="preview-copy" aria-live="polite">
          <h2>{t(item.name)}</h2>
          <p>{t(item.description)}</p>
          <strong>
            {price
              ? rupees(price) + ' / ' + t(unitOf(item.id))
              : t('Ask the shop for today’s price', 'ఈరోజు ధర కోసం దుకాణంలో అడగండి')}
          </strong>
        </div>
        <div className="preview-tools">
          {list.length > 1 && (
            <>
              <button aria-label={t('Previous product', 'మునుపటి ఉత్పత్తి')} onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <span>
                {index + 1} / {list.length}
              </span>
              <button aria-label={t('Next product', 'తర్వాతి ఉత్పత్తి')} onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </>
          )}
          <button
            className="cta red"
            onClick={(e) => {
              basket.add(item.id, 1, e.currentTarget);
              close();
            }}
          >
            <ShoppingBasket size={18} />
            {t('Add to basket', 'బాస్కెట్‌లో వేయండి')}
          </button>
        </div>
      </div>
    </dialog>
  );
}
