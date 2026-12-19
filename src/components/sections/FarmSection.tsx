import { FarmTour } from '@/scene/FarmTour';
import { Footprints } from '@/scene/Footprints';
import { useShop } from '@/shop/useShop';
import { ArrowRight, Droplets, Egg, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { FarmStory } from './FarmStory';

const standards = [
  {
    title: 'Daily Freshness',
    text: 'Fresh poultry and eggs at the counter each day.',
    icon: Egg,
  },
  {
    title: 'Clean Handling',
    text: 'We clean and pack each cut with care.',
    icon: Droplets,
  },
  {
    title: 'Flock Care',
    text: 'We check the health and growth of our birds.',
    icon: ShieldCheck,
  },
  {
    title: 'Order Pickup',
    text: 'Choose a collection time with our team.',
    icon: Truck,
  },
];

export function FarmSection({ compact = false }: { compact?: boolean }) {
  const { t } = useShop();
  return (
    <section id="farm" className="section farm-section" data-section="/poultry-farm">
      <Footprints />
      <div className="shell">
        <div className="split farm-layout">
          <Reveal>
            <FarmStory />
          </Reveal>
          <div>
            <SectionHeader
              eyebrow={t('Poultry Farm')}
              title={
                <>
                  {t('From Our Farm', 'మా ఫారం నుంచి')}
                  <br />
                  {t('to', 'మీ')} <em>{t('Your Kitchen', 'వంటింటికి')}</em>
                </>
              }
              align="left"
            />
            <Reveal className="feature-grid">
              {standards.map(({ title, text, icon: Icon }) => (
                <article key={title} className="feature-card">
                  <Icon size={25} />
                  <div>
                    <h3>{t(title)}</h3>
                    <p>{t(text)}</p>
                  </div>
                </article>
              ))}
            </Reveal>
            {compact && (
              <Link className="cta primary" to="/poultry-farm">
                {t('Visit Our Farm', 'మా ఫారం చూడండి')} <ArrowRight size={17} />
              </Link>
            )}
          </div>
        </div>

        <div className="process">
          <h2>{t('How your order comes together', 'మీ ఆర్డర్ సిద్ధమయ్యే విధానం')}</h2>
          <FarmTour />
        </div>
      </div>
    </section>
  );
}
