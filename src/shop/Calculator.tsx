import { useState } from 'react';
import { Calculator as Calculate, ChevronDown, ShoppingBasket } from 'lucide-react';
import { items, useBasket } from '@/hooks/useBasket';
import { imageUrl } from '@/utils/imageUrl';
import { useShop } from './useShop';
import { weightStep, baseId, currentPrices, rupees } from './model';
import { todayRates } from '@/data/rates';

const sample: Record<string, number> = {
  'skinless-chicken': todayRates.rates.skinlessChicken,
  eggs: todayRates.rates.eggsRate,
  'curry-cut': todayRates.rates.dressedChicken,
};
export function Calculator() {
  const { t, data, online } = useShop();
  const [item, setItem] = useState('curry-cut');
  const [amount, setAmount] = useState('1');
  const [custom, setCustom] = useState('');
  const basket = useBasket();
  const { unit, image } = items.find((i) => i.id === item)!;
  const rates =
    online && data && currentPrices(data.prices)
      ? data.prices[basket.wholesale ? 'wholesale' : 'retail']
      : {};
  const id = baseId(item);
  const published = rates[id];
  const price = published || Number(custom);
  const valid =
    Number(amount) > 0 &&
    Number(amount) <= 1000 &&
    Number.isInteger(Number(amount) * (unit === 'kg' ? 1 / weightStep : 1));
  return (
    <details className="calculator" id="calculator">
      <summary>
        <Calculate size={21} />
        <strong>{t('Price calculator', 'ధర లెక్కింపు')}</strong>
        <span>
          {Object.keys(rates).length ? t('Today’s prices', 'ఈ రోజు ధరలు') : t('Retail & Wholesale')}
        </span>
        <ChevronDown size={18} />
      </summary>
      <div className="calc-body">
        <div className="segmented">
          {[false, true].map((b) => (
            <button
              key={String(b)}
              type="button"
              aria-pressed={basket.wholesale === b}
              onClick={() => {
                basket.setWholesale(b);
                setCustom('');
                setAmount(b ? '10' : '1');
              }}
            >
              {t(b ? 'Wholesale' : 'Retail')}
            </button>
          ))}
        </div>
        <div className="calc-fields">
          <img src={imageUrl(image)} alt="" width="82" height="82" loading="lazy" />
          <label>
            {t('Product or cut', 'ఉత్పత్తి లేదా కట్')}
            <select
              value={item}
              onChange={(e) => {
                setItem(e.target.value);
                setCustom('');
                setAmount(basket.wholesale ? '10' : '1');
              }}
            >
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {t(i.name)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Quantity', 'పరిమాణం')} ({t(unit)})
            <input
              type="number"
              inputMode="decimal"
              value={amount}
              step={unit === 'kg' ? weightStep : 1}
              min={unit === 'kg' ? weightStep : 1}
              max="1000"
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
          <label>
            {published ? t('Shop price', 'ధర') : t('Your rate', 'మీ ధర')} (₹/
            {t(unit)})
            <input
              type="number"
              inputMode="decimal"
              readOnly={Boolean(published)}
              min="0"
              step="0.01"
              max="100000"
              placeholder="₹"
              value={published || custom}
              onChange={(e) => setCustom(e.target.value)}
            />
          </label>
          <div>
            <small>{t('Estimate', 'అంచనా')}</small>
            <output>{valid && price > 0 && price <= 100000 ? rupees(Number(amount) * price) : '—'}</output>
          </div>
          <button
            type="button"
            className="cta primary"
            disabled={!valid}
            onClick={(e) => basket.add(item, Number(amount), e.currentTarget)}
          >
            <ShoppingBasket size={18} />
            {t('Add to basket', 'బాస్కెట్‌లో వేయండి')}
          </button>
        </div>
        <p>
          {published
            ? t(
                'Shop rate for today. Confirm the final price at pickup.',
                'ఈ రోజు ధర. తుది ధరను దుకాణంలో నిర్ధారించండి.',
              )
            : t(
                'No published rate. Enter a price for an estimate only.',
                'ధర ఇంకా ప్రకటించలేదు. అంచనా కోసం ధర నమోదు చేయండి.',
              )}
          {!published && !basket.wholesale && sample[id] && (
            <button type="button" onClick={() => setCustom(String(sample[id]))}>
              {t('Try sample', 'నమూనా')} {rupees(sample[id])}
            </button>
          )}
        </p>
      </div>
    </details>
  );
}
