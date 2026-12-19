import { ProductPreview } from '@/components/ui/ProductPreview';
import { Viewer } from '@/scene/Viewer';
import { CutScale } from '@/shop/CutScale';
import { Calculator } from '@/shop/Calculator';
import { currentPrices, rupees, unitOf } from '@/shop/model';
import { useShop } from '@/shop/useShop';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '@/utils/imageUrl';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { useBasket } from '@/hooks/useBasket';
import { CutGuide } from './CutGuide';
import { products } from '@/data/products';

const featuredIds = ['live-chicken', 'whole-chicken', 'curry-cut', 'eggs'];
const filters = ['All', 'Live', 'Whole', 'Cuts', 'Eggs'];

function category(id: string) {
  if (id === 'live-chicken') return 'Live';
  if (id === 'whole-chicken') return 'Whole';
  if (id === 'eggs') return 'Eggs';
  return 'Cuts';
}

export function ProductsSection({ featured = false }: { featured?: boolean }) {
  const { t, data, online } = useShop();
  const basket = useBasket();
  const [preview, setPreview] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');
  const selection = products.filter(({ id }) =>
    featured ? featuredIds.includes(id) : filter === 'All' || category(id) === filter,
  );

  return (
    <section id="products" className="section products-section" data-section="/products">
      <div className="shell">
        <div className="section-toolbar">
          <SectionHeader
            eyebrow={t('At the counter', 'మా దుకాణంలో')}
            title={
              <>
                {t('Our', 'మా')} <em>{t('Products')}</em>
              </>
            }
            align="left"
            description={
              featured
                ? undefined
                : t(
                    'Choose a product to ask the shop about today’s price and availability.',
                    'ధర, లభ్యత తెలుసుకోవడానికి ఉత్పత్తిని ఎంచుకోండి.',
                  )
            }
          />
          {featured && (
            <Link className="text-link" to="/products">
              {t('View All Products', 'అన్నీ చూడండి')} <ArrowRight size={19} />
            </Link>
          )}
        </div>
        <CutScale />
        <Calculator />
        {!featured && (
          <div className="filters" role="group" aria-label={t('Filter products', 'ఉత్పత్తులు ఎంచుకోండి')}>
            {filters.map((name) => (
              <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {t(name)}
              </button>
            ))}
          </div>
        )}
        <Reveal className="product-grid" key={filter}>
          {selection.map((product, index) => (
            <article key={product.id} id={featured ? undefined : product.id} className="product-card">
              <div className="product-photo">
                <Viewer
                  compact
                  model={product.id === 'live-chicken' ? 'hen' : product.id}
                  label={t('View ' + product.name + ' in 3D', t(product.name) + ' 3D')}
                />
                <button
                  className="inspect"
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={t('View details for ' + product.name, t(product.name) + ' వివరాలు')}
                  onClick={() => setPreview(index)}
                >
                  <img src={imageUrl(product.image)} alt={t(product.name)} loading="lazy" decoding="async" />
                  <Maximize2 size={28} aria-hidden="true" />
                  {category(product.id) === 'Cuts' && (
                    <span className="dew" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </button>
              </div>
              <div className="product-body">
                <h3>{t(product.name)}</h3>
                <p>{t(product.description)}</p>
                {online &&
                  data &&
                  currentPrices(data.prices) &&
                  data.prices[basket.wholesale ? 'wholesale' : 'retail'][product.id] && (
                    <b className="live-price">
                      {rupees(data.prices[basket.wholesale ? 'wholesale' : 'retail'][product.id])} /{' '}
                      {t(unitOf(product.id))}
                    </b>
                  )}
                <div className="product-actions">
                  <Link
                    className="product-link"
                    to={`/contact?product=${product.id}#enquiry`}
                    aria-label={t(`Enquire about ${product.name}`, `${t(product.name)} గురించి అడగండి`)}
                  >
                    {t('Enquire', 'అడగండి')} <ArrowUpRight size={17} />
                  </Link>
                  <button
                    type="button"
                    className="add-product"
                    aria-label={t(`Add ${product.name} to basket`, `${t(product.name)} బాస్కెట్‌లో వేయండి`)}
                    onClick={(e) => basket.add(product.id, 1, e.currentTarget)}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
        {preview !== null && (
          <ProductPreview list={selection} start={preview} close={() => setPreview(null)} />
        )}
        {(featured || filter === 'All' || filter === 'Cuts') && <CutGuide />}
      </div>
    </section>
  );
}
