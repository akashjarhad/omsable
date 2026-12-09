'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { X, ZoomIn, Info, Sparkles } from 'lucide-react';
import { GalleryItem } from '@/types';

interface GalleryGridProps {
  items: GalleryItem[];
  locale: 'mr' | 'en';
}

export function GalleryGrid({ items, locale }: GalleryGridProps) {
  const t = useTranslations('gallery');
  const isMr = locale === 'mr';

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: t('filterAll') },
    { id: 'farm', label: t('filterFarm') },
    { id: 'animals', label: t('filterAnimals') },
    { id: 'products', label: t('filterProducts') },
    { id: 'process', label: t('filterProcess') },
    { id: 'activities', label: t('filterActivities') },
  ];

  const filteredItems = activeCategory === 'all'
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="space-y-8">
        
        {/* Category Filters */}
        <div className="flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-cream-200/80 border border-cream-300 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-bold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-farmGreen-700 text-cream-50 shadow-sm'
                    : 'text-farmGreen-900 hover:bg-cream-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Development Placeholder Notice */}
        <div className="max-w-2xl mx-auto p-3.5 bg-gheeGold-50 border border-gheeGold-300 rounded-xl text-xs text-earthBrown-800 flex items-center gap-2.5">
          <Info className="w-4 h-4 text-gheeGold-600 flex-shrink-0" />
          <span>{t('sampleNotice')}</span>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredItems.map((item) => {
            const title = isMr ? item.titleMr : item.titleEn;
            const alt = isMr ? item.altMr : item.altEn;

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-cream-200 border border-cream-300 shadow-soft hover:shadow-elevated transition-all duration-300"
              >
                <Image
                  src={item.image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  unoptimized
                />

                <div className="absolute inset-0 bg-gradient-to-t from-farmGreen-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-xs font-bold text-gheeGold-300 uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-heading text-sm md:text-base font-bold text-cream-50 leading-snug">
                    {title}
                  </h4>
                  <div className="mt-2 flex items-center gap-1 text-[11px] text-cream-200">
                    <ZoomIn className="w-3.5 h-3.5 text-gheeGold-400" />
                    <span>{isMr ? 'मोठे दृश्य पहा' : 'Click to enlarge'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-cream-50 rounded-2xl overflow-hidden shadow-2xl border border-cream-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-farmGreen-950/70 text-cream-50 hover:bg-farmGreen-950 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedItem.image}
                alt={isMr ? selectedItem.altMr : selectedItem.altEn}
                fill
                className="object-contain"
                priority
                unoptimized
              />
            </div>

            <div className="p-5 bg-cream-100 border-t border-cream-300">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gheeGold-500 text-farmGreen-950 uppercase">
                  {selectedItem.category}
                </span>
              </div>
              <h3 className="font-heading text-xl font-bold text-farmGreen-950">
                {isMr ? selectedItem.titleMr : selectedItem.titleEn}
              </h3>
              <p className="mt-1 text-xs text-farmGreen-800">
                {isMr ? selectedItem.altMr : selectedItem.altEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
