import { useLocation } from 'react-router-dom';
import { SEO } from '@/components/ui/SEO';
import { ProductsSection } from '@/components/sections/ProductsSection';

export function ProductsPage() {
  const { key } = useLocation();
  return (
    <>
      <SEO title="Poultry Products" path="/products" />
      <ProductsSection key={key} />
    </>
  );
}
