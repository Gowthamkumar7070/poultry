import { useEffect, useRef, useState } from 'react';
import { cuts } from '@/data/cuts';
import { products } from '@/data/products';
import {
  Image as Photo,
  ZoomIn,
  ZoomOut,
  Box,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RefreshCw,
  Rotate3D,
  Wheat,
  X,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { useShop } from '@/shop/useShop';
import { imageUrl } from '@/utils/imageUrl';
import type { mount } from './stage';

// Decode the model's own atlas while the on-demand WebGL bundle loads.
async function textureFor(model: string) {
  if (model === 'eggs') return null;
  const file =
    model === 'hen'
      ? 'hen-plumage'
      : ['chicken-breast', 'fillet', 'strips'].includes(model)
        ? 'fillet-cut'
        : 'butcher-cuts';
  const image = new Image();
  image.src = imageUrl('/images/' + file + '.webp');
  await image.decode();
  return image;
}

export function Viewer({
  model,
  label,
  compact = false,
}: {
  model: string;
  label: string;
  compact?: boolean;
}) {
  const { t } = useShop();
  const modal = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ReturnType<typeof mount>>();
  const [open, setOpen] = useState(false);
  const [spin, setSpin] = useState(false);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);
  const [state, setState] = useState('loading');
  const bird = model === 'hen';
  const [compare, setCompare] = useState(false);
  const product = products.find((p) => p.id === (bird ? 'live-chicken' : model));
  const source =
    product?.image || (model === 'fillet' ? '/images/fillets-medium.webp' : '/images/boneless.webp');
  const showPhoto = compare || state === 'photo';
  const cut = cuts.find((item) => item.id === model);
  const title = bird
    ? t('White farm hen', 'తెల్ల కోడి')
    : model === 'eggs'
      ? t('Egg tray', 'గుడ్ల ట్రే')
      : cut
        ? t('Boneless Chicken') + ' · ' + t(cut.label)
        : t(product?.name || 'Boneless Chicken');
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setCompare(false);
    setSpin(false);
    setPlaying(!reduced);
    setState('loading');
    Promise.all([import('./stage'), textureFor(model)])
      .then(([{ mount }, atlas]) => {
        if (cancelled || !canvas.current) return;
        stage.current = mount(canvas.current, model, Boolean(reduced), atlas);
        setState('ready');
      })
      .catch(() => {
        if (!cancelled) setState('photo');
      });
    return () => {
      cancelled = true;
      stage.current?.dispose();
      stage.current = undefined;
    };
  }, [open, model, reduced]);
  useEffect(() => {
    if (state !== 'ready') return;
    stage.current?.spin(!compare && spin);
    stage.current?.play(!compare && playing);
  }, [compare, playing, spin, state]);
  return (
    <>
      <button
        className={compact ? 'model-trigger compact-model' : 'model-trigger'}
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => {
          setState('loading');
          setCompare(false);
          setOpen(true);
          modal.current?.showModal();
        }}
      >
        <Box size={17} />
        {compact ? '3D' : label}
      </button>
      <dialog
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        ref={modal}
        className="shop-dialog model-dialog"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
        aria-label={title}
        onKeyDown={(e) => {
          if (!showPhoto && e.key.startsWith('Arrow')) {
            e.preventDefault();
            e.stopPropagation();
            stage.current?.rotate(
              e.key === 'ArrowLeft' ? -0.3 : e.key === 'ArrowRight' ? 0.3 : 0,
              e.key === 'ArrowUp' ? 0.15 : e.key === 'ArrowDown' ? -0.15 : 0,
            );
          }
        }}
      >
        <div className="model-header">
          <div>
            <p className="eyebrow">{showPhoto ? t('Gallery', 'గ్యాలరీ') : t('3D view', '3D చిత్రం')}</p>
            <h2>{title}</h2>
          </div>
          {state === 'ready' && product && (
            <button type="button" className="photo-swap" onClick={() => setCompare((v) => !v)}>
              {compare ? <Box size={16} /> : <Photo size={16} />}
              {compare ? t('Back to 3D', '3D చిత్రం') : t('Photo', 'ఫోటో')}
            </button>
          )}
          <button
            className="icon-control"
            onClick={() => modal.current?.close()}
            aria-label={t('Close 3D view', 'మూసివేయండి')}
          >
            <X size={21} />
          </button>
        </div>
        <div className="model-area">
          <canvas ref={canvas} aria-label={title} hidden={showPhoto || state === 'loading'} tabIndex={0} />
          {state === 'ready' && !compare && (
            <div className="lens">
              <button aria-label={t('Zoom in', 'పెద్దగా')} onClick={() => stage.current?.magnify(1.25)}>
                <ZoomIn size={18} />
              </button>
              <button aria-label={t('Zoom out', 'చిన్నగా')} onClick={() => stage.current?.magnify(0.8)}>
                <ZoomOut size={18} />
              </button>
            </div>
          )}
          {state === 'loading' && <RefreshCw className="model-loading" />}
          {showPhoto && <img className="model-reference" src={imageUrl(source)} alt={title} />}
        </div>
        {state === 'ready' && !compare ? (
          <>
            <p className="model-hint">
              {t(
                'Drag or use arrows to turn · Pinch to zoom',
                'తిప్పడానికి లాగండి · జూమ్ కోసం రెండు వేళ్లు వాడండి',
              )}
            </p>
            <div className="view-tools">
              <button aria-label={t('Turn left', 'ఎడమకు')} onClick={() => stage.current?.rotate(-0.38, 0)}>
                <ChevronLeft />
              </button>
              <button
                onClick={() => {
                  setSpin(!spin);
                }}
                aria-pressed={spin}
              >
                <Rotate3D size={20} />
                {t('Spin', 'తిప్పండి')}
              </button>
              <button
                onClick={() => {
                  stage.current?.replay();
                  setPlaying(true);
                }}
              >
                {bird ? <Wheat size={19} /> : <RefreshCw size={17} />}
                {bird ? t('Feed hen', 'మేత వేయండి') : t('Replay', 'మళ్లీ')}
              </button>
              {bird && (
                <button
                  aria-label={playing ? t('Pause', 'ఆపండి') : t('Play', 'ప్రారంభం')}
                  onClick={() => {
                    setPlaying(!playing);
                  }}
                >
                  {playing ? <Pause size={17} /> : <Play size={17} />}
                </button>
              )}
              <button aria-label={t('Turn right', 'కుడికి')} onClick={() => stage.current?.rotate(0.38, 0)}>
                <ChevronRight />
              </button>
            </div>
          </>
        ) : (
          <p className="model-hint model-message" role="status">
            {state === 'photo'
              ? t('Photo view · 3D unavailable', 'ఫోటో · 3D అందుబాటులో లేదు')
              : compare
                ? t('From the product gallery', 'ఉత్పత్తి గ్యాలరీ నుంచి')
                : t('Loading 3D view…', '3D చిత్రం లోడ్ అవుతోంది…')}
          </p>
        )}
      </dialog>
    </>
  );
}
