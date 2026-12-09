'use client';

import React, { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ShieldCheck, HeartHandshake, SunMedium, Compass, Phone, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { isPhoneActive, getPhoneCallUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { LicenseBadge } from '@/components/common/LicenseBadge';

export default function AboutPage(
  props: {
    params: Promise<{ locale: 'mr' | 'en' }>;
  }
) {
  const params = use(props.params);

  const {
    locale
  } = params;

  const t = useTranslations('about');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const phoneActive = isPhoneActive();

  const farmName = isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn;
  const ownerName = isMr ? siteConfig.ownerNameMr : siteConfig.ownerNameEn;

  const handleCallClick = (e: React.MouseEvent) => {
    if (!phoneActive) {
      e.preventDefault();
      setModalOpen(true);
    }
  };

  const callUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <>
      <div className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cream-200 text-earthBrown-800 border border-cream-300 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gheeGold-600" />
              <span>{t('badge')}</span>
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight leading-tight">
              {t('pageTitle')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-farmGreen-800 font-sans leading-relaxed">
              {t('pageSubtitle')}
            </p>
          </div>

          {/* Story & Visual Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-farmGreen-950">
                {t('storyTitle')}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-farmGreen-900/90 leading-relaxed font-sans">
                <p>{t('storyText1')}</p>
                <p>{t('storyText2')}</p>
              </div>

              {/* Mission Card */}
              <div className="p-6 rounded-2xl bg-cream-50 border-2 border-gheeGold-300 shadow-soft">
                <h3 className="font-heading text-lg font-bold text-earthBrown-800 mb-2 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-earthBrown-600" />
                  <span>{t('missionTitle')}</span>
                </h3>
                <p className="text-sm text-farmGreen-900 leading-relaxed font-sans">
                  {t('missionText')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-cream-300 shadow-elevated bg-cream-200">
                <Image
                  src="/images/farm/hero-dairy-farm.jpg"
                  alt={isMr ? "आमच्या शेतातील निरोगी गोधन" : "Dairy cattle grazing freely"}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* Philosophy Section */}
          <div className="bg-cream-50 rounded-3xl p-8 sm:p-12 border border-cream-300 shadow-soft">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-farmGreen-950">
                {t('philosophyTitle')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl bg-cream-100 border border-cream-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-farmGreen-100 flex items-center justify-center text-farmGreen-800 mb-4 font-bold">
                    ❤️
                  </div>
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
                    {t('phil1Title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
                    {t('phil1Desc')}
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-cream-100 border border-cream-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gheeGold-100 flex items-center justify-center text-earthBrown-700 mb-4 font-bold">
                    🌿
                  </div>
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
                    {t('phil2Title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
                    {t('phil2Desc')}
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-cream-100 border border-cream-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cream-300 flex items-center justify-center text-farmGreen-900 mb-4 font-bold">
                    🤝
                  </div>
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
                    {t('phil3Title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
                    {t('phil3Desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Owner Profile / Placeholder Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-cream-200/70 rounded-3xl p-8 border border-cream-300">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-36 h-36 rounded-full bg-cream-100 border-4 border-gheeGold-400 flex items-center justify-center text-4xl shadow-inner text-earthBrown-700">
                👨‍🌾
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                {t('ownerSectionTitle')}
              </span>
              <h3 className="font-heading text-2xl font-bold text-farmGreen-950">
                {ownerName}
              </h3>
              <p className="text-sm text-farmGreen-800 leading-relaxed font-sans">
                {t('ownerDesc')}
              </p>

              <div className="pt-2">
                <div className="p-3 bg-cream-50 border border-cream-300 rounded-xl text-xs text-earthBrown-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-gheeGold-600 flex-shrink-0" />
                  <span>{t('ownerPlaceholderNote')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Verified License & Food Safety Badge Card */}
          <div className="max-w-3xl mx-auto w-full">
            <LicenseBadge locale={locale} variant="card" />
          </div>

          {/* CTA Box */}
          <div className="text-center bg-farmGreen-900 text-cream-50 rounded-3xl p-10 border-2 border-gheeGold-500 shadow-xl max-w-3xl mx-auto space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-cream-50">
              {t('ctaTitle')}
            </h2>
            <p className="text-sm text-cream-200/90 font-sans max-w-xl mx-auto">
              {t('ctaText')}
            </p>
            <div className="pt-2 flex justify-center">
              <a
                href={callUrl}
                onClick={handleCallClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gheeGold-500 hover:bg-gheeGold-600 text-farmGreen-950 font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 text-farmGreen-950" />
                <span>{t('ctaButton')}</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type="phone"
      />
    </>
  );
}
