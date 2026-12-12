import { BadgeCheck, Check, Egg, ShoppingBasket, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { FloatingFeathers } from '@/components/ui/FloatingFeathers';
import { imageUrl } from '@/utils/imageUrl';

const commitments = ['Fresh poultry and eggs', 'Careful handling and packing', 'Retail and wholesale orders'];
const highlights = [
  { title: 'Retail and Wholesale', icon: ShoppingBasket },
  { title: 'Fresh Poultry', icon: Egg },
  { title: 'Quality Focused', icon: BadgeCheck },
  { title: 'Reliable Supply', icon: Truck },
];

export function WhyChooseUs() {
  return (
    <section className="section trust-section">
      <div className="shell trust-layout">
        <div>
          <SectionHeader eyebrow="Why Choose Us" title={<>Quality You Can <em>Trust</em> Every Day</>} description="For everyday cooking and bulk orders, count on Vijetha for poultry prepared with care." align="left" />
          <ul className="check-list">{commitments.map((title) => <li key={title}><Check size={17} />{title}</li>)}</ul>
        </div>
        <Reveal className="editorial-photo trust-photo">
          <img src={imageUrl('/images/farm-chicks-3.webp')} alt="White poultry inside the farm" loading="lazy" decoding="async" />
        </Reveal>
        <Reveal className="highlight-grid">
          {highlights.map(({ title, icon: Icon }, index) => (
            <article key={title} className="highlight-card"><span className={`icon-tile tone-${index}`}><Icon size={22} /></span><h3>{title}</h3></article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" data-section="/about" className="section about-section">
      <FloatingFeathers subtle />
      <div className="shell split about-layout">
        <div>
          <SectionHeader eyebrow="About Us" title={<>Vijetha <em>Poultry Center</em></>} align="left" />
          <p className="section-intro">We supply live chicken, freshly prepared cuts and eggs for family meals, restaurants and gatherings.</p>
          <p className="section-intro">Whether you need a few cuts or a wholesale order, speak with our shop about the right cut, quantity and pickup time.</p>
          <Link className="cta blue" to="/contact">Talk to the Shop <ShoppingBasket size={17} /></Link>
        </div>
        <Reveal>
          <figure className="editorial-photo about-photo">
            <img src={imageUrl('/images/hero-store.webp')} alt="Vijetha Poultry Center storefront with its Telugu sign" loading="lazy" decoding="async" />
            <figcaption>Vijetha Poultry Center</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
