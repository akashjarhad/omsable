'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Filter, Layers, Sparkles } from 'lucide-react';
import { Product, ProductCategory } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  locale: 'mr' | 'en';
}

export function ProductCatalog({ products, locale }: ProductCatalogProps) {
  const t = useTranslations('products');
  const tCommon = useTranslations('common');
  const searchParams = useSearchParams();

  // Initial category from URL query param if present
  const initialCat = (searchParams.get('category') as ProductCategory) || 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);

  const categories = [
    { id: 'all', label: t('filterAll') },
    { id: 'ghee', label: t('filterGhee') },
    { id: 'milk', label: t('filterMilk') },
    { id: 'paneer', label: t('filterPaneer') },
    { id: 'curd', label: t('filterCurd') },
    { id: 'butter', label: t('filterButter') },
    { id: 'other', label: t('filterOther') },
  ];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="space-y-10">
      
      {/* Category Filter Pills */}
      <div className="flex items-center justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-cream-200/80 border border-cream-300 rounded-2xl shadow-inner max-w-full">
          {categories.map((cat) => {
            const count = cat.id === 'all'
              ? products.length
              : products.filter((p) => p.category === cat.id).length;

            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-extrabold transition-all duration-200 ${
                  isSelected
                    ? 'bg-farmGreen-900 text-cream-50 shadow-md scale-105 border border-gheeGold-400'
                    : 'text-farmGreen-900 hover:bg-cream-100 hover:text-farmGreen-950'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                    isSelected ? 'bg-gheeGold-500 text-farmGreen-950' : 'bg-cream-300 text-farmGreen-900'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-cream-50 rounded-2xl border border-cream-300 p-8">
          <p className="text-base text-farmGreen-800">
            {t('noProductsFound')}
          </p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="mt-4 px-4 py-2 rounded-xl bg-farmGreen-800 text-cream-50 text-xs font-bold"
          >
            {t('filterAll')}
          </button>
        </div>
      )}

    </div>
  );
}
