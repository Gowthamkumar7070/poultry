import { useShop } from '@/shop/useShop';
import { BadgeCheck, Check, Egg, ShoppingBasket, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { imageUrl } from '@/utils/imageUrl';
import { FeaturePhoto } from '@/components/ui/FeaturePhoto';

const commitments = ['Fresh poultry and eggs', 'Careful handling and packing', 'Retail and wholesale orders'];
const highlights = [
  { title: 'Retail and Wholesale', icon: ShoppingBasket },
  { title: 'Fresh Poultry', icon: Egg },
  { title: 'Quality Focused', icon: BadgeCheck },
  { title: 'Reliable Supply', icon: Truck },
];

export function WhyChooseUs() {
  const { t } = useShop();
  return (
    <section className="section trust-section">
      <div className="shell trust-layout">
        <div>
          <SectionHeader
            secondary
            eyebrow={t('Why Choose Us', 'విజేత ఎందుకు')}
            title={
              <>
                {t('Everyday', 'ప్రతి రోజూ')} <em>{t('Quality', 'నాణ్యత')}</em>
              </>
            }
            description={t(
              'For everyday cooking and bulk orders, count on Vijetha for poultry prepared with care.',
              'రోజువారీ వంటలకు, టోకు ఆర్డర్లకు నమ్మకమైన చికెన్ అందిస్తాం.',
            )}
            align="left"
          />
          <ul className="check-list">
            {commitments.map((title) => (
              <li key={title}>
                <Check size={17} />
                {t(title)}
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="editorial-photo trust-photo">
          <img
            src={imageUrl('/images/flock-bright-small.webp')}
            alt="White poultry inside the farm"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="highlight-grid">
          {highlights.map(({ title, icon: Icon }, index) => (
            <article key={title} className="highlight-card">
              <span className={`icon-tile tone-${index}`}>
                <Icon size={22} />
              </span>
              <h3>{t(title)}</h3>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function AboutSection() {
  const { t } = useShop();
  return (
    <section id="about" data-section="/about" className="section about-section">
      <div className="shell split about-layout">
        <div>
          <SectionHeader
            eyebrow={t('About Us', 'మా గురించి')}
            title={
              <>
                {t('Vijetha', 'విజేత')} <em>{t('Poultry Center', 'పౌల్ట్రీ సెంటర్')}</em>
              </>
            }
            align="left"
          />
          <p className="section-intro">
            {t(
              'We supply live chicken, freshly prepared cuts and eggs for family meals, restaurants and gatherings.',
              'ఇళ్లకు, రెస్టారెంట్లకు, వేడుకలకు సజీవ కోళ్లు, తాజా చికెన్ ముక్కలు, గుడ్లు సరఫరా చేస్తాం.',
            )}
          </p>
          <p className="section-intro">
            {t(
              'Whether you need a few cuts or a wholesale order, speak with our shop about the right cut, quantity and pickup time.',
              'మీకు కావలసిన ముక్కలు, పరిమాణం, ఆర్డర్ తీసుకునే సమయం గురించి మాతో మాట్లాడండి.',
            )}
          </p>
          <Link className="cta primary" to="/contact">
            {t('Talk to the Shop', 'మాతో మాట్లాడండి')} <ShoppingBasket size={17} />
          </Link>
        </div>
        <Reveal>
          <FeaturePhoto scene="about" />
        </Reveal>
      </div>
    </section>
  );
}
