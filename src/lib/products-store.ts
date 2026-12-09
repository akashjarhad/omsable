import fs from 'fs';
import path from 'path';
import { Product, ProductCategory, DAIRY_CATEGORIES } from '@/types';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'products.json');

function readRawProducts(): Product[] {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }
    const content = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(content) as Product[];
  } catch (error) {
    console.error('Failed to read products.json:', error);
    return [];
  }
}

function writeRawProducts(products: Product[]): boolean {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Failed to write products.json:', error);
    return false;
  }
}

export function getAllProducts(): Product[] {
  return readRawProducts();
}

export function getProductBySlug(slug: string): Product | undefined {
  const products = readRawProducts();
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  const products = readRawProducts();
  return products.find((p) => p.id === id);
}

export function addProduct(data: Omit<Product, 'id' | 'slug'> & { slug?: string }): Product {
  const products = readRawProducts();
  
  // Generate slug
  const baseSlug = (data.slug || data.nameEn)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  
  let slug = baseSlug;
  let counter = 1;
  while (products.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  const id = `prod-${data.category}-${Date.now()}`;

  const newProduct: Product = {
    ...data,
    id,
    slug,
  };

  products.unshift(newProduct); // Add to beginning
  writeRawProducts(products);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = readRawProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated: Product = {
    ...existing,
    ...updates,
    id: existing.id, // ID must remain unchanged
  };

  products[index] = updated;
  writeRawProducts(products);
  return updated;
}

export function toggleProductAvailability(id: string): Product | null {
  const products = readRawProducts();
  const product = products.find((p) => p.id === id);
  if (!product) return null;

  product.available = !product.available;
  writeRawProducts(products);
  return product;
}

export function deleteProduct(id: string): boolean {
  const products = readRawProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;

  return writeRawProducts(filtered);
}
