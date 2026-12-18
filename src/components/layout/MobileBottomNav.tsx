import { useShop } from '@/shop/useShop';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBasket, Images, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '@/data/business';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const items = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Products', href: '/products', icon: ShoppingBasket },
  { label: 'WhatsApp', href: whatsappLink, icon: FaWhatsapp },
  { label: 'Gallery', href: '/gallery', icon: Images },
  { label: 'Contact', href: '/contact', icon: Phone },
];

export function MobileBottomNav({ active }: { active: string }) {
  const { t } = useShop();
  const { pathname } = useLocation();
  const scrolled = useScrollPosition(360);
  const visible = scrolled || pathname !== '/';

  return (
    <>
      <nav aria-label="Quick navigation" className={`bottom-nav ${visible ? 'is-visible' : ''}`}>
        {items.map(({ label, href, icon: Icon }) =>
          href === whatsappLink ? (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              <Icon size={22} />
              {t(label)}
            </a>
          ) : (
            <Link key={href} to={href} aria-current={active === href ? 'location' : undefined}>
              <Icon size={20} />
              {t(label)}
            </Link>
          ),
        )}
      </nav>
      {visible && (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="floating-whatsapp"
          aria-label="Message Vijetha on WhatsApp"
        >
          <FaWhatsapp size={28} />
        </a>
      )}
    </>
  );
}
