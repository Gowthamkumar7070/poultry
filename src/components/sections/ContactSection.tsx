import { useShop } from '@/shop/useShop';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useSearchParams } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { businessInfo, googleMapsLocation, phoneLink, whatsappLink } from '@/data/business';
import { cuts } from '@/data/cuts';
import { products } from '@/data/products';

export function ContactSection() {
  const { t, te } = useShop();
  const [search] = useSearchParams();
  const product = products.find((item) => item.id === search.get('product'));
  const cut = product?.id === 'boneless' && cuts.find((item) => item.id === search.get('cut'));
  const itemName = cut ? `boneless chicken cut into ${cut.id}` : product?.name;
  const [preparedLink, setPreparedLink] = useState('');
  const [draft, setDraft] = useState<string | null>(null);

  const sendLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (preparedLink) {
      sendLink.current?.focus({ preventScroll: true });
      sendLink.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [preparedLink]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const phone = String(data.get('phone')).trim();
    const message = String(data.get('message')).trim();
    const text = te
      ? `నమస్తే విజేత, నా పేరు ${name}.\nఫోన్ ${phone}\n\n${message}`
      : `Hello Vijetha Poultry Center, I'm ${name}.\nPhone: ${phone}\n\n${message}`;
    setPreparedLink(`${whatsappLink}?text=${encodeURIComponent(text)}`);
  }

  return (
    <section id="contact" className="section contact-section" data-section="/contact">
      <div className="shell">
        <SectionHeader
          eyebrow={t('Contact Us', 'సంప్రదించండి')}
          title={
            <>
              {t('Let’s Talk', 'మాతో')} <em>{t('Poultry', 'మాట్లాడండి')}</em>
            </>
          }
          description={t(
            'Call, message us or tell us what you need for your next order.',
            'ఆర్డర్ కోసం కాల్ చేయండి లేదా సందేశం పంపండి.',
          )}
          align="left"
        />
        <div className={product ? 'contact-layout product-enquiry' : 'contact-layout'}>
          <Reveal className="contact-details">
            <div className="contact-grid">
              <a className="contact-card" href={phoneLink}>
                <span className="icon-tile tone-0">
                  <Phone size={20} />
                </span>
                <strong>{t('Phone', 'ఫోన్')}</strong>
                <span>{businessInfo.phone}</span>
              </a>
              <a className="contact-card" href={whatsappLink} target="_blank" rel="noreferrer">
                <span className="icon-tile tone-2">
                  <FaWhatsapp size={20} />
                </span>
                <strong>WhatsApp</strong>
                <span>{t('Message the shop', 'సందేశం పంపండి')}</span>
              </a>
              <a className="contact-card" href={googleMapsLocation} target="_blank" rel="noreferrer">
                <span className="icon-tile tone-1">
                  <MapPin size={20} />
                </span>
                <strong>{t('Store Location', 'దుకాణం చిరునామా')}</strong>
                <span>{businessInfo.address || t('Get directions on Google Maps')}</span>
              </a>
              <div className="contact-card">
                <span className="icon-tile tone-3">
                  <Clock size={20} />
                </span>
                <strong>{t('Business Hours', 'పని వేళలు')}</strong>
                <span>{t(businessInfo.hours)}</span>
              </div>
            </div>
            {businessInfo.mapEmbedUrl && (
              <iframe
                src={businessInfo.mapEmbedUrl}
                loading="lazy"
                title="Vijetha Poultry Center on Google Maps"
              />
            )}
          </Reveal>
          <Reveal>
            <form className="enquiry" id="enquiry" onSubmit={submit} onChange={() => setPreparedLink('')}>
              <h3>
                {product
                  ? t(`Enquire about ${itemName}`, `${cut ? t(cut.label) : t(product.name)} గురించి`)
                  : t('Send an Enquiry', 'వివరాలు అడగండి')}
              </h3>
              <p>
                {t(
                  'Prepare your message here, then send it in WhatsApp.',
                  'ఇక్కడ సందేశం రాసి వాట్సాప్‌లో పంపండి.',
                )}
              </p>
              <div className="form-row">
                <label>
                  {t('Your name', 'మీ పేరు')}
                  <input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={100} />
                </label>
                <label>
                  {t('Phone number', 'ఫోన్ నంబరు')}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    pattern={String.raw`\+?[0-9](?:[ \-]?[0-9]){7,14}`}
                    title="Enter a phone number with 8 to 15 digits."
                  />
                </label>
              </div>
              <label>
                {t('What do you need?', 'మీకు ఏమి కావాలి?')}
                <textarea
                  name="message"
                  rows={4}
                  required
                  maxLength={500}
                  value={
                    draft ??
                    (product
                      ? t(
                          `I’d like to enquire about ${itemName}.`,
                          `${cut ? t(cut.label) : t(product.name)} గురించి వివరాలు కావాలి.`,
                        )
                      : '')
                  }
                  onChange={(e) => setDraft(e.target.value)}
                  onInput={(event) =>
                    event.currentTarget.setCustomValidity(
                      event.currentTarget.value.trim() ? '' : 'Enter a message for the shop.',
                    )
                  }
                />
              </label>
              {preparedLink ? (
                <a className="cta green" href={preparedLink} ref={sendLink} target="_blank" rel="noreferrer">
                  <FaWhatsapp size={18} /> {t('Open WhatsApp to send', 'వాట్సాప్‌లో పంపండి')}{' '}
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <button className="cta primary" type="submit">
                  <FaWhatsapp size={18} /> {t('Prepare WhatsApp Enquiry', 'వాట్సాప్ సందేశం సిద్ధం చేయండి')}
                </button>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
