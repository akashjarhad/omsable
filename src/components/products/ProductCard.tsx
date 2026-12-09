'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { MessageCircle, ArrowRight, CheckCircle2, Phone, Sparkles, Tag } from 'lucide-react';
import { Product } from '@/types';
import { siteConfig } from '@/config/site';
import { isWhatsAppActive, getWhatsAppUrl, isPhoneActive, getPhoneCallUrl, generateProductInquiryMessage } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';

interface ProductCardProps {
  product: Product;
  locale: 'mr' | 'en';
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const t = useTranslations('common');
  const tProd = useTranslations('products');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('whatsapp');
  const [imageError, setImageError] = useState(false);

  const name = isMr ? product.nameMr : product.nameEn;
  const secondaryName = isMr ? product.nameEn : product.nameMr;
  const description = isMr ? product.shortDescriptionMr : product.shortDescriptionEn;

  const whatsAppActive = isWhatsAppActive();
  const phoneActive = isPhoneActive();

  const inquiryMsg = generateProductInquiryMessage(name, locale);
  const whatsAppUrl = getWhatsAppUrl(inquiryMsg) || `https://wa.me/919359595924`;
  const phoneUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    if (!whatsAppActive) {
      e.preventDefault();
      setModalType('whatsapp');
      setModalOpen(true);
    }
  };

  const handleCallClick = (e: React.MouseEvent) => {
    if (!phoneActive) {
      e.preventDefault();
      setModalType('phone');
      setModalOpen(true);
    }
  };

  // Safe image path with dual fallback: primary photorealistic JPG -> vector SVG
  const primaryImage = product.images?.[0] || '/images/products/pure-desi-cow-ghee.jpg';
  const fallbackImage = product.images?.[1] || '/images/products/pure-desi-cow-ghee.svg';
  const imageSrc = !imageError ? primaryImage : fallbackImage;

  return (
    <>
      <div className="group relative flex h-full flex-col bg-cream-50 rounded-3xl border-2 border-cream-300 hover:border-gheeGold-400 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1.5">
        
        {/* Product Image Container */}
        <div className="sheen relative aspect-[4/3] w-full overflow-hidden bg-cream-200">
          <Image
            src={imageSrc}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-110 transition-transform duration-[900ms] ease-out"
            unoptimized
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-farmGreen-950/70 via-transparent to-transparent opacity-80" />

          {/* Availability Badge */}
          <div className="absolute top-3 left-3">
            {product.available ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-cream-50/95 text-farmGreen-900 shadow-md backdrop-blur-sm border border-cream-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {t('available')}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-earthBrown-100 text-earthBrown-900 shadow-sm backdrop-blur-sm">
                {t('currentlyUnavailable')}
              </span>
            )}
          </div>

          {/* Featured / Purity Badge */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
            {product.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-gheeGold-500 text-farmGreen-950 shadow-md border border-gheeGold-600">
                <Sparkles className="w-3 h-3" />
                {isMr ? 'खास उत्पादन' : 'Special'}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-farmGreen-900/80 text-cream-100 backdrop-blur-sm">
              {isMr ? '१००% शुद्ध' : '100% Pure'}
            </span>
          </div>

          {/* Bottom Title Bar on Image */}
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="font-heading text-xl sm:text-2xl font-black text-cream-50 drop-shadow-md">
              {name}
            </h3>
            <p className="text-xs font-medium text-gheeGold-300 font-sans drop-shadow-sm">
              {secondaryName}
            </p>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <p className="text-sm text-farmGreen-900/90 line-clamp-2 leading-relaxed font-sans">
              {description}
            </p>

            {/* Pack sizes preview */}
            <div className="mt-4 pt-3 border-t border-cream-200">
              <span className="text-[11px] font-bold text-earthBrown-700 uppercase tracking-wider block mb-1.5">
                {tProd('availableSizes')}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.packSizes.map((size, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-2.5 py-1 rounded-lg text-xs bg-cream-200 text-farmGreen-950 border border-cream-300 font-semibold"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing & Direct WhatsApp / Phone CTAs */}
          <div className="mt-5 pt-4 border-t border-cream-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-gheeGold-600" />
                <span className="text-xs font-extrabold text-farmGreen-950">
                  {product.price ? `₹${product.price} ${product.priceUnit ? `/ ${product.priceUnit}` : ''}` : (isMr ? 'दरासाठी संपर्क करा' : 'Contact for Price')}
                </span>
              </div>
              <Link
                href={`/${locale}/products/${product.slug}`}
                className="text-xs font-bold text-earthBrown-700 hover:text-earthBrown-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
              >
                <span>{tProd('detailsButton')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Dual Instant Action Buttons: WhatsApp & Call */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-md transition-all active:scale-95 border border-emerald-400"
                title={t('whatsAppInquiry')}
              >
                <MessageCircle className="w-4 h-4 text-emerald-200 flex-shrink-0" />
                <span className="truncate">{isMr ? 'व्हॉट्सॲप ऑर्डर' : 'WhatsApp'}</span>
              </a>

              <a
                href={phoneUrl}
                onClick={handleCallClick}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 text-xs font-bold shadow-md transition-all active:scale-95 border border-gheeGold-400"
                title={`Call ${siteConfig.phone}`}
              >
                <Phone className="w-4 h-4 text-gheeGold-400 flex-shrink-0" />
                <span className="truncate">{isMr ? 'कॉल करा' : 'Call Now'}</span>
              </a>
            </div>
          </div>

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