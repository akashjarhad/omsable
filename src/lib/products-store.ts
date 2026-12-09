import fs from 'fs';
import path from 'path';
import { Product } from '@/types';
import seedProducts from '@/data/products.json';
import { getDataKV } from './cloudflare-kv';

/**
 * Product catalogue persistence.
 *
 * Storage resolution order (per operation):
 *   1. Cloudflare KV (binding `OMSABLE_DATA`) — durable in production on Workers.
 *   2. Local filesystem (src/data/products.json) — used during Node dev/build.
 *   3. Bundled seed import — always available, including on Workers with no KV.
 *
 * All functions are async because KV access is async.
 */

const KV_KEY = 'products';
const dataFilePath = path.join(process.cwd(), 'src', 'data', 'products.json');

/** Deep clone of the bundled seed so callers can never mutate the import. */
function seed(): Product[] {
  return JSON.parse(JSON.stringify(seedProducts)) as Product[];
}

function readFs(): Product[] | null {
  try {
    if (fs.existsSync(dataFilePath)) {
      return JSON.parse(fs.readFileSync(dataFilePath, 'utf8')) as Product[];
    }
  } catch (error) {
    console.error('Failed to read products.json:', error);
  }
  return null;
}

function writeFs(products: Product[]): boolean {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Failed to write products.json:', error);
    return false;
  }
}

async function readAll(): Promise<Product[]> {
  const kv = await getDataKV();
  if (kv) {
    const raw = await kv.get(KV_KEY);
    if (raw) {
      try {
        return JSON.parse(raw) as Product[];
      } catch (error) {
        console.error('Failed to parse products from KV:', error);
      }
    }
    // First run on Workers: seed KV from the filesystem copy or bundled seed.
    const initial = readFs() ?? seed();
    await kv.put(KV_KEY, JSON.stringify(initial));
    return initial;
  }
  return readFs() ?? seed();
}

async function writeAll(products: Product[]): Promise<boolean> {
  const kv = await getDataKV();
  if (kv) {
    await kv.put(KV_KEY, JSON.stringify(products));
    return true;
  }
  return writeFs(products);
}

export async function getAllProducts(): Promise<Product[]> {
  return readAll();
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await readAll();
  return products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await readAll();
  return products.find((p) => p.id === id);
}

export async function addProduct(
  data: Omit<Product, 'id' | 'slug'> & { slug?: string }
): Promise<Product> {
  const products = await readAll();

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
  await writeAll(products);
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const products = await readAll();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated: Product = {
    ...existing,
    ...updates,
    id: existing.id, // ID must remain unchanged
  };

  products[index] = updated;
  await writeAll(products);
  return updated;
}

export async function toggleProductAvailability(id: string): Promise<Product | null> {
  const products = await readAll();
  const product = products.find((p) => p.id === id);
  if (!product) return null;

  product.available = !product.available;
  await writeAll(products);
  return product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await readAll();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;

  return writeAll(filtered);
}
