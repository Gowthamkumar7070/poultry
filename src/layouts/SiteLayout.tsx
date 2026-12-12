import { useActiveSection } from '@/hooks/useActiveSection';
import { useLayoutEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { whatsappLink } from '@/data/business';

export function SiteLayout() {
  const { pathname, search, hash } = useLocation();
  const activeSection = useActiveSection(pathname);
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search, hash, navigationType]);

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>Skip to content</a>
      <Navbar key={pathname} active={activeSection} />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <Footer />
      <MobileBottomNav active={activeSection} />
      <a href={`${whatsappLink}?text=${encodeURIComponent('Hello, I would like to ask about chicken and eggs.')}`} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Message Vijetha on WhatsApp"><FaWhatsapp size={26} /></a>
    </>
  );
}
