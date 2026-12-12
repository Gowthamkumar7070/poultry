import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Brand } from '@/components/ui/Brand';
import { imageUrl } from '@/utils/imageUrl';
import { navLinks, businessInfo, googleListing, googleMapsLocation, phoneLink, whatsappLink } from '@/data/business';
import { products } from '@/data/products';

export function Footer() {
  return (
    <>
      <aside className="banner">
        <div className="shell banner-inner">
          <span className="banner-phone"><Phone size={30} /></span>
          <div><p>Need Fresh Poultry?</p><h2>We Serve Quality!</h2></div>
          <div className="banner-links">
            <a href={phoneLink}><Phone size={16} />{businessInfo.phone}</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer"><FaWhatsapp size={18} /> WhatsApp</a>
          </div>
          <Link to="/contact" className="cta white">Contact Us Now <ArrowRight size={17} /></Link>
          <img className="banner-hen" src={imageUrl('/images/white-hen.svg')} alt="" loading="lazy" />
        </div>
      </aside>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <Link to="/"><Brand /></Link>
              <p>Live chicken, fresh cuts and eggs for households, restaurants and wholesale customers.</p>
              <a className="footer-social" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Message Vijetha on WhatsApp"><FaWhatsapp size={18} /></a>
            </div>
            <div>
              <h2>Quick Links</h2>
              {navLinks.map((link) => <Link key={link.href} to={link.href}>{link.label}</Link>)}
            </div>
            <div>
              <h2>Our Products</h2>
              {products.map((product) => <Link key={product.id} to={`/products#${product.id}`}>{product.name}</Link>)}
            </div>
            <div>
              <h2>Contact Information</h2>
              <a href={phoneLink}><Phone size={15} /> {businessInfo.phone}</a>
              <a href={googleMapsLocation} target="_blank" rel="noreferrer"><MapPin size={15} /> {businessInfo.address || 'Get directions on Google Maps'}</a>
              <p><Clock size={15} /> {businessInfo.hours}</p>
              <a href={googleListing} target="_blank" rel="noreferrer" className="google-link">Shop on Google <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="copyright">© {new Date().getFullYear()} Vijetha Poultry Center. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}
