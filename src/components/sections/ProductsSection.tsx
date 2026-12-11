import { imageUrl } from '@/utils/imageUrl';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiShoppingBag } from 'react-icons/fi';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { products } from '@/data/products';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { Button } from '@/components/ui/Button';

export function ProductsSection({ limit }: { limit?: number }) {
  const items = limit ? products.slice(0, limit) : products;

  return (
    <section className="cut-counter py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader eyebrow="Products" title="Fresh cuts for every order" description="Browse whole birds, chicken cuts and eggs." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <motion.article key={product.id} variants={fadeUp} className="group overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-premium transition duration-300 hover:-translate-y-2">
              <div className="cut-photo relative h-72 overflow-hidden bg-soft">
                <img src={imageUrl(product.image)} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-royal backdrop-blur-xl">{product.availability}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-black text-ink">{product.name}</h3>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal/10 text-royal"><FiShoppingBag /></span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-soft px-3 py-1 text-xs font-bold text-slate-600"><FiCheckCircle /> {tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        {limit && (
          <div className="mt-10 text-center">
            <Button to="/products" variant="primary">Explore All Products</Button>
          </div>
        )}
      </div>
    </section>
  );
}
