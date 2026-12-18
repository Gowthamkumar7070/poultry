import { useShop } from '@/shop/useShop';
import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone, ShoppingBasket, X } from 'lucide-react';
import { UtilityBar } from '@/shop/UtilityBar';
import { Brand } from '@/components/ui/Brand';
import { navLinks, phoneLink } from '@/data/business';
import { useBasket } from '@/hooks/useBasket';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export function Navbar({ active }: { active: string }) {
  const { t } = useShop();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const basket = useBasket();
  const count = Object.keys(basket.quantities).length;
  const scrolled = useScrollPosition();
  const menuButton = useRef<HTMLButtonElement>(null);

  const links = navLinks.map(({ href, label }) => (
    <Link
      key={href}
      to={href}
      aria-current={active === href ? (pathname === href ? 'page' : 'location') : undefined}
      onClick={() => setOpen(false)}
    >
      {t(label)}
      <ArrowUpRight size={17} />
    </Link>
  ));

  return (
    <header
      className={`site-header ${scrolled ? 'scrolled' : ''}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <UtilityBar />
      <div className="shell header-inner">
        <Link to="/" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label={t('Main navigation', 'ప్రధాన మెనూ')}>
          {links}
        </nav>
        <button
          className="basket-toggle"
          type="button"
          onClick={() => {
            setOpen(false);
            basket.open();
          }}
          aria-label={t(
            `Open basket, ${count} product${count === 1 ? '' : 's'}`,
            `బాస్కెట్ చూడండి, ${count} ఉత్పత్తులు`,
          )}
          aria-haspopup="dialog"
        >
          <ShoppingBasket size={21} />
          {count > 0 && <span key={count}>{count}</span>}
        </button>
        <a className="header-call cta primary" aria-label={t('Call the Shop')} href={phoneLink}>
          <Phone size={17} />
          <span>{t('Call the Shop')}</span>
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? t('Close navigation', 'మెనూ మూసివేయండి') : t('Open navigation', 'మెనూ తెరవండి')}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && <div className="menu-backdrop" onClick={() => setOpen(false)} />}
      <div id="mobile-navigation" className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <nav className="shell" aria-label={t('Mobile menu', 'మెనూ')}>
          {links}
        </nav>
      </div>
    </header>
  );
}
