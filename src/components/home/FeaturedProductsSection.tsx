'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRight, Sparkles, Milk, ShieldCheck } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from '@/components/products/ProductCard';
import { Reveal, Stagger, StaggerItem } from '@/components/common/motion';

interface FeaturedProductsSectionProps {
  products: Product[];
  locale: 'mr' | 'en';
}

export function FeaturedProductsSection({ products, locale }: FeaturedProductsSectionProps) {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  // Show the signature featured products
  const featured = products.filter((p) => p.featured);
  const displayProducts = featured.length >= 6 ? featured.slice(0, 6) : products.slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-cream-100/60 via-cream-50 to-cream-100/60 border-b border-cream-300 relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-gheeGold-300/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-farmGreen-300/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-cream-50 text-farmGreen-900 border-2 border-gheeGold-400 shadow-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gheeGold-600" />
              <span>{isMr ? '१००% शुद्ध व अस्सल दुग्ध उत्पादने' : '100% Pure & Authentic Dairy Products'}</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-farmGreen-950 tracking-tight leading-tight">
              {isMr ? (
                <>
                  आमची खास <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">दुग्ध उत्पादने</span>
                </>
              ) : (
                <>
                  Our Handcrafted <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">Dairy Collection</span>
                </>
              )}
            </h2>

            <p className="mt-3 text-base sm:text-lg text-farmGreen-850 font-sans leading-relaxed font-medium">
              {isMr
                ? 'थेट गोठ्यातून आलेले ताजे धारोष्ण दूध, पारंपरिक बिलोना साजूक तूप, मऊ मलाई पनीर, घट्ट दही, पांढरे लोणी व अस्सल खवा.'
                : 'Pure single-origin cow & buffalo milk, authentic Bilona cow ghee, soft malai paneer, thick dahi, farm butter, and fresh khoya.'}
            </p>
          </div>

          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-cream-50 hover:bg-cream-100 border-2 border-farmGreen-800 text-farmGreen-950 font-bold text-sm shadow-sm transition-all active:scale-95 group flex-shrink-0"
          >
            <span>{isMr ? 'सर्व ८ उत्पादने पहा' : 'View All 8 Products'}</span>
            <ArrowRight className="w-4 h-4 text-earthBrown-700 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        {/* 6 Product Cards Grid */}
        <Stagger stagger={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProducts.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard product={product} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>

        {/* Bottom CTA to full catalogue */}
        <Reveal className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 rounded-3xl bg-cream-50 border-2 border-gheeGold-400 shadow-md">
            <span className="text-sm font-extrabold text-farmGreen-950 px-2">
              {isMr ? 'हॉटेल्स, मिठाईवाले व मोठ्या कार्यक्रमांसाठी घाऊक मागणी उपलब्ध!' : 'Bulk Wholesale supply available for hotels, sweet makers & caterers!'}
            </span>
            <Link
              href={`/${locale}/wholesale`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gheeGold-500 hover:bg-gheeGold-600 text-farmGreen-950 font-black text-sm shadow-sm transition-all active:scale-95"
            >
              <Milk className="w-4 h-4" />
              <span>{isMr ? 'घाऊक चौकशी फॉर्म' : 'Wholesale Inquiry'}</span>
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}