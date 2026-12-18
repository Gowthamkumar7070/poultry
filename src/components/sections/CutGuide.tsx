import { Viewer } from '@/scene/Viewer';
import { useShop } from '@/shop/useShop';
import { useState } from 'react';
import { ArrowRight, RotateCcw, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { useBasket } from '@/hooks/useBasket';
import { cuts } from '@/data/cuts';
import { CuttingBoard } from '@/components/ui/CuttingBoard';
import { Reveal } from '@/components/ui/Reveal';

export function CutGuide() {
  const { t } = useShop();
  const basket = useBasket();
  const [cut, setCut] = useState(cuts[0]);
  const [play, setPlay] = useState(0);
  const reduced = useReducedMotion();
  return (
    <Reveal className="cut-guide">
      <div className="cut-copy">
        <p className="eyebrow">{t('Boneless Chicken')}</p>
        <h2 id="cut-guide">
          {t('Choose your', 'మీకు నచ్చిన')} <em>{t('cut', 'ముక్కలు')}</em>
        </h2>
        <div className="cut-options" role="group" aria-label={t('Cut style', 'ముక్కల రకం')}>
          {cuts.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={cut === option}
              onClick={() => {
                setCut(option);
                setPlay((count) => count + 1);
              }}
            >
              <span aria-hidden="true" className={`sample ${option.id}`} />
              {t(option.label)}
            </button>
          ))}
        </div>
        <p className="cut-description" aria-live="polite">
          {t(cut.use)}
        </p>
        <div className="cut-actions">
          <Link className="cta red" to={`/contact?product=boneless&cut=${cut.id}#enquiry`}>
            {t(`Ask for ${cut.id}`, `${t(cut.label)} అడగండి`)} <ArrowRight size={18} />
          </Link>
          <button
            type="button"
            className="cut-add"
            onClick={(e) => basket.add(cut.id, 1, e.currentTarget)}
            aria-label={t(`Add ${cut.id} to basket`, `${t(cut.label)} బాస్కెట్‌లో వేయండి`)}
          >
            <ShoppingBasket size={21} />
          </button>
        </div>
      </div>
      <div className="cut-visual">
        <Viewer model={cut.id} label={t('View in 3D', '3D చూడండి')} />
        <CuttingBoard columns={cut.columns} rows={cut.rows} play={play} />
        {!reduced && (
          <button
            type="button"
            className="cut-replay"
            aria-label={t('Replay cutting animation', 'కటింగ్ మళ్లీ చూడండి')}
            onClick={() => setPlay((count) => count + 1)}
          >
            <RotateCcw size={18} />
          </button>
        )}
      </div>
    </Reveal>
  );
}
