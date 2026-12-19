import { Viewer } from '@/scene/Viewer';
import { useShop } from '@/shop/useShop';
import { useState } from 'react';
import { ArrowRight, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Recipe } from './Recipe';
import { useBasket } from '@/hooks/useBasket';
import { cuts } from '@/data/cuts';
import { Film } from '@/components/ui/Film';
import { Reveal } from '@/components/ui/Reveal';

export function CutGuide() {
  const { t } = useShop();
  const basket = useBasket();
  const [cut, setCut] = useState<(typeof cuts)[number]>(cuts[0]);

  return (
    <section id="cut-guide" aria-labelledby="cut-title">
      <Reveal className="cut-guide">
        <div className="cut-copy">
          <p className="eyebrow">{t('Boneless Chicken')}</p>
          <h2 id="cut-title">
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
          <Film name={cut.id} key={cut.id} />
        </div>
      </Reveal>
      <Recipe cut={cut.id} />
    </section>
  );
}
