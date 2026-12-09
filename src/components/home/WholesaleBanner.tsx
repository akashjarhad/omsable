'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Building2, Phone, ArrowRight, MessageCircle, Truck, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { isPhoneActive, getPhoneCallUrl, isWhatsAppActive, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { Reveal } from '@/components/common/motion';

interface WholesaleBannerProps {
  locale: 'mr' | 'en';
}

export function WholesaleBanner({ locale }: WholesaleBannerProps) {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

  const phoneActive = isPhoneActive();
  const whatsAppActive = isWhatsAppActive();

  const handleCallClick = (e: React.MouseEvent) => {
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

  const callUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;
  const whatsAppUrl = getWhatsAppUrl(
    isMr
      ? `नमस्कार, मला ${siteConfig.farmNameMr}कडून घाऊक / बल्क दुग्ध उत्पादने खरेदी करण्याविषयी माहिती हवी आहे.`
      : `Hello, I want to inquire about bulk wholesale dairy supply from ${siteConfig.farmNameEn}.`
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <section className="py-16 bg-farmGreen-950 text-cream-50 relative overflow-hidden">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-15 bg-rural-texture pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-gheeGold-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-farmGreen-600/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Reveal className="bg-gradient-to-br from-farmGreen-900 to-farmGreen-950 rounded-3xl border-2 border-gheeGold-500/80 p-8 md:p-12 shadow-2xl bg-grain">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-farmGreen-800 text-gheeGold-300 border border-gheeGold-500/40">
                  <Building2 className="w-4 h-4 text-gheeGold-400" />
                  <span>{isMr ? 'हॉटेल्स, मिठाईवाले, चहा दुकाने आणि केटरर्ससाठी' : 'B2B Wholesale Dairy Supply'}</span>
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-cream-50 tracking-tight leading-tight">
                  {isMr ? (
                    <>
                      घाऊक व नियमित पुरवठा हवा आहे का? <span className="text-gheeGold-400">थेट संपर्क साधा!</span>
                    </>
                  ) : (
                    <>
                      Looking for Dairy Products in Bulk? <span className="text-gheeGold-400">Partner With Us!</span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-cream-200/90 leading-relaxed font-sans max-w-2xl font-medium">
                  {isMr
                    ? 'हॉटेल्स, केटरर्स, मिठाई व्यावसायिक व किराणा दुकानांसाठी ताजे म्हशीचे दूध, गायीचे दूध, पनीर व साजूक तुपाचा दररोज नियमित व विश्वासार्ह पुरवठा उपलब्ध. विशेष घाऊक दरांसाठी थेट संपर्क करा.'
                    : 'Daily supply of pure milk cans (10L - 50L), fresh bulk paneer blocks, traditional bilona ghee tins, and sweet-grade khoya for restaurants, sweet makers and caterers.'}
                </p>

                {/* Bulk categories */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-gheeGold-200">
                  <span className="px-3 py-1.5 rounded-xl bg-farmGreen-950/80 border border-farmGreen-700/80 font-semibold">
                    🥛 {isMr ? 'दूध कॅन (१०L ते ५०L)' : 'Milk Cans (10L - 50L)'}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-farmGreen-950/80 border border-farmGreen-700/80 font-semibold">
                    🧈 {isMr ? 'मलाई पनीर ठोक ब्लॉक' : 'Bulk Paneer Slabs'}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-farmGreen-950/80 border border-farmGreen-700/80 font-semibold">
                    🍯 {isMr ? 'साजूक तूप टिन / कॅन' : 'Bilona Ghee Tins'}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-farmGreen-950/80 border border-farmGreen-700/80 font-semibold">
                    🥣 {isMr ? 'अस्सल मिठाई खवा / मावा' : 'Fresh Dairy Khoya'}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
                
                {/* 1. Wholesale 10-Field Form Link */}
                <Link
                  href={`/${locale}/wholesale`}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gheeGold-500 hover:bg-gheeGold-600 text-farmGreen-950 font-black text-sm sm:text-base shadow-lg transition-all active:scale-95 text-center"
                >
                  <Truck className="w-5 h-5" />
                  <span>{isMr ? 'घाऊक मागणी फॉर्म भरा' : 'Fill Wholesale Inquiry'}</span>
                </Link>

                {/* 2. Instant WhatsApp Chat for Bulk Pricing */}
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm sm:text-base shadow-md transition-all active:scale-95 text-center border border-emerald-400"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-200" />
                  <span>{isMr ? 'व्हॉट्सॲपवर दर विचारा' : 'Inquire on WhatsApp'}</span>
                </a>

                {/* 3. Direct Phone Call */}
                <a
                  href={callUrl}
                  onClick={handleCallClick}
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-farmGreen-800/80 hover:bg-farmGreen-800 text-cream-50 border border-gheeGold-400/80 font-bold text-sm shadow-sm transition-all active:scale-95 text-center"
                >
                  <Phone className="w-4 h-4 text-gheeGold-400" />
                  <span>{isMr ? `थेट फोन करा: ${siteConfig.phone}` : `Call: ${siteConfig.phone}`}</span>
                </a>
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