import { useShop } from '@/shop/useShop';
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { Brand } from '@/components/ui/Brand';
import {
  navLinks,
  businessInfo,
  googleListing,
  googleMapsLocation,
  phoneLink,
  whatsappLink,
} from '@/data/business';
import { products } from '@/data/products';

export function Footer() {
  const { t } = useShop();
  const { pathname } = useLocation();
  const showContact = !['/', '/contact'].includes(pathname);
  return (
    <>
      {showContact && (
        <aside className="banner">
          <div className="shell banner-inner">
            <h2>{t('Planning an order?', 'ఆర్డర్ చేయాలనుకుంటున్నారా?')}</h2>
            <div className="banner-links">
              <a href={phoneLink}>
                <Phone size={18} />
                {businessInfo.phone}
              </a>
              <Link to="/contact" className="cta primary">
                {t('Contact the Shop', 'సంప్రదించండి')} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </aside>
      )}
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <Link to="/">
                <Brand />
              </Link>
              <p>{t('Live chicken, fresh cuts and eggs for homes, restaurants and wholesale customers.')}</p>
              <a
                className="footer-social"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Message Vijetha on WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
            <div>
              <h2>{t('Quick Links', 'లింకులు')}</h2>
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href}>
                  {t(link.label)}
                </Link>
              ))}
            </div>
            <div>
              <h2>{t('Our Products', 'మా ఉత్పత్తులు')}</h2>
              {products.map((product) => (
                <Link key={product.id} to={`/products#${product.id}`}>
                  {t(product.name)}
                </Link>
              ))}
            </div>
            <div>
              <h2>{t('Contact Information', 'సంప్రదించండి')}</h2>
              <a href={phoneLink}>
                <Phone size={15} /> {businessInfo.phone}
              </a>
              <a href={googleMapsLocation} target="_blank" rel="noreferrer">
                <MapPin size={15} /> {businessInfo.address || t('Get directions on Google Maps')}
              </a>
              <p>
                <Clock size={15} /> {t(businessInfo.hours)}
              </p>
              <a href={googleListing} target="_blank" rel="noreferrer" className="google-link">
                {t('Shop on Google', 'గూగుల్‌లో దుకాణం')} <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="copyright">
            © {new Date().getFullYear()}{' '}
            {t('Vijetha Poultry Center. All rights reserved.', 'విజేత పౌల్ట్రీ సెంటర్. అన్ని హక్కులు మావే.')}{' '}
            <Link to="/owner">{t('Shop owner', 'యజమాని')}</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
