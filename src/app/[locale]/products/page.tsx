import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getAllProducts } from '@/lib/products-store';
import { ProductCatalog } from '@/components/products/ProductCatalog';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;

  const {
    locale
  } = params;

  const isMr = locale === 'mr';
  return {
    title: isMr ? 'आमची दुग्ध उत्पादने' : 'Our Dairy Products',
    description: isMr
      ? 'अस्सल देशी गायीचे तूप, धारोष्ण दूध, मलाई पनीर, पांढरे लोणी, दही आणि खवा. आमच्या संपूर्ण उत्पादन श्रेणीची माहिती.'
      : 'Browse our pure Bilona Desi Cow Ghee, fresh milk, malai paneer, traditional curd, and white butter directly from the farm.',
  };
}

export default async function ProductsPage(
  props: {
    params: Promise<{ locale: 'mr' | 'en' }>;
  }
) {
  const params = await props.params;

  const {
    locale
  } = params;

  setRequestLocale(locale);
  const isMr = locale === 'mr';
  const products = await getAllProducts();

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block mb-2">
            {isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight">
            {isMr ? 'आमची संपूर्ण उत्पादन श्रेणी' : 'Our Dairy Product Catalogue'}
          </h1>
          <p className="mt-3 text-base text-farmGreen-800 font-sans">
            {isMr
              ? 'अस्सल देशी दूध, साजूक बिलोना तूप, मलाई पनीर, लोणी आणि इतर पारंपरिक दुग्ध उत्पादने थेट शेतातून.'
              : 'Pure Desi cow milk, golden Bilona ghee, soft malai paneer, fresh white butter, and traditional curd crafted fresh daily.'}
          </p>
        </div>

        {/* Product Catalog with Categories & Filters wrapped in Suspense for SSR/SSG */}
        <Suspense fallback={
          <div className="text-center py-16 text-farmGreen-800">
            {isMr ? 'उत्पादने लोड होत आहेत...' : 'Loading products...'}
          </div>
        }>
          <ProductCatalog products={products} locale={locale} />
        </Suspense>

      </div>
    </div>
  );
}
