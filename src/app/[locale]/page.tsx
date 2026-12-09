import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { getAllProducts } from '@/lib/products-store';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedProductsSection } from '@/components/home/FeaturedProductsSection';
import { AboutFarmPreview } from '@/components/home/AboutFarmPreview';
import { WhyChooseFarm } from '@/components/home/WhyChooseFarm';
import { WholesaleBanner } from '@/components/home/WholesaleBanner';
import { GalleryPreview } from '@/components/home/GalleryPreview';
import { ContactPreview } from '@/components/home/ContactPreview';

export const dynamic = 'force-dynamic';

export default async function HomePage(
  props: {
    params: Promise<{ locale: 'mr' | 'en' }>;
  }
) {
  const params = await props.params;

  const {
    locale
  } = params;

  setRequestLocale(locale);
  const products = await getAllProducts();

  return (
    <div className="space-y-0">
      <HeroSection locale={locale} />
      <FeaturedProductsSection products={products} locale={locale} />
      <AboutFarmPreview locale={locale} />
      <WhyChooseFarm locale={locale} />
      <WholesaleBanner locale={locale} />
      <GalleryPreview locale={locale} />
      <ContactPreview locale={locale} />
    </div>
  );
}
