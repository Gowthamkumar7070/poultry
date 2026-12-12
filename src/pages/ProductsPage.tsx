import { SEO } from '@/components/ui/SEO';
import { ProductsSection } from '@/components/sections/ProductsSection';

export function ProductsPage() {
  return (
    <>
      <SEO title="Poultry Products" path="/products" />
      <ProductsSection />
    </>
  );
}
