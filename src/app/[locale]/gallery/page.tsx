import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Images } from 'lucide-react';
import { galleryItems } from '@/data/products';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { siteConfig } from '@/config/site';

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
    title: isMr ? 'फार्म छायाचित्रे व गॅलरी' : 'Farm Photo Gallery',
    description: isMr
      ? 'आमच्या शेतातील निरोगी गोधन, हिरवेगार कुरण आणि पारंपरिक उत्पादन प्रक्रियेची छायाचित्रे.'
      : 'Explore authentic photographs of our farm, healthy dairy cattle, and traditional dairy crafting in Maharashtra.',
  };
}

export default async function GalleryPage(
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

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block mb-2">
            {isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight">
            {isMr ? 'आमच्या फार्मची छायाचित्रे' : 'Farm Photo Gallery'}
          </h1>
          <p className="mt-3 text-base text-farmGreen-800 font-sans">
            {isMr
              ? 'आमच्या गोठ्यातील वातावरण, निरोगी जनावरे आणि उत्पादन प्रक्रियेची खरी क्षणचित्रे.'
              : 'Authentic glimpses of our farm environment, healthy cattle, and traditional dairy preparation.'}
          </p>
        </div>

        {/* Gallery Grid with Category Filters & Lightbox */}
        <GalleryGrid items={galleryItems} locale={locale} />

      </div>
    </div>
  );
}
