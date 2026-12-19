import { HenParade } from '@/components/ui/HenParade';
import { useState, useEffect, type FormEvent } from 'react';
import { Settings2, LockKeyhole } from 'lucide-react';
import { products } from '@/data/products';
import { query, useShop } from './useShop';
import { unitOf, type Amounts, type Snapshot, type Stage } from './model';
import { Ticket } from './Orders';

export function Owner() {
  const { t } = useShop();
  const [secret, setSecret] = useState('');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!secret) return;
    let alive = true;
    const timer = setInterval(async () => {
      if (document.hidden) return;
      try {
        const next = await query(secret, { action: 'read', owner: true });
        if (alive) setSnapshot((last) => (last && last.version >= next.version ? last : next));
      } catch {
        if (alive) setNotice(t('Shop offline'));
      }
    }, 12000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [secret, t]);
  async function submit(payload: Record<string, unknown>, key = secret) {
    setPending(true);
    setNotice('');
    try {
      const next = await query(key, { ...payload, owner: true });
      setSecret(key);
      setSnapshot(next);
      if (payload.action === 'weigh') setNotice(t('Weight saved', 'బరువు నమోదు చేశాం'));
      if (payload.action === 'settings')
        setNotice(t('Prices and settings published', 'ధరలు, వివరాలు ప్రచురించాం'));
    } catch (e) {
      setNotice(e instanceof Error ? t(e.message) : t('Shop offline'));
    } finally {
      setPending(false);
    }
  }
  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    function prices(key: string) {
      return Object.fromEntries(
        products.map((p) => [p.id, Number(form.get(key + p.id))]).filter(([, n]) => n),
      );
    }
    void submit({
      action: 'settings',
      revision: snapshot?.prices.updated,
      retail: prices('retail'),
      wholesale: prices('wholesale'),
      capacity: Number(form.get('capacity')),
      target: Number(form.get('target')),
      reward: form.get('reward'),
    });
  }
  const update = (id: string, stage: Stage) => submit({ action: 'stage', id, stage });
  return (
    <section className="shell section order-page owner">
      <HenParade />
      <div className="orders-title">
        <h1>{t('Shop owner', 'దుకాణ యజమాని')}</h1>
        {snapshot && (
          <button
            className="cta outline"
            onClick={() => {
              setSnapshot(null);
              setSecret('');
              setNotice('');
            }}
          >
            {t('Sign out', 'లాగ్ అవుట్')}
          </button>
        )}
      </div>
      {notice && <p role="status">{notice}</p>}
      {!snapshot ? (
        <form
          className="ticket"
          onSubmit={(e) => {
            e.preventDefault();
            void submit({ action: 'read' }, String(new FormData(e.currentTarget).get('key')).trim());
          }}
        >
          <label>
            {t('Owner key', 'యజమాని కీ')}
            <input type="password" name="key" autoComplete="current-password" required />
          </label>
          <button type="submit" className="cta primary" disabled={pending}>
            <LockKeyhole size={16} />
            {t('Sign in', 'లాగిన్')}
          </button>
        </form>
      ) : (
        <>
          {snapshot.local && (
            <p>{t('Local preview only. No changes are sent to a live shop.', 'స్థానిక ప్రివ్యూ మాత్రమే.')}</p>
          )}
          <details className="owner-options" open={!snapshot.orders.length}>
            <summary>
              <Settings2 />
              {t('Prices, pickup and rewards', 'ధరలు, పికప్, బహుమతులు')}
            </summary>
            <form key={snapshot.prices.updated} onSubmit={publish}>
              <p>
                {t(
                  'Publish rates daily in rupees. Leave a price blank to offer quotes.',
                  'రోజూ ధరలు రూపాయల్లో నమోదు చేయండి. ధర కోసం సంప్రదించాలంటే ఖాళీగా ఉంచండి.',
                )}
              </p>
              <div className="rates-grid">
                <b>{t('Products')}</b>
                <b>{t('Retail')}</b>
                <b>{t('Wholesale')}</b>
                {products.map(({ id, name }) => (
                  <div key={id}>
                    <span>
                      {t(name)} / {t(unitOf(id))}
                    </span>
                    {(['retail', 'wholesale'] as const).map((key) => (
                      <input
                        key={key}
                        type="number"
                        aria-label={t(name) + ' ' + t(key === 'retail' ? 'Retail' : 'Wholesale')}
                        min=".01"
                        max="100000"
                        step=".01"
                        name={key + id}
                        defaultValue={snapshot.prices[key][id]}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <label>
                {t('Bookings per half hour (0 pauses pickup)', 'అరగంటకు బుకింగులు (0 అంటే నిలిపివేత)')}
                <input
                  name="capacity"
                  type="number"
                  min="0"
                  max="100"
                  required
                  defaultValue={snapshot.capacity}
                />
              </label>
              <label>
                {t('Reward description (leave blank to disable)', 'బహుమతి (లేకపోతే ఖాళీగా ఉంచండి)')}
                <input name="reward" maxLength={80} defaultValue={snapshot.reward} />
              </label>
              <label>
                {t('Stamps needed', 'కావలసిన స్టాంపులు')}
                <input
                  name="target"
                  type="number"
                  min="2"
                  max="100"
                  required
                  defaultValue={snapshot.target}
                />
              </label>
              <button className="cta primary" type="submit" disabled={pending}>
                {t('Publish today’s prices', 'నేటి ధరలు ప్రచురించండి')}
              </button>
            </form>
          </details>
          <h2>{t('Pickup queue', 'పికప్ ఆర్డర్లు')}</h2>
          {!snapshot.orders.length && <p>{t('No orders yet', 'ఇంకా ఆర్డర్లు లేవు')}</p>}
          {snapshot.orders.map((order) => (
            <Ticket
              key={order.id}
              order={order}
              owner
              update={update}
              weigh={(grams: Amounts) => submit({ action: 'weigh', id: order.id, grams })}
            />
          ))}
        </>
      )}
    </section>
  );
}
