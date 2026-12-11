import { businessInfo } from '@/data/business';

export const siteUrl = import.meta.env.VITE_SITE_URL || 'https://your-domain.com';

export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessInfo.name,
    image: `${siteUrl}/images/vijetha-telugu.png`,
    telephone: businessInfo.phone,
    address: businessInfo.address,
    openingHours: 'Mo-Su 06:00-21:30',
    priceRange: '₹₹',
    servesCuisine: 'Poultry, Chicken, Eggs',
    url: siteUrl,
  };
}
