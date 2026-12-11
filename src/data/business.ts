import { BusinessInfo } from '@/types';

export const businessInfo: BusinessInfo = {
  name: import.meta.env.VITE_BUSINESS_NAME || 'Vijetha Poultry Center',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+91 80967 39826',
  whatsapp: import.meta.env.VITE_BUSINESS_WHATSAPP || '918096739826',
  address: import.meta.env.VITE_BUSINESS_ADDRESS || 'Premium Poultry Farm & Fresh Chicken Store',
  hours: 'Open daily · 6:00 AM – 9:30 PM',
  email: 'hello@premium-poultry.com',
  mapEmbedUrl:
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
    'https://www.google.com/maps?q=chicken%20center&output=embed',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Poultry Farm', href: '/poultry-farm' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
