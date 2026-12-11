import { imageUrl } from '@/utils/imageUrl';
import { SEO } from '@/components/ui/SEO';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function AboutPage() {
  return (
    <>
      <SEO title="About" path="/about" />
      <section className="bg-soft px-4 pb-20 pt-36 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="About" title="Vijetha Poultry Center" description="Chicken and eggs for households, wholesale buyers and special occasions." />
          <div className="mt-8 overflow-hidden rounded-[2.5rem] shadow-premium">
            <img src={imageUrl('/images/shop-banner.jpeg')} alt="Vijetha Poultry Center shop banner" className="h-[520px] w-full object-contain" />
          </div>
        </div>
      </section>
    </>
  );
}
