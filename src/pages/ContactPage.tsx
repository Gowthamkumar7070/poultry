import { SEO } from '@/components/ui/SEO';
import { ContactSection } from '@/components/sections/ContactSection';

export function ContactPage() {
  return (
    <>
      <SEO title="Contact" path="/contact" />
      <div className="pt-20"><ContactSection /></div>
    </>
  );
}
