import { imageUrl } from '@/utils/imageUrl';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export function HeroSection() {
  return <section className="market-hero">
    <div className="market-grid">
      <div>
        <p className="market-local" lang="te">విజేత పౌల్ట్రీ సెంటర్</p>
        <h1>Vijetha<br/><em>Poultry</em> Center.</h1>
        <p className="market-desc">Chicken and eggs for your kitchen, your business, and your next celebration.</p>
        <div className="market-links"><Link to="/products">Explore products <FiArrowUpRight/></Link><Link to="/contact">Contact the shop →</Link></div>
      </div>
      <figure className="shop-banner"><img src={imageUrl('/images/shop-banner.jpeg')} width="1280" height="1280" alt="Original Vijetha Poultry Center Telugu banner with chicken, eggs and phone number 80967 39826" fetchPriority="high"/></figure>
    </div>
    <div aria-hidden="true" className="hen-track"><img src={imageUrl('/images/walking-hen.svg')} alt=""/></div>
  </section>;
}
