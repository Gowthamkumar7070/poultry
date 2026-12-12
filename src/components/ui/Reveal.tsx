import { ReactNode, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 'some' });
  const reduced = useReducedMotion();

  return <div ref={ref} className={className} data-revealed={visible && !reduced ? '' : undefined}>{children}</div>;
}
