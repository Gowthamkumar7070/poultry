import { type ReactNode, useEffect, useRef, useState } from 'react';
import { CalendarDays, Minus, Plus, ShoppingBasket, Trash2, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { BasketContext, basketStorage, items, savedQuantities } from '@/hooks/useBasket';
import { imageUrl } from '@/utils/imageUrl';
import { loadJson, saveJson } from '@/utils/storage';
import { businessInfo, whatsappLink } from '@/data/business';
import { useShop } from '@/shop/useShop';
import { weightStep, baseId, currentPrices, rupees, slotLabel, total, type Order } from '@/shop/model';
import { flyProduct } from '@/animations/basket';

export function BasketProvider({ children }: { children: ReactNode }) {
  const { data, online, refresh, request, t, te } = useShop();
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState(savedQuantities);
  const dialog = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [slot, setSlot] = useState('');
  const [wholesale, setWholesale] = useState(() => {
    try {
      return loadJson<boolean>('vijetha.wholesale', false) === true;
    } catch {
      return false;
    }
  });
  const [pending, setPending] = useState(false);
  const [redeem, setRedeem] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(false);
  const entries = items.filter(({ id }) => quantities[id] > 0);
  const rates =
    online && data && currentPrices(data.prices) ? data.prices[wholesale ? 'wholesale' : 'retail'] : {};
  const estimate = total(quantities, rates);
  const available = online && data?.slots.includes(slot);
  const canRedeem = data?.reward && data.stamps >= data.target;
  const formatAmount = (n: number, unit: string) => n + ' ' + t(unit + (n > 1 && unit !== 'kg' ? 's' : ''));
  const text = [
    t(
      'Hello ' + businessInfo.name + ', could you confirm the price and availability of these items?',
      'నమస్తే విజేత, వీటి ధర, లభ్యత తెలియజేయండి.',
    ),
    t(wholesale ? 'Wholesale' : 'Retail'),
    ...entries.map(({ id, name, unit }) => '• ' + t(name) + ' — ' + formatAmount(quantities[id], unit)),
    estimate !== null ? t('Estimate', 'అంచనా') + ' ' + rupees(estimate) : '',
    available ? slotLabel(slot, te) + ' IST' : '',
    note.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  useEffect(() => {
    if (!Object.keys(quantities).length) {
      setNote('');
      setSlot('');
      setBooking(false);
      setRedeem(false);
    }
    try {
      saveJson(basketStorage, quantities);
      saveJson('vijetha.wholesale', wholesale);
    } catch {
      /* in-memory basket */
    }
  }, [quantities, wholesale]);

  function change(id: string, delta: number) {
    setQuantities((previous) => {
      const next = { ...previous };
      const value = (previous[id] || 0) + delta;
      if (value > 0) next[id] = Math.min(value, 1000);
      else delete next[id];
      return next;
    });
  }
  function customize(id: string, to: string) {
    setQuantities((previous) => {
      const next = { ...previous };
      if (id === to || !previous[id]) return previous;
      const amount = previous[id] + (previous[to] || 0);
      if (amount > 1000) return previous;
      next[to] = amount;
      delete next[id];
      return next;
    });
  }
  const open = () => {
    refresh();
    setError('');
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  function add(id: string, amount = 1, origin?: HTMLElement) {
    change(id, amount);
    const image = items.find((i) => i.id === id)!.image;
    void flyProduct(origin, image).then(open);
  }
  function repeat(order: Order) {
    setWholesale(order.wholesale);
    for (const [id, amount] of Object.entries(order.quantities)) change(id, amount);
    open();
  }
  async function book() {
    if (!available || !name.trim() || pending) return;
    setPending(true);
    setError('');
    try {
      await request({
        action: 'order',
        name,
        slot,
        note,
        wholesale,
        quantities,
        estimate,
        revision: data?.prices.updated,
        redeem: Boolean(canRedeem && redeem),
      });
      setQuantities({});
      setName('');
      close();
      navigate('/orders');
    } catch (e) {
      setError(e instanceof Error ? t(e.message) : t('Shop offline'));
      refresh();
    } finally {
      setPending(false);
    }
  }
  return (
    <BasketContext.Provider value={{ quantities, open, add, repeat, wholesale, setWholesale }}>
      {children}
      <dialog
        className="basket-panel"
        ref={dialog}
        aria-labelledby="basket-title"
        onClose={() => setBooking(false)}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
      >
        <div className="basket-inner">
          <div className="basket-title">
            <ShoppingBasket aria-hidden="true" />
            <h2 id="basket-title">
              {booking ? t('Pickup details', 'పికప్ వివరాలు') : t('Your basket', 'మీ బాస్కెట్')}
            </h2>
            <button type="button" onClick={close} aria-label={t('Close basket', 'మూసివేయండి')}>
              <X size={21} />
            </button>
          </div>
          {entries.length === 0 ? (
            <div className="empty-basket">
              <ShoppingBasket size={52} strokeWidth={1.5} />
              <h3>{t('Your basket is empty', 'మీ బాస్కెట్ ఖాళీగా ఉంది')}</h3>
              <p>
                {t(
                  'Add chicken or eggs to ask the shop for a quote.',
                  'ధర అడగడానికి చికెన్ లేదా గుడ్లు చేర్చండి.',
                )}
              </p>
              <Link className="cta primary" to="/products" onClick={close}>
                {t('Browse products', 'ఉత్పత్తులు చూడండి')}
              </Link>
              <Link to="/orders" onClick={close}>
                {t('My orders', 'నా ఆర్డర్లు')}
              </Link>
            </div>
          ) : (
            <>
              <div key={String(booking)} className="basket-scroll">
                {booking ? (
                  <div className="pickup">
                    <p>
                      {data?.local
                        ? t(
                            'Local preview only. This request stays on this computer.',
                            'స్థానిక ప్రివ్యూ మాత్రమే. ఈ అభ్యర్థన ఈ కంప్యూటర్‌లోనే ఉంటుంది.',
                          )
                        : t(
                            'The shop must confirm your request. Track it in My orders on this browser.',
                            'దుకాణం నిర్ధారించాలి. ఈ బ్రౌజర్‌లో నా ఆర్డర్లు చూడండి.',
                          )}
                    </p>
                    <label>
                      {t('Pickup name', 'మీ పేరు')}
                      <input
                        autoComplete="name"
                        value={name}
                        maxLength={60}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label>
                      {t('Pickup time', 'పికప్ సమయం')} (IST)
                      <select value={available ? slot : ''} onChange={(e) => setSlot(e.target.value)}>
                        <option value="">{t('Choose a time', 'సమయం ఎంచుకోండి')}</option>
                        {data?.slots.map((s) => (
                          <option key={s} value={s}>
                            {slotLabel(s, te)}
                          </option>
                        ))}
                      </select>
                    </label>
                    {!data?.slots.length && <p>{t('No pickup slots available', 'పికప్ సమయాలు లేవు')}</p>}
                    {canRedeem && (
                      <label className="reward">
                        <input
                          type="checkbox"
                          checked={redeem}
                          onChange={(e) => setRedeem(e.target.checked)}
                        />
                        {t('Use stamps for', 'స్టాంపులతో బహుమతి')} {data.reward}
                      </label>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="segmented">
                      {[false, true].map((b) => (
                        <button
                          key={String(b)}
                          aria-pressed={b === wholesale}
                          onClick={() => setWholesale(b)}
                        >
                          {t(b ? 'Wholesale' : 'Retail')}
                        </button>
                      ))}
                    </div>
                    <ul aria-label={t('Items for enquiry', 'ఉత్పత్తులు')}>
                      {entries.map(({ id, name, unit, image }) => {
                        const step = unit === 'kg' ? weightStep : 1;
                        const price = rates[baseId(id)];
                        return (
                          <li key={id}>
                            <div className="item-picture">
                              <img src={imageUrl(image)} alt="" width={76} height={76} />
                              {id === 'eggs' && (
                                <span className="egg-tray" key={quantities[id]} aria-hidden="true">
                                  <i />
                                  <i />
                                  <i />
                                  <i />
                                </span>
                              )}
                            </div>
                            <div className="basket-line">
                              {unit === 'kg' ? (
                                <select
                                  className="basket-option"
                                  aria-label={t('Change cut for ' + name, t(name) + ' మార్చండి')}
                                  value={id}
                                  onChange={(e) => customize(id, e.target.value)}
                                >
                                  {items
                                    .filter((i) => i.unit === 'kg')
                                    .map((i) => (
                                      <option
                                        key={i.id}
                                        value={i.id}
                                        disabled={
                                          i.id !== id && (quantities[i.id] || 0) + quantities[id] > 1000
                                        }
                                      >
                                        {t(i.name).replace('Boneless chicken ·', 'Boneless ·')}
                                      </option>
                                    ))}
                                </select>
                              ) : (
                                <strong>{t(name)}</strong>
                              )}
                              {price && <small>{rupees(price * quantities[id])}</small>}
                              <div className="qty">
                                <button
                                  type="button"
                                  aria-label={t('Decrease ' + name, t(name) + ' తగ్గించండి')}
                                  disabled={quantities[id] <= step}
                                  onClick={() => change(id, -step)}
                                >
                                  <Minus size={16} />
                                </button>
                                <output key={quantities[id]}>{formatAmount(quantities[id], unit)}</output>
                                <button
                                  type="button"
                                  aria-label={t('Increase ' + name, t(name) + ' పెంచండి')}
                                  disabled={quantities[id] >= 1000}
                                  onClick={() => change(id, step)}
                                >
                                  <Plus size={16} />
                                </button>
                              </div>
                            </div>
                            <button
                              className="remove-item"
                              type="button"
                              aria-label={t('Remove ' + name, t(name) + ' తొలగించండి')}
                              onClick={() => change(id, -quantities[id])}
                            >
                              <Trash2 size={17} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
                <label>
                  {t('Note for the shop', 'దుకాణానికి సూచనలు')}
                  <textarea
                    rows={2}
                    maxLength={300}
                    placeholder={t('Pickup time or special requests', 'సమయం లేదా ప్రత్యేక సూచనలు')}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                  />
                </label>
              </div>
              <div className="basket-actions">
                {error && <p role="alert">{error}</p>}
                <p>
                  {estimate === null
                    ? t(
                        'Confirm prices and availability with the shop before ordering.',
                        'ధరలు, లభ్యత దుకాణంలో నిర్ధారించుకోండి.',
                      )
                    : t('Estimated total', 'అంచనా మొత్తం') + ' · ' + rupees(estimate)}
                </p>
                {booking ? (
                  <>
                    <button
                      className="cta primary"
                      disabled={!available || !name.trim() || pending}
                      onClick={book}
                    >
                      {t('Request pickup', 'పికప్ అభ్యర్థించండి')}
                    </button>
                    <button onClick={() => setBooking(false)}>{t('Back to basket', 'బాస్కెట్‌కు')}</button>
                  </>
                ) : (
                  <>
                    {online && !!data?.slots.length && (
                      <button
                        className="cta primary"
                        onClick={() => {
                          refresh();
                          setBooking(true);
                        }}
                      >
                        <CalendarDays size={19} />
                        {t('Choose pickup time', 'పికప్ సమయం')}
                      </button>
                    )}
                    <a
                      className="cta outline"
                      href={whatsappLink + '?text=' + encodeURIComponent(text)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaWhatsapp size={21} /> {t('Ask on WhatsApp', 'వాట్సాప్‌లో అడగండి')}
                    </a>
                    <button type="button" onClick={close}>
                      {t('Continue browsing', 'ఇంకా చూడండి')}
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </BasketContext.Provider>
  );
}
