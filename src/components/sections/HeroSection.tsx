import { ArrowUpRight, BadgeCheck, House, Phone, ShieldCheck, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingFeathers } from '@/components/ui/FloatingFeathers';
import { imageUrl } from '@/utils/imageUrl';

const qualities = [
  { title: 'Farm Fresh', icon: House },
  { title: 'Hygienic Process', icon: ShieldCheck },
  { title: 'Best Quality', icon: BadgeCheck },
];

export function HeroSection() {
  return (
    <section id="home" className="hero" data-section="/">
      <FloatingFeathers />
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Premium Quality Poultry</p>
          <h1><span>Fresh</span> <em>Poultry</em><br />Every Day</h1>
          <p className="hero-description">Fresh live chicken, quality meat and eggs for households, restaurants and wholesale customers.</p>
          <div className="actions hero-actions">
            <Link className="cta blue" to="/products"><ShoppingBasket size={18} /> Explore Products <ArrowUpRight size={16} /></Link>
            <Link className="cta red" to="/contact"><Phone size={17} /> Contact Us</Link>
          </div>
          <ul className="hero-qualities">
            {qualities.map(({ icon: Icon, title }) => <li key={title}><Icon size={20} />{title}</li>)}
          </ul>
        </div>
      </div>
      <div className="hero-visual">
        <img
          src={imageUrl('/images/hero-white-hen.webp')}
          srcSet={`${imageUrl('/images/hero-white-hen-small.webp')} 760w, ${imageUrl('/images/hero-white-hen.webp')} 1448w`}
          sizes="(max-width: 650px) 100vw, 51vw"
          width="1448"
          height="1086"
          alt="A white hen with a red comb standing in a sunlit poultry barn"
          fetchPriority="high"
        />
        <svg className="hero-curve" viewBox="0 0 180 550" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#071c46" d="M0 0h124C154 190 12 412 178 550H0z" />
          <path fill="#0643b5" d="M0 0h106C132 197-1 414 157 550H0z" />
          <path fill="#ed1c24" d="M0 0h98C129 160 20 286 39 415 18 310 82 133 82 0z" />
          <path fill="#f3f7fc" d="M0 0h80C110 177-27 411 131 550H0z" />
        </svg>
      </div>
    </section>
  );
}
