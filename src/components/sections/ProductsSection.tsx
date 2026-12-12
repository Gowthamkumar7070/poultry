import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '@/utils/imageUrl';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { products } from '@/data/products';

export function ProductsSection({ featured = false }: { featured?: boolean }) {
  return (
    <section id="products" className="section products-section" data-section="/products">
      <div className="shell">
        <div className="section-toolbar">
          <div className="product-heading">
            <SectionHeader eyebrow="Our Products" title={<>Our Fresh <em>Poultry</em> Products</>} align="left" />
            {featured && <img className="product-hen" src={imageUrl('/images/white-hen.svg')} alt="" width="43" height="40" />}
          </div>
          {featured && <Link className="cta red" to="/products">View All Products <ArrowRight size={17} /></Link>}
        </div>
        <Reveal className="product-grid">
          {products.map((product) => (
            <article key={product.id} id={featured ? undefined : product.id} className="product-card">
              <div className="product-photo">
                <img src={imageUrl(product.image)} alt={product.name} loading="lazy" decoding="async" />
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <Link className="product-arrow" to={`/contact?product=${product.id}`} aria-label={`Enquire about ${product.name}`}><ArrowRight size={18} /></Link>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
