'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRight, Images } from 'lucide-react';
import { galleryItems } from '@/data/products';
import { Reveal, Stagger, StaggerItem } from '@/components/common/motion';

interface GalleryPreviewProps {
  locale: 'mr' | 'en';
}

export function GalleryPreview({ locale }: GalleryPreviewProps) {
  const t = useTranslations('home');
  const previewItems = galleryItems.slice(0, 4);

  return (
    <section className="py-16 lg:py-24 bg-cream-50 border-t border-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cream-200 text-farmGreen-900 border border-cream-300 mb-2">
              <Images className="w-3.5 h-3.5 text-farmGreen-700" />
              <span>{locale === 'mr' ? 'फार्म दर्शन' : 'Farm Glimpses'}</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-farmGreen-950 tracking-tight">
              {t('galleryPreviewTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-farmGreen-800/90 max-w-2xl font-sans">
              {t('galleryPreviewSubtitle')}
            </p>
          </div>

          <Link
            href={`/${locale}/gallery`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-earthBrown-700 hover:text-earthBrown-900 transition-colors group"
          >
            <span>{t('viewAllGallery')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        {/* 4 Image Grid */}
        <Stagger stagger={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {previewItems.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <Link
                href={`/${locale}/gallery`}
                className="sheen group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-cream-200 border border-cream-300 shadow-soft hover:shadow-elevated transition-all"
              >
                <Image
                  src={item.image}
                  alt={locale === 'mr' ? item.altMr : item.altEn}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[900ms] ease-out"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-farmGreen-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-xs font-bold text-cream-50 line-clamp-1">
                    {locale === 'mr' ? item.titleMr : item.titleEn}
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

      </div>
    </section>
  );
}
