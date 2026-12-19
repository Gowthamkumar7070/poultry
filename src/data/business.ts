import { BusinessInfo } from '@/types';

export const businessInfo: BusinessInfo = {
  name: import.meta.env.VITE_BUSINESS_NAME || 'Vijetha Poultry Center',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+91 80967 39826',
  whatsapp: import.meta.env.VITE_BUSINESS_WHATSAPP || '918096739826',
  address: import.meta.env.VITE_BUSINESS_ADDRESS || '33-6-49, Beside Gokul Theatre, Nerella Koneru, Allipuram, Visakhapatnam, Andhra Pradesh 530004',
  hours: 'Open daily · 6:00 AM – 9:30 PM',
  email: 'hello@premium-poultry.com',
  mapEmbedUrl:
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Poultry Farm', href: '/poultry-farm' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const googleListing = 'https://share.google/QfytO7yG5bsiQrarq';
export const googleMapsLocation = 'https://share.google/w2SdURiNvUY7n9ABS';
export const phoneLink = `tel:${businessInfo.phone.replace(/[^+\d]/g, '')}`;
export const whatsappLink = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, '')}`;
