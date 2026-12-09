'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Phone, MessageCircle, ArrowLeft, CheckCircle2, ShieldCheck, ThermometerSnowflake, PackageCheck, Sparkles } from 'lucide-react';
import { Product } from '@/types';
import { isWhatsAppActive, getWhatsAppUrl, isPhoneActive, getPhoneCallUrl, generateProductInquiryMessage } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { ProductCard } from './ProductCard';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
  locale: 'mr' | 'en';
}

export function ProductDetail({ product, relatedProducts, locale }: ProductDetailProps) {
  const t = useTranslations('products');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  const [selectedImage, setSelectedImage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('whatsapp');

  const name = isMr ? product.nameMr : product.nameEn;
  const secondaryName = isMr ? product.nameEn : product.nameMr;
  const description = isMr ? product.descriptionMr : product.descriptionEn;
  const storageInfo = isMr ? product.storageInformationMr : product.storageInformationEn;
  const features = isMr ? product.featuresMr : product.featuresEn;

  const whatsAppActive = isWhatsAppActive();
  const phoneActive = isPhoneActive();

  const inquiryMsg = generateProductInquiryMessage(name, locale);
  const whatsAppUrl = getWhatsAppUrl(inquiryMsg) || '#';
  const phoneUrl = getPhoneCallUrl() || '#';

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    if (!whatsAppActive) {
      e.preventDefault();
      setModalType('whatsapp');
      setModalOpen(true);
    }
  };

  const handlePhoneClick = (e: React.MouseEvent) => {
    if (!phoneActive) {
      e.preventDefault();
      setModalType('phone');
      setModalOpen(true);
    }
  };

  return (
    <>
      <div className="py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb / Back button */}
          <div className="mb-8">
            <Link
              href={`/${locale}/products`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-earthBrown-700 hover:text-earthBrown-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('detailBack')}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 bg-cream-50 rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-soft">
            
            {/* Left Column: Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-cream-300 bg-cream-200 shadow-inner">
                <Image
                  src={product.images[selectedImage] || product.images[0]}
                  alt={name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                  unoptimized
                />
                
                {product.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gheeGold-500 text-farmGreen-950 shadow-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      {isMr ? 'वैशिष्ट्यपूर्ण उत्पादन' : 'Signature Product'}
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === idx ? 'border-farmGreen-700 scale-95 shadow-md' : 'border-cream-300 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${name} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Details & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-cream-200 text-farmGreen-900 border border-cream-300 uppercase tracking-wider">
                    {product.category}
                  </span>
                  {product.available ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {tCommon('available')}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-earthBrown-700">
                      {tCommon('currentlyUnavailable')}
                    </span>
                  )}
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-farmGreen-950 tracking-tight">
                  {name}
                </h1>
                <p className="text-sm font-medium text-earthBrown-700 mt-1">
                  {secondaryName}
                </p>

                {/* Price Display */}
                <div className="mt-4 p-3.5 rounded-xl bg-cream-200/80 border border-cream-300 inline-block">
                  <div className="text-xl sm:text-2xl font-bold text-farmGreen-950">
                    {product.price ? `₹${product.price} ${product.priceUnit ? `/ ${product.priceUnit}` : ''}` : tCommon('contactForPrice')}
                  </div>
                  <p className="text-[11px] text-earthBrown-700 mt-0.5 font-sans">
                    {t('pricingNote')}
                  </p>
                </div>

                {/* Description */}
                <div className="mt-6 text-sm text-farmGreen-900/90 leading-relaxed font-sans space-y-2">
                  <p>{description}</p>
                </div>

                {/* Packaging Sizes */}
                <div className="mt-6">
                  <h3 className="text-xs font-bold text-earthBrown-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <PackageCheck className="w-4 h-4 text-earthBrown-600" />
                    <span>{t('packagingOptions')}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.packSizes.map((size, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-cream-100 text-farmGreen-950 border border-cream-300 shadow-sm"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features list */}
                {features && features.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xs font-bold text-earthBrown-800 uppercase tracking-wider mb-2">
                      {t('featuresTitle')}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-farmGreen-900">
                      {features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-farmGreen-700 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Storage Info */}
                {storageInfo && (
                  <div className="mt-6 p-4 rounded-xl bg-gheeGold-50/70 border border-gheeGold-300/80">
                    <h3 className="text-xs font-bold text-earthBrown-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <ThermometerSnowflake className="w-4 h-4 text-earthBrown-600" />
                      <span>{t('storageTitle')}</span>
                    </h3>
                    <p className="text-xs text-farmGreen-900 leading-relaxed">
                      {storageInfo}
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-cream-300 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>{t('inquireProductWhatsApp')}</span>
                </a>

                <a
                  href={phoneUrl}
                  onClick={handlePhoneClick}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95"
                >
                  <Phone className="w-4 h-4 text-gheeGold-400" />
                  <span>{t('callAboutProduct')}</span>
                </a>
              </div>

            </div>

          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-farmGreen-950 mb-6">
                {t('relatedProductsTitle')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} locale={locale} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}
