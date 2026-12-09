import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { products } from '@/data/products';
import { locales } from '@/i18n/request';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.websiteDomain;
  const staticPages = ['', '/products', '/about', '/wholesale', '/gallery', '/our-process', '/contact', '/privacy'];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Generate localized static page entries
  locales.forEach((locale) => {
    staticPages.forEach((page) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : page === '/products' || page === '/wholesale' ? 0.9 : 0.7,
      });
    });

    // Generate product detail entries
    products.forEach((product) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/products/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });
  });

  return sitemapEntries;
}
