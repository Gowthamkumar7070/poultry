import { products as seedProducts } from '@/data/products';
import { Product } from '@/types';
import { loadJson, saveJson } from '@/utils/storage';

const PRODUCTS_KEY = 'premium-poultry-products';

export async function listProducts(): Promise<Product[]> {
  return loadJson<Product[]>(PRODUCTS_KEY, seedProducts);
}

export async function saveProduct(product: Product): Promise<Product[]> {
  const products = loadJson<Product[]>(PRODUCTS_KEY, seedProducts);
  const exists = products.some((item) => item.id === product.id);
  const next = exists ? products.map((item) => (item.id === product.id ? product : item)) : [product, ...products];
  saveJson(PRODUCTS_KEY, next);
  return next;
}

export async function deleteProduct(productId: string): Promise<Product[]> {
  const products = loadJson<Product[]>(PRODUCTS_KEY, seedProducts).filter((item) => item.id !== productId);
  saveJson(PRODUCTS_KEY, products);
  return products;
}
