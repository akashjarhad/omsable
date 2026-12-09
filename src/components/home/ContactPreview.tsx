'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { Reveal } from '@/components/common/motion';

interface ContactPreviewProps {
  locale: 'mr' | 'en';
}

export function ContactPreview({ locale }: ContactPreviewProps) {
  const t = useTranslations('home');
  const tContact = useTranslations('contact');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

  const phoneActive = isPhoneActive();
  const whatsAppActive = isWhatsAppActive();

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

  const phoneUrl = getPhoneCallUrl() || '#';
  const whatsAppUrl = getWhatsAppUrl(
    isMr ? 'नमस्कार, मला आपल्या डेअरी फार्मला भेट द्यायची आहे.' : 'Hello, I would like to inquire about visiting your dairy farm.'
  ) || '#';

  const address = isMr ? siteConfig.addressMr : siteConfig.addressEn;
  const businessHours = isMr ? siteConfig.businessHoursMr : siteConfig.businessHoursEn;

  return (
    <>
      <section className="py-16 lg:py-24 bg-cream-100 border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Reveal className="bg-cream-50 rounded-3xl border-2 border-cream-300 p-8 md:p-12 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block">
                  {isMr ? 'थेट शेतकरी संपर्क' : 'Direct Farm Contact'}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-farmGreen-950 tracking-tight">
                  {t('contactPreviewTitle')}
                </h2>
                <p className="text-sm sm:text-base text-farmGreen-800 font-sans leading-relaxed">
                  {t('contactPreviewSubtitle')}
                </p>

                <div className="pt-4 space-y-3 text-sm text-farmGreen-900">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-earthBrown-600 flex-shrink-0 mt-0.5" />
                    <span>{address}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-earthBrown-600 flex-shrink-0" />
                    <span>{businessHours}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3.5 justify-center">
                <a
                  href={phoneUrl}
                  onClick={handlePhoneClick}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95 border border-gheeGold-400"
                >
                  <Phone className="w-4 h-4 text-gheeGold-400" />
                  <span>{isMr ? `कॉल करा: ${siteConfig.phone}` : `Call Now: ${siteConfig.phone}`}</span>
                </a>

                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition-all active:scale-95 border border-emerald-400"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>{isMr ? 'व्हॉट्सॲपवर संपर्क करा' : 'Chat on WhatsApp'}</span>
                </a>

                <Link
                  href={`/${locale}/contact`}
                  className="flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-cream-200 hover:bg-cream-300 text-farmGreen-900 border border-cream-300 font-bold text-xs transition-colors"
                >
                  <span>{locale === 'mr' ? 'सर्व संपर्क तपशील पहा' : 'View Full Contact & Map'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}
