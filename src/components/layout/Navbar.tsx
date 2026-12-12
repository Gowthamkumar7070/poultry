import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { Brand } from '@/components/ui/Brand';
import { navLinks, phoneLink } from '@/data/business';

export function Navbar({ active }: { active: string }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const links = navLinks.map(({ href, label }) => (
    <Link key={href} to={href} aria-current={active === href ? pathname === href ? 'page' : 'location' : undefined} onClick={() => setOpen(false)}>{label}</Link>
  ));

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link to="/" onClick={() => setOpen(false)}><Brand /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <a className="header-call" href={phoneLink}><Phone size={16} /> Call the Shop</a>
        <button ref={menuButton} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <nav className="shell" aria-label="Mobile menu">{links}</nav>
      </div>
    </header>
  );
}
