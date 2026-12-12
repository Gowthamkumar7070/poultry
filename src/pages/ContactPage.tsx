import { useLocation } from 'react-router-dom';
import { SEO } from '@/components/ui/SEO';
import { ContactSection } from '@/components/sections/ContactSection';

export function ContactPage() {
  const { search } = useLocation();
  return (
    <>
      <SEO title="Contact" path="/contact" />
      <ContactSection key={search} />
    </>
  );
}
