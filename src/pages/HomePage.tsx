import { AboutSection, WhyChooseUs } from '@/components/sections/AboutSection';
import { SEO } from '@/components/ui/SEO';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { FarmSection } from '@/components/sections/FarmSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ContactSection } from '@/components/sections/ContactSection';

export function HomePage() {
  return (
    <>
      <SEO title="Fresh Poultry Every Day" path="/" />
      <HeroSection />
      <ProductsSection featured />
      <FarmSection />
      <WhyChooseUs />
      <GallerySection compact />
      <AboutSection />
      <ContactSection />
    </>
  );
}
