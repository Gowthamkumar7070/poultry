import { useState } from 'react';
import { Check, Clock, Gift, PackageOpen, RefreshCw, Repeat, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { items, useBasket } from '@/hooks/useBasket';
import { SEO } from '@/components/ui/SEO';
import { weighedTotal, type Amounts, stages, rupees, slotLabel, type Order, type Stage } from './model';
import { useShop } from './useShop';

export function Ticket({
  order,
  update,
  owner = false,
  weigh,
}: {
  order: Order;
  update: (id: string, stage: Stage) => Promise<void>;
  owner?: boolean;
  weigh?: (grams: Amounts) => Promise<void>;
}) {
  const { t, te } = useShop();
  const basket = useBasket();
  const [pending, setPending] = useState(false);
  const weighted = items.filter((i) => i.unit === 'kg' && order.quantities[i.id]);
  const measured = order.grams && weighedTotal(order, order.grams);
  const step = stages.indexOf(order.stage);
  const [cancel, setCancel] = useState(false);
  async function change(stage: Stage) {
    setPending(true);
    try {
      await update(order.id, stage);
    } finally {
      setPending(false);
      setCancel(false);
    }
  }
  return (
    <article className="ticket">
      <div className="ticket-head">
        <strong>
          #{order.id.slice(0, 8).toUpperCase()} · {order.name}
        </strong>
        <span aria-live="polite">{t(order.stage)}</span>
      </div>
      <p>
        <Clock size={17} /> {slotLabel(order.slot, te)} IST · {t(order.wholesale ? 'Wholesale' : 'Retail')}
      </p>
      {step !== 5 && (
        <ol className="progress-track">
          {stages.slice(0, 5).map((stage, i) => (
            <li key={stage} data-done={step >= i} aria-current={i === step ? 'step' : undefined}>
              <span>{i <= step ? <Check size={15} /> : i + 1}</span>
              {t(stage)}
            </li>
          ))}
        </ol>
      )}
      <ul>
        {Object.entries(order.quantities).map(([id, n]) => {
          const item = items.find((i) => i.id === id)!;
          return (
            <li key={id}>
              <span>{t(item.name)}</span>
              <b>
                {n} {t(item.unit + (n > 1 && item.unit !== 'kg' ? 's' : ''))}
                {order.grams?.[id] && (
                  <span className="measured">
                    {t('Weighed', 'తూకం')} · {order.grams[id]} {t('g', 'గ్రా')}
                  </span>
                )}
              </b>
            </li>
          );
        })}
      </ul>
      {order.note && <p>{order.note}</p>}
      {order.redeem && (
        <p>
          <Gift size={18} />
          {order.reward}
        </p>
      )}
      <strong>
        {order.estimate === null
          ? t('Confirm price with shop', 'దుకాణంలో ధర తెలుసుకోండి')
          : t('Estimated total', 'అంచనా మొత్తం') + ' ' + rupees(order.estimate)}
      </strong>
      {measured != null && (
        <strong>
          {t('Total by actual weight', 'తూకం ప్రకారం మొత్తం')} · {rupees(measured)}
        </strong>
      )}
      {owner && weigh && step >= 1 && step <= 3 && weighted.length > 0 && (
        <details key={JSON.stringify(order.grams)} className="weigh-form">
          <summary>
            {t(
              order.grams ? 'Edit measured weight' : 'Record measured weight',
              order.grams ? 'బరువు మార్చండి' : 'బరువు నమోదు చేయండి',
            )}
          </summary>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const grams = Object.fromEntries(weighted.map(({ id }) => [id, Number(form.get(id))]));
              setPending(true);
              try {
                await weigh(grams);
              } finally {
                setPending(false);
              }
            }}
          >
            <p>
              {t(
                'Enter the net grams shown on your scale, excluding packaging.',
                'ప్యాకింగ్ బరువు తీసి తూకంలో కనిపించే గ్రాములు నమోదు చేయండి.',
              )}
            </p>
            {weighted.map(({ id, name }) => (
              <label key={id}>
                {t(name)} ({t('g', 'గ్రా')})
                <input
                  type="number"
                  inputMode="numeric"
                  required
                  name={id}
                  min={1}
                  max={1000000}
                  step={1}
                  defaultValue={order.grams?.[id]}
                />
              </label>
            ))}
            <button className="cta primary" disabled={pending}>
              {t('Save weight', 'బరువు నమోదు చేయండి')}
            </button>
          </form>
        </details>
      )}
      <div className="actions">
        {owner && step < 4 && (
          <button className="cta primary" disabled={pending} onClick={() => change(stages[step + 1])}>
            {t('Mark', 'దశ')} · {t(stages[step + 1])}
          </button>
        )}
        {!owner && (
          <button className="cta primary" onClick={() => basket.repeat(order)}>
            <Repeat size={17} />
            {t('Add again', 'మళ్లీ చేర్చండి')}
          </button>
        )}
        {(step === 0 || (owner && step < 4)) && (
          <button
            className="cta outline"
            disabled={pending}
            onClick={() => (cancel ? change('Cancelled') : setCancel(true))}
          >
            {cancel ? t('Confirm cancellation', 'రద్దు నిర్ధారించండి') : t('Cancel order', 'ఆర్డర్ రద్దు')}
          </button>
        )}
        {cancel && <button onClick={() => setCancel(false)}>{t('Keep', 'ఉంచండి')}</button>}
      </div>
    </article>
  );
}
export function Orders() {
  const { data, refresh, online, request, t } = useShop();
  const [error, setError] = useState('');
  async function update(id: string, stage: Stage) {
    try {
      setError('');
      await request({ action: 'stage', id, stage });
    } catch {
      setError(t('Check your existing bookings'));
      refresh();
    }
  }
  return (
    <section className="shell order-page section" data-section="/orders">
      <SEO title="My orders" path="/orders" />
      <div className="orders-title">
        <h1>{t('My orders', 'నా ఆర్డర్లు')}</h1>
        <button className="icon-control" onClick={refresh} aria-label={t('Refresh', 'తాజా వివరాలు')}>
          <RefreshCw size={19} />
        </button>
      </div>
      <p>
        {!online
          ? t('Connect to the shop to see the latest status.', 'తాజా స్థితికి కనెక్ట్ అవ్వండి.')
          : data?.local
            ? t(
                'Local preview · Bookings stay on this computer.',
                'స్థానిక ప్రివ్యూ · బుకింగులు ఈ కంప్యూటర్‌లోనే ఉంటాయి.',
              )
            : t(
                'Orders from this browser. Keep your site data to retain access.',
                'ఈ బ్రౌజర్‌లో చేసిన ఆర్డర్లు. సైట్ డేటాను ఉంచండి.',
              )}
      </p>
      {!!data?.reward && (
        <article className="stamps">
          <Gift />
          <div>
            <h2>{data.reward}</h2>
            <p>
              {t('One stamp per collected order', 'తీసుకున్న ప్రతి ఆర్డర్‌కు ఒక స్టాంప్')} · {data.stamps}/
              {data.target}
            </p>
            <progress value={data.stamps} max={data.target} />
            {data.stamps >= data.target && (
              <p>{t('Claim your reward in the basket.', 'బాస్కెట్‌లో బహుమతి ఎంచుకోండి.')}</p>
            )}
          </div>
        </article>
      )}
      {error && <p role="alert">{error}</p>}
      {!data?.orders.length && (
        <div className="no-orders">
          <PackageOpen size={56} />
          <h2>{t('No pickups yet', 'ఇంకా ఆర్డర్లు లేవు')}</h2>
          <Link className="cta primary" to="/products">
            <ShoppingBasket size={18} />
            {t('Browse products', 'ఉత్పత్తులు చూడండి')}
          </Link>
        </div>
      )}
      {data?.orders.map((order) => (
        <Ticket key={order.id} order={order} update={update} />
      ))}
    </section>
  );
}
