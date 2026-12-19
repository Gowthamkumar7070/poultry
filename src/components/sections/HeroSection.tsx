import { Viewer } from '@/scene/Viewer';
import { useShop } from '@/shop/useShop';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Sunrise, Play, Pause } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { businessInfo, whatsappLink } from '@/data/business';
import { useSwipe } from '@/hooks/useSwipe';
import { imageUrl } from '@/utils/imageUrl';
import { Film } from '@/components/ui/Film';
import { HenParade, HatchingEgg } from '@/components/ui/HenParade';
import { ShopHighlights } from './ShopHighlights';

const slides = [
  {
    photo: 'pasture',
    width: 1909,
    alt: 'A white hen in the morning sun',
    title: 'Fresh Poultry,',
    accent: 'Every Day.',
    description: 'Live chicken, fresh cuts and eggs for homes, restaurants and wholesale customers.',
    action: 'Explore Products',
    link: '/products',
    note: 'Farm fresh!',
  },
  {
    photo: 'basket',
    width: 1942,
    alt: 'A basket of brown and cream eggs',
    title: 'Farm Eggs,',
    accent: 'By the Tray.',
    description: 'Pick up a few eggs for breakfast or ask the shop about trays for your kitchen.',
    action: 'Explore Eggs',
    link: '/products#eggs',
    note: 'Fresh eggs!',
  },
  {
    photo: 'fillets',
    width: 1942,
    alt: 'Fresh chicken fillets with lemon and rosemary on a wooden board',
    title: 'Chicken Cuts,',
    accent: 'Your Way.',
    description: 'Choose curry pieces, boneless cuts for biryani or tender breast fillets.',
    action: 'Explore Cuts',
    link: '/products#cut-guide',
    note: 'Freshly cut!',
  },
];

export function HeroSection() {
  const { t, te } = useShop();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, { amount: 0.3 });
  const slide = slides[current];

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.querySelector('dialog[open]') && !document.hidden)
        setCurrent((previous) => (previous + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [current, playing, visible]);

  function selectSlide(index: number) {
    setPlaying(false);
    setCurrent(index);
  }
  const step = (by: number) => selectSlide((current + by + slides.length) % slides.length);
  const swipe = useSwipe(step);

  return (
    <div data-section="/">
      <section
        ref={section}
        id="home"
        className="hero"
        aria-label="Poultry highlights"
        aria-roledescription="carousel"
        {...swipe}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        <div className="hero-photos">
          {slides.map(({ photo, alt, width }, index) => (
            <picture
              key={photo}
              aria-hidden={index !== current}
              className={index === current ? 'is-active' : undefined}
            >
              <source media="(max-width: 700px)" srcSet={imageUrl(`/images/${photo}-mobile.webp`)} />
              <img
                decoding="async"
                src={imageUrl(`/images/${photo}.webp`)}
                srcSet={`${imageUrl(`/images/${photo}-medium.webp`)} 1216w, ${imageUrl(`/images/${photo}.webp`)} ${width}w`}
                sizes="100vw"
                alt={alt}
                {...{ fetchpriority: index === current ? 'high' : 'low' }}
              />
            </picture>
          ))}
        </div>
        {current === 0 && (
          <div className="pasture-air" aria-hidden="true">
            <svg viewBox="0 0 280 84" preserveAspectRatio="none">
              {Array.from({ length: 36 }, (_, i) => {
                const x = (i * 37) % 280,
                  h = 8 + ((i * 43) % 65) * (1 - x / 335);
                return (
                  <path
                    key={i}
                    fill={['#648556', '#89a477', '#405c38', '#729064'][i % 4]}
                    d={`M${x} 86 q-2 -${h * 0.66} ${i % 2 ? -15 : 12} -${h} Q${x + 5} ${84 - h * 0.5} ${x + 4} 86`}
                  />
                );
              })}
            </svg>
          </div>
        )}
        <Film name="hens" active={current === 0} />
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="hero-brand">
              <Sunrise size={26} strokeWidth={1.75} />
              {t(businessInfo.name)}
            </p>
            <div aria-live="polite" aria-atomic="true">
              <div key={slide.photo} className="hero-message">
                <h1>
                  {t(slide.title)} <em>{t(slide.accent)}</em>
                </h1>
                <p className="hero-description">{t(slide.description)}</p>
              </div>
            </div>
            <div className="actions hero-actions">
              <Link className="cta red" to={slide.link}>
                {t(slide.action)} <ArrowRight size={19} />
              </Link>
              <a className="cta glass" href={whatsappLink} target="_blank" rel="noreferrer">
                <FaWhatsapp size={21} /> {t('WhatsApp Us')}
              </a>
            </div>
          </div>
          <div className="hero-note" aria-hidden="true" key={current}>
            {t(slide.note)}
            <svg
              viewBox="0 0 135 57"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path pathLength="1" d="M4 7C25 61 91 53 125 10M102 17Q115 14 127 6Q128 22 124 30" />
            </svg>
          </div>

          {current === 0 && <HenParade />}
          {current === 1 && <HatchingEgg />}
          <div className="hero-view">
            <Viewer
              model={current === 0 ? 'hen' : current === 1 ? 'eggs' : 'fillet'}
              label={
                current === 0 ? t('Meet the hen in 3D', 'కోడిని 3Dలో చూడండి') : t('View in 3D', '3D చూడండి')
              }
            />
          </div>
          <div className="hero-controls">
            <div className="slide-dots">
              <button
                type="button"
                className="slide-play"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? t('Pause slideshow', 'ఆపండి') : t('Play slideshow', 'ప్రారంభించండి')}
              >
                {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                {visible && playing && (
                  <svg key={current} className="slide-clock" viewBox="0 0 40 40" aria-hidden="true">
                    <circle
                      cx="20"
                      cy="20"
                      r="18.5"
                      pathLength="1"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                )}
              </button>
              {slides.map(({ photo, title, accent }, index) => (
                <button
                  key={photo}
                  type="button"
                  aria-current={index === current ? 'true' : undefined}
                  aria-label={`${te ? 'చూడండి' : 'Show'} ${t(title)} ${t(accent)}`}
                  onClick={() => selectSlide(index)}
                />
              ))}
            </div>
            <div className="slide-arrows">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t('Previous slide', 'మునుపటి చిత్రం')}
              >
                <ArrowLeft />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('Next slide', 'తరువాతి చిత్రం')}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <ShopHighlights />
    </div>
  );
}
