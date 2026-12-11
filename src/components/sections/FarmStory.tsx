import { imageUrl } from '@/utils/imageUrl';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { file: 'flock.webp', label: 'The flock', alt: 'White chickens gathered around farm feeders' },
  { file: 'whole.webp', label: 'At the counter', alt: 'A dressed whole chicken on a plate' },
  { file: 'eggs.webp', label: 'Eggs by the tray', alt: 'A tray of brown and white eggs' },
];

export function FarmStory() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const host = root.current!;
    const track = host.querySelector<HTMLElement>('.farm-film')!;
    const media = gsap.matchMedia();
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      host.classList.add('cinematic');
      gsap.to(track, {
        x: () => host.clientWidth - track.scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: host, start: 'top 96px', end: () => '+=' + host.clientWidth,
          scrub: 0.35, pin: true, invalidateOnRefresh: true,
        },
      });
      return () => host.classList.remove('cinematic');
    });
    media.add('(max-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      track.querySelectorAll('figure').forEach(scene => gsap.from(scene, {
        y: 24, opacity: 0.72, duration: 0.5,
        scrollTrigger: { trigger: scene, start: 'top 95%', once: true },
      }));
    });
    return () => media.revert();
  }, []);
  return <div ref={root} className="farm-stage"><div className="farm-film">{scenes.map(scene =>
    <figure key={scene.file}><img src={imageUrl(`/images/${scene.file}`)} alt={scene.alt} loading="lazy"/><figcaption>{scene.label}</figcaption></figure>
  )}</div></div>;
}
