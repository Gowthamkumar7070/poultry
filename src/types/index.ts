export type RateKey = 'farmRate' | 'liveBirdRate' | 'dressedChicken' | 'skinlessChicken' | 'eggsRate';

export interface RateItem {
  key: RateKey;
  label: string;
  unit: 'kg' | 'tray' | 'piece';
  value: number;
  previousValue?: number;
  icon: string;
}

export interface DailyRates {
  id: string;
  date: string;
  updatedAt: string;
  source: 'manual' | 'whatsapp-parser' | 'seed';
  rates: Record<RateKey, number>;
}

export interface RateHistoryPoint {
  date: string;
  farmRate: number;
  liveBirdRate: number;
  dressedChicken: number;
  skinlessChicken: number;
  eggsRate: number;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  availability: 'Available Today' | 'Limited Stock' | 'Pre-order';
  priceKey?: RateKey;
  tags: string[];
}

export interface GalleryImage {
  id: string;
  src: string;
  fullSize?: string;
  original?: string;
  title: string;
  category: 'Farm' | 'Products' | 'Store' | 'Eggs';
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface BusinessInfo {
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  email: string;
  mapEmbedUrl: string;
}

export interface AdminUser {
  email: string;
  role: 'owner' | 'manager';
}
