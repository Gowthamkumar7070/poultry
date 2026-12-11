import { useEffect, useRef } from 'react';

export function RunningFlock() {
  const flock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    let pause = 0;
    function update() {
      frame = 0;
      const height = document.documentElement.scrollHeight - innerHeight;
      flock.current?.style.setProperty('--travel', String(height > 0 ? scrollY / height : 0));
      flock.current?.classList.toggle('moving', scrollY > 30);
      clearTimeout(pause);
      pause = window.setTimeout(() => flock.current?.classList.remove('moving'), 350);
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(update); }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); clearTimeout(pause); };
  }, []);
  return <div ref={flock} className="running-flock" aria-hidden="true"><i/><i/></div>;
}
