import { SEO } from '@/components/ui/SEO';
import { GallerySection } from '@/components/sections/GallerySection';

export function GalleryPage() {
  return (
    <>
      <SEO title="Gallery" path="/gallery" />
      <GallerySection />
    </>
  );
}
