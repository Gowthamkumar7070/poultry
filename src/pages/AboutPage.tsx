import { SEO } from '@/components/ui/SEO';
import { AboutSection, WhyChooseUs } from '@/components/sections/AboutSection';

export function AboutPage() {
  return (
    <>
      <SEO title="About" path="/about" />
      <AboutSection />
      <WhyChooseUs />
    </>
  );
}
