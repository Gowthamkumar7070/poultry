import { useLocation } from 'react-router-dom';
import { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  secondary?: boolean;
  align?: 'left' | 'center';
}

export function SectionHeader({ eyebrow, title, description, secondary, align = 'center' }: Props) {
  const { pathname } = useLocation();
  const Heading = pathname === '/' || secondary ? 'h2' : 'h1';
  return (
    <Reveal className={`section-heading heading-${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {description && <p className="section-intro">{description}</p>}
    </Reveal>
  );
}
