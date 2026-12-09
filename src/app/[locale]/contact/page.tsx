'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, MessageCircle, Clock, Building2, User, Mail, AlertCircle, ArrowUpRight, Share2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { LicenseBadge } from '@/components/common/LicenseBadge';

export default function ContactPage(
  props: {
    params: Promise<{ locale: 'mr' | 'en' }>;
  }
) {
  const params = use(props.params);

  const {
    locale
  } = params;

  const t = useTranslations('contact');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

  const phoneActive = isPhoneActive();
  const whatsAppActive = isWhatsAppActive();

  const farmName = isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn;
  const ownerName = isMr ? siteConfig.ownerNameMr : siteConfig.ownerNameEn;
  const address = isMr ? siteConfig.addressMr : siteConfig.addressEn;
  const businessHours = isMr ? siteConfig.businessHoursMr : siteConfig.businessHoursEn;

  const handlePhoneClick = (e: React.MouseEvent) => {
    if (!phoneActive) {
      e.preventDefault();
      setModalType('phone');
      setModalOpen(true);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    if (!whatsAppActive) {
      e.preventDefault();
      setModalType('whatsapp');
      setModalOpen(true);
    }
  };

  const phoneUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;
  const whatsAppUrl = getWhatsAppUrl(
    isMr
      ? 'नमस्कार, मी आपल्या डेअरी फार्मविषयी व उत्पादनांविषयी माहिती विचारण्यासाठी संपर्क करत आहे.'
      : 'Hello, I am reaching out to inquire about your dairy farm and products.'
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <div className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block mb-2">
              {farmName}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight">
              {t('pageTitle')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-farmGreen-800 font-sans leading-relaxed">
              {t('pageSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left 7 cols: Contact Details & CTAs */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="bg-cream-50 rounded-3xl p-8 border border-cream-300 shadow-soft space-y-6">
                <h2 className="font-heading text-2xl font-bold text-farmGreen-950 border-b border-cream-200 pb-4">
                  {t('infoCardTitle')}
                </h2>

                <div className="space-y-5 text-sm">
                  {/* Farm Name & Owner */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cream-200 flex items-center justify-center text-farmGreen-800 flex-shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                        {t('ownerLabel')}
                      </span>
                      <span className="font-heading text-lg font-bold text-farmGreen-950">
                        {ownerName}
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-farmGreen-100 flex items-center justify-center text-farmGreen-800 flex-shrink-0">
                      <Phone className="w-5 h-5 text-farmGreen-700" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                        {t('phoneLabel')}
                      </span>
                      <a
                        href={phoneUrl}
                        onClick={handlePhoneClick}
                        className={`text-base font-bold ${
                          phoneActive ? 'text-farmGreen-800 hover:underline' : 'text-earthBrown-600'
                        }`}
                      >
                        {phoneActive ? siteConfig.phone : t('unconfiguredNotice')}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-emerald-700" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                        {t('whatsappLabel')}
                      </span>
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleWhatsAppClick}
                        className={`text-base font-bold ${
                          whatsAppActive ? 'text-emerald-800 hover:underline' : 'text-earthBrown-600'
                        }`}
                      >
                        {whatsAppActive ? siteConfig.whatsapp : t('unconfiguredNotice')}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gheeGold-100 flex items-center justify-center text-earthBrown-700 flex-shrink-0">
                      <MapPin className="w-5 h-5 text-earthBrown-600" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                        {t('addressLabel')}
                      </span>
                      <p className="text-farmGreen-950 font-medium leading-relaxed">
                        {address}
                      </p>
                    </div>
                  </div>

                  {/* Visiting Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cream-200 flex items-center justify-center text-farmGreen-800 flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                        {t('hoursLabel')}
                      </span>
                      <p className="text-farmGreen-950 font-medium">
                        {businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-6 border-t border-cream-200 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={phoneUrl}
                    onClick={handlePhoneClick}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95"
                  >
                    <Phone className="w-4 h-4 text-gheeGold-400" />
                    <span>{tCommon('callOwner')}</span>
                  </a>

                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-200" />
                    <span>{tCommon('whatsAppInquiry')}</span>
                  </a>
                </div>

              </div>

              {/* Wholesale Inquiry Promo Card */}
              <div className="p-6 rounded-3xl bg-gheeGold-50 border-2 border-gheeGold-300 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950">
                    {isMr ? 'घाऊक / व्यावसायिक खरेदी हवी आहे?' : 'Need Bulk or Commercial Supply?'}
                  </h3>
                  <p className="text-xs text-farmGreen-800 mt-1">
                    {isMr ? 'हॉटेल्स, स्वीटमार्ट आणि केटरर्ससाठी थेट पुरवठा.' : 'Special pricing and terms for commercial partners.'}
                  </p>
                </div>
                <Link
                  href={`/${locale}/wholesale`}
                  className="px-5 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 hover:bg-farmGreen-900 text-xs font-bold shadow-sm whitespace-nowrap"
                >
                  {tCommon('wholesaleInquiry')}
                </Link>
              </div>

            </div>

            {/* Right 5 cols: Google Maps & Location Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-cream-50 rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-soft space-y-4">
                <h3 className="font-heading text-xl font-bold text-farmGreen-950 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-earthBrown-600" />
                  <span>{t('mapTitle')}</span>
                </h3>

                {siteConfig.googleMapsUrl ? (
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-cream-300">
                    <iframe
                      src={siteConfig.googleMapsUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Google Maps Location"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] rounded-2xl border-2 border-dashed border-cream-300 bg-cream-100 flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-cream-200 flex items-center justify-center text-earthBrown-700">
                      <MapPin className="w-6 h-6 text-earthBrown-600" />
                    </div>
                    <div className="text-xs text-farmGreen-800 leading-relaxed font-sans">
                      {t('mapPendingNotice')}
                    </div>
                    <div className="p-2 bg-cream-200/80 rounded-lg text-[11px] font-mono text-earthBrown-800">
                      googleMapsUrl: &quot;&quot;
                    </div>
                  </div>
                )}

                <div className="pt-2 text-xs text-farmGreen-800 font-sans leading-relaxed">
                  <strong>{isMr ? 'स्थान मार्गदर्शन:' : 'Location Guide:'}</strong>{' '}
                  {isMr
                    ? 'फार्मवर येण्यापूर्वी कृपया फोन करून खात्री करून घ्या जेणेकरून ताजे दूध किंवा उत्पादने उपलब्ध ठेवता येतील.'
                    : 'Kindly notify us by phone or WhatsApp before visiting so we can have freshly prepared dairy ready for you.'}
                </div>
              </div>

              {/* Verified License & Food Safety Registration Card */}
              <LicenseBadge locale={locale} variant="card" />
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
