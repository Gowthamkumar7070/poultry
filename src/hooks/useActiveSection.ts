import { useEffect, useState } from 'react';

export function useActiveSection(pathname: string) {
  const [visibleSection, setVisibleSection] = useState('/');
  useEffect(() => {
    if (pathname !== '/') return;
    const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')].reverse();
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = Math.min(window.innerHeight * 0.42, 280);
        const current = sections.find((section) => section.getBoundingClientRect().top <= line);
        setVisibleSection(current?.dataset.section || '/');
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return pathname === '/' ? visibleSection : pathname;
}
