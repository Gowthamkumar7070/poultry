import { useState } from 'react';
import { Check, Minus, Plus, Scale, ShoppingBasket } from 'lucide-react';
import { useBasket } from '@/hooks/useBasket';
import { imageUrl } from '@/utils/imageUrl';
import { useShop } from './useShop';
import { baseId, currentPrices, rupees, total, weightStep } from './model';

const options = [
  ['skinless-chicken', 'skinless', 'Skinless', 'చర్మం లేకుండా', 'Skin removed', 'చర్మం తీసిన చికెన్'],
  ['curry-cut', 'curry', 'Curry cut', 'కూర ముక్కలు', 'Bone-in pieces', 'ఎముకతో ముక్కలు'],
  ['cubes', 'boneless', 'Small pieces', 'చిన్న ముక్కలు', 'Boneless cubes', 'ఎముకలు లేని చిన్న ముక్కలు'],
  ['boneless', 'cuts', 'Boneless', 'బోన్‌లెస్', 'Trimmed chicken', 'ఎముకలు తీసిన చికెన్'],
] as const;

export function CutScale() {
  const { t, online, data } = useShop();
  const basket = useBasket();
  const [choice, select] = useState(1);
  const [weight, setWeight] = useState('1000');
  const [id, , en, te, detail, detailTe] = options[choice];
  const grams = Number(weight),
    kg = grams / 1000,
    step = weightStep * 1000;
  const valid = grams >= step && grams <= 1000000 && Number.isInteger(grams / step);
  const fits = kg + (basket.quantities[id] || 0) <= 1000;
  const rates =
    online && data && currentPrices(data.prices)
      ? data.prices[basket.wholesale ? 'wholesale' : 'retail']
      : {};
  const rate = rates[baseId(id)];
  const estimate = valid ? total({ [id]: kg }, rates) : null;
  return (
    <section className="cut-scale" id="cut-scale" aria-labelledby="scale-heading">
      <div className="scale-picker">
        <h3 id="scale-heading">{t('Custom cuts & weight', 'కట్ మరియు బరువు ఎంచుకోండి')}</h3>
        <div className="scale-options">
          {options.map(([key, photo, label, translation], i) => (
            <button key={key} type="button" aria-pressed={i === choice} onClick={() => select(i)}>
              <img loading="lazy" src={imageUrl('/images/' + photo + '.webp')} alt="" />
              {i === choice && <Check aria-hidden="true" size={23} />}
              <span>{t(label, translation)}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <strong>{t(en, te)}</strong> · {t(detail, detailTe)} ·{' '}
          {t(basket.wholesale ? 'Wholesale' : 'Retail')}{' '}
          {rate ? rupees(rate) + ' / ' + t('kg') : t('price on request', 'ధర అడగండి')}
        </p>
      </div>
      <div className="scale-panel">
        <label htmlFor="scale-grams">
          <Scale size={19} />
          {t('Requested weight (g)', 'కావలసిన బరువు (గ్రా)')}
        </label>
        <div className="scale-dial">
          <button
            type="button"
            disabled={valid && grams <= step}
            aria-label={t('Subtract 250 grams', '250 గ్రాములు తగ్గించండి')}
            onClick={() => setWeight(String(valid ? grams - step : step))}
          >
            <Minus />
          </button>
          <input
            id="scale-grams"
            type="number"
            inputMode="numeric"
            min={step}
            max="1000000"
            step={step}
            value={weight}
            aria-invalid={!valid}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button
            type="button"
            disabled={valid && grams >= 1000000}
            aria-label={t('Add 250 grams', '250 గ్రాములు పెంచండి')}
            onClick={() => setWeight(String(valid ? grams + step : step))}
          >
            <Plus />
          </button>
        </div>
        <div className="scale-presets">
          {[250, 500, 1000, 2000].map((g) => (
            <button type="button" key={g} aria-pressed={grams === g} onClick={() => setWeight(String(g))}>
              {g < 1000 ? g + ' ' + t('g', 'గ్రా') : g / 1000 + ' ' + t('kg')}
            </button>
          ))}
        </div>
        <div className="scale-checkout">
          <output aria-live="polite">
            {!valid ? (
              t('Use 250 g steps up to 1,000 kg', '250 గ్రాముల చొప్పున 1,000 కిలోల వరకు')
            ) : !fits ? (
              t('Basket limit is 1,000 kg', 'గరిష్ఠంగా 1,000 కిలోలు')
            ) : (
              <>
                <small>
                  {kg} {t('kg')} · {t('Estimate', 'అంచనా')}
                </small>
                <b key={id + weight}>
                  {estimate === null ? t('Ask for price', 'ధర అడగండి') : rupees(estimate)}
                </b>
              </>
            )}
          </output>
          <button
            type="button"
            className="cta red"
            disabled={!valid || !fits}
            onClick={(e) => basket.add(id, kg, e.currentTarget)}
          >
            <ShoppingBasket size={18} />
            {t('Add to basket', 'బాస్కెట్‌లో వేయండి')}
          </button>
        </div>
      </div>
    </section>
  );
}
