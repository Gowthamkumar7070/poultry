import { SEO } from '@/components/ui/SEO';
import { FarmSection } from '@/components/sections/FarmSection';

export function FarmPage() {
  return (
    <>
      <SEO title="Poultry Farm" path="/poultry-farm" />
      <div className="pt-20"><FarmSection /></div>
    </>
  );
}
