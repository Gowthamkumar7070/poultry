import { usePointerEffects } from '@/animations/pointer';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLayoutEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { BasketProvider } from '@/components/layout/BasketProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';

export function SiteLayout() {
  usePointerEffects();
  const { pathname, search, hash, key } = useLocation();
  const activeSection = useActiveSection(pathname);
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search, hash, navigationType, key]);

  return (
    <BasketProvider>
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar key={pathname} active={activeSection} />
      <main key={'page' + pathname} id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav active={activeSection} />
    </BasketProvider>
  );
}
