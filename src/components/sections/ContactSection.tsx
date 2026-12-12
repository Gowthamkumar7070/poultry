import { FormEvent, useState } from 'react';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useSearchParams } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { businessInfo, googleMapsLocation, phoneLink, whatsappLink } from '@/data/business';
import { products } from '@/data/products';

export function ContactSection() {
  const [search] = useSearchParams();
  const product = products.find((item) => item.id === search.get('product'));
  const [preparedLink, setPreparedLink] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const phone = String(data.get('phone')).trim();
    const message = String(data.get('message')).trim();
    const text = `Hello Vijetha Poultry Center, I'm ${name}.\nPhone: ${phone}\n\n${message}`;
    setPreparedLink(`${whatsappLink}?text=${encodeURIComponent(text)}`);
  }

  return (
    <section id="contact" className="section contact-section" data-section="/contact">
      <div className="shell">
        <SectionHeader eyebrow="Contact Us" title={<>Let’s Talk <em>Poultry</em></>} description="Call, message us or tell us what you need for your next order." align="left" />
        <div className="contact-layout">
          <Reveal className="contact-details">
            <div className="contact-grid">
              <a className="contact-card" href={phoneLink}><span className="icon-tile tone-0"><Phone size={20} /></span><strong>Phone</strong><span>{businessInfo.phone}</span></a>
              <a className="contact-card" href={whatsappLink} target="_blank" rel="noreferrer"><span className="icon-tile tone-2"><FaWhatsapp size={20} /></span><strong>WhatsApp</strong><span>Message the shop</span></a>
              <a className="contact-card" href={googleMapsLocation} target="_blank" rel="noreferrer"><span className="icon-tile tone-1"><MapPin size={20} /></span><strong>Store Location</strong><span>{businessInfo.address || 'Get directions on Google Maps'}</span></a>
              <div className="contact-card"><span className="icon-tile tone-3"><Clock size={20} /></span><strong>Business Hours</strong><span>{businessInfo.hours}</span></div>
            </div>
            <div className="actions"><a href={phoneLink} className="cta blue"><Phone size={17} /> Call Now</a><a href={whatsappLink} className="cta green" target="_blank" rel="noreferrer"><FaWhatsapp size={18} /> WhatsApp</a></div>
            {businessInfo.mapEmbedUrl && <iframe src={businessInfo.mapEmbedUrl} loading="lazy" title="Vijetha Poultry Center on Google Maps" />}
          </Reveal>
          <Reveal>
            <form className="enquiry" onSubmit={submit} onChange={() => setPreparedLink('')}>
              <h3>Send an Enquiry</h3>
              <p>Prepare your message here, then send it in WhatsApp.</p>
              <div className="form-row">
                <label>Your name<input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={100} /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" required pattern={String.raw`\+?[0-9][0-9\s\-]{6,18}[0-9]`} title="Enter a phone number with at least eight digits." /></label>
              </div>
              <label>What do you need?<textarea name="message" rows={4} required maxLength={500} defaultValue={product ? `I’d like to enquire about ${product.name}.` : ''} onInput={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value.trim() ? '' : 'Enter a message for the shop.')} /></label>
              <button className="cta blue" type="submit"><FaWhatsapp size={18} /> Prepare WhatsApp Enquiry</button>
              {preparedLink && <p role="status" className="enquiry-result">Your message is ready. <a href={preparedLink} target="_blank" rel="noreferrer">Open WhatsApp to send <ArrowUpRight size={15} /></a></p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
