'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight, Phone, MessageCircle, Sparkles, Milk, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';
import { Reveal, Stagger, StaggerItem, Floating } from '@/components/common/motion';

interface HeroSectionProps {
  locale: 'mr' | 'en';
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = useTranslations('hero');
  const isMr = locale === 'mr';

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');
  const [heroImageError, setHeroImageError] = useState(false);

  const heroImageSrc = !heroImageError
    ? '/images/farm/hero-dairy-farm.jpg'
    : '/images/farm/hero-dairy-farm.svg';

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
      ? `नमस्कार, मला ${siteConfig.farmNameMr}विषयी व ताज्या दुग्ध उत्पादनांविषयी माहिती हवी आहे.`
      : `Hello, I want to inquire about dairy products from ${siteConfig.farmNameEn}.`
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream-50 to-cream-200 pt-6 pb-16 lg:pt-12 lg:pb-24 border-b border-cream-300 bg-grain light-warm">
        
        {/* Decorative Golden & Green Radial Glows (slow drift for life) */}
        <motion.div
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-gheeGold-300/20 blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-10 w-[30rem] h-[30rem] rounded-full bg-farmGreen-300/20 blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-rural-texture" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Live Freshness Pill */}
          <Reveal direction="down" className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-farmGreen-900 text-cream-50 text-xs font-bold shadow-md border border-gheeGold-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span>{isMr ? '🔴 थेट गोठ्यातून ताजे दूध व साजूक तूप उपलब्ध' : '🔴 Farm Fresh Milk & Pure Ghee Available Daily'}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-50 text-earthBrown-800 text-xs font-semibold border border-cream-300 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-gheeGold-600" />
              <span>{isMr ? 'पारंपरिक बिलोना पद्धत' : 'Authentic Bilona Churned'}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Heading, Value Props & Direct Action Buttons */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Farm Title Badge */}
              <Reveal delay={0.05} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-50 border-2 border-gheeGold-500/80 text-farmGreen-950 shadow-sm">
                <span className="text-lg">🐄</span>
                <span className="text-xs sm:text-sm font-extrabold tracking-wide uppercase">
                  {isMr ? `${siteConfig.farmNameMr} • शुद्धतेची परंपरा` : `${siteConfig.farmNameEn} • Authentic Dairy`}
                </span>
              </Reveal>

              {/* Main Heading */}
              <Reveal delay={0.12} as="h1" className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-farmGreen-950 tracking-tight leading-[1.12]">
                {isMr ? (
                  <>
                    अस्सल चव, आपल्या <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800 animate-gradient-pan">मातीची!</span>
                  </>
                ) : (
                  <>
                    Authentic Taste, <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800 animate-gradient-pan">Rooted in Our Land</span>
                  </>
                )}
              </Reveal>

              {/* Subheading */}
              <Reveal delay={0.2} as="p" className="text-base sm:text-lg text-farmGreen-900 leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0 font-medium">
                {isMr
                  ? `${siteConfig.farmNameMr} मध्ये आपले सहर्ष स्वागत! निरोगी देशी गायी व म्हशींचे ताजे धारोष्ण दूध, पारंपरिक बिलोना साजूक तूप, मऊ मलाई पनीर आणि अस्सल पांढरे लोणी — कोणत्याही मध्यस्थाशिवाय थेट शेतातून आपल्या दारात.`
                  : `Welcome to ${siteConfig.farmNameEn}. Pure single-origin cow & buffalo milk, traditional Vedic Bilona ghee, soft artisanal paneer, and fresh white butter — delivered directly from our farm with zero middlemen.`}
              </Reveal>

              {/* Prominent High-Contrast Call to Action Buttons */}
              <Reveal delay={0.28} className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
                
                {/* 1. Phone Call CTA -> Opens Native Mobile Phone Dialer */}
                <a
                  href={callUrl}
                  onClick={handleCallClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-black text-sm sm:text-base shadow-elevated hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:scale-95 border-2 border-gheeGold-400"
                  title={`Call ${siteConfig.phone}`}
                >
                  <div className="w-8 h-8 rounded-full bg-cream-50/15 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-gheeGold-300" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-cream-200 uppercase font-semibold leading-none">
                      {isMr ? 'थेट फोन करा' : 'Direct Call'}
                    </div>
                    <div className="text-sm sm:text-base leading-tight font-extrabold text-white">
                      {siteConfig.phone}
                    </div>
                  </div>
                </a>

                {/* 2. WhatsApp CTA -> Opens WhatsApp with prefilled message */}
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-cream-50 font-black text-sm sm:text-base shadow-elevated hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:scale-95 border-2 border-emerald-400"
                  title={`WhatsApp ${siteConfig.phone}`}
                >
                  <div className="w-8 h-8 rounded-full bg-cream-50/15 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-200" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-emerald-100 uppercase font-semibold leading-none">
                      {isMr ? 'व्हॉट्सॲप ऑर्डर' : 'WhatsApp Inquiry'}
                    </div>
                    <div className="text-sm sm:text-base leading-tight font-extrabold text-white">
                      {isMr ? 'मेसेज पाठवा' : 'Chat on WhatsApp'}
                    </div>
                  </div>
                </a>

                {/* 3. Wholesale Button */}
                <Link
                  href={`/${locale}/wholesale`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-gheeGold-500 hover:bg-gheeGold-600 text-farmGreen-950 font-bold text-sm shadow-md transition-all active:scale-95 border border-gheeGold-600"
                >
                  <Milk className="w-4 h-4 text-farmGreen-950" />
                  <span>{isMr ? 'घाऊक / होलसेल खरेदी' : 'Wholesale / Bulk Inquiry'}</span>
                </Link>

                {/* 4. Explore Catalog */}
                <Link
                  href={`/${locale}/products`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-cream-50 hover:bg-cream-100 border-2 border-farmGreen-800 text-farmGreen-900 font-bold text-sm shadow-sm transition-all active:scale-95"
                >
                  <span>{isMr ? 'सर्व उत्पादने पहा' : 'Explore Products'}</span>
                  <ArrowRight className="w-4 h-4 text-earthBrown-700" />
                </Link>
              </Reveal>

              {/* 4 Farm Values Badges */}
              <Stagger delay={0.35} stagger={0.09} className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-t border-cream-300">
                <StaggerItem className="p-3 rounded-xl bg-cream-50/90 border border-cream-300 shadow-sm text-left transition-shadow hover:shadow-elevated">
                  <div className="flex items-center gap-1.5 text-farmGreen-800 font-bold text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{isMr ? '१००% शुद्ध दूध' : '100% Pure Milk'}</span>
                  </div>
                  <div className="text-[11px] text-earthBrown-700 mt-1">
                    {isMr ? 'पाणी किंवा पावडर विरहित' : 'Zero water or powder'}
                  </div>
                </StaggerItem>

                <StaggerItem className="p-3 rounded-xl bg-cream-50/90 border border-cream-300 shadow-sm text-left transition-shadow hover:shadow-elevated">
                  <div className="flex items-center gap-1.5 text-farmGreen-800 font-bold text-xs sm:text-sm">
                    <Sparkles className="w-4 h-4 text-gheeGold-600 flex-shrink-0" />
                    <span>{isMr ? 'बिलोना पद्धत' : 'Bilona Ghee'}</span>
                  </div>
                  <div className="text-[11px] text-earthBrown-700 mt-1">
                    {isMr ? 'लाकडी रवीचे साजूक तूप' : 'Wooden hand-churned'}
                  </div>
                </StaggerItem>

                <StaggerItem className="p-3 rounded-xl bg-cream-50/90 border border-cream-300 shadow-sm text-left transition-shadow hover:shadow-elevated">
                  <div className="flex items-center gap-1.5 text-farmGreen-800 font-bold text-xs sm:text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{isMr ? 'थेट गोठ्यातून' : 'Direct From Farm'}</span>
                  </div>
                  <div className="text-[11px] text-earthBrown-700 mt-1">
                    {isMr ? 'सकाळ-संध्याकाळ ताजी धार' : 'Daily morning & evening'}
                  </div>
                </StaggerItem>

                <StaggerItem className="p-3 rounded-xl bg-cream-50/90 border border-cream-300 shadow-sm text-left transition-shadow hover:shadow-elevated">
                  <div className="flex items-center gap-1.5 text-farmGreen-800 font-bold text-xs sm:text-sm">
                    <Phone className="w-4 h-4 text-earthBrown-700 flex-shrink-0" />
                    <span>{isMr ? 'थेट संपर्क' : 'Direct Call'}</span>
                  </div>
                  <div className="text-[11px] text-earthBrown-700 mt-1">
                    {isMr ? 'कोणतेही मध्यस्थ नाहीत' : 'No middlemen'}
                  </div>
                </StaggerItem>
              </Stagger>

            </div>

            {/* Right Column: Hero Visual Artwork Card (100% Reliable Local SVG) */}
            <div className="lg:col-span-5 relative">
              <Reveal direction="left" delay={0.15} duration={0.8} className="relative mx-auto max-w-md lg:max-w-none">
                <Floating amount={12} duration={6}>
                
                {/* Brass & Terracotta Heritage Frame */}
                <motion.div
                  whileHover={{ scale: 1.015, rotate: -0.4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  className="relative rounded-3xl overflow-hidden border-4 border-gheeGold-400 shadow-2xl ring-brass bg-cream-200 aspect-[4/5] flex items-center justify-center"
                >
                  
                  {/* Local Photorealistic Farm Artwork with Dual SVG Fallback */}
                  <Image
                    src={heroImageSrc}
                    alt={isMr ? `${siteConfig.farmNameMr} - अस्सल देशी गोठा व दुग्ध व्यवसाय` : `${siteConfig.farmNameEn} - Traditional Dairy Farm`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                    priority
                    unoptimized
                    onError={() => setHeroImageError(true)}
                  />

                  {/* Gradient Overlay for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-farmGreen-950/75 via-transparent to-transparent pointer-events-none" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-farmGreen-950/90 backdrop-blur-md text-cream-50 text-xs font-bold flex items-center gap-2 border border-gheeGold-400 shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-gheeGold-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gheeGold-400" />
                    </span>
                    <span>{isMr ? 'महाराष्ट्रातील पारंपरिक गोठा' : 'Rural Maharashtra Farm'}</span>
                  </div>

                  {/* Bottom Interactive Contact & Trust Card */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-cream-50/95 backdrop-blur-md border-2 border-gheeGold-400 shadow-xl">
                    <div className="flex items-center justify-between mb-2 pb-2 border-b border-cream-200">
                      <div>
                        <div className="text-xs font-extrabold text-farmGreen-950 uppercase tracking-wide">
                          {isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}
                        </div>
                        <div className="text-[11px] text-earthBrown-700 font-medium">
                          {isMr ? 'शुद्ध दूध, तूप, पनीर व लोणी उपलब्ध' : 'Pure Milk, Ghee, Paneer & Butter'}
                        </div>
                      </div>
                      <div className="px-2 py-0.5 rounded-md bg-gheeGold-500 text-farmGreen-950 text-[10px] font-black uppercase">
                        {isMr ? 'ताजे उत्पादन' : 'Fresh Daily'}
                      </div>
                    </div>

                    {/* Dual Action Buttons directly inside image card */}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={callUrl}
                        onClick={handleCallClick}
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 text-xs font-bold shadow-sm active:scale-95 transition-all"
                        title={`Call ${siteConfig.phone}`}
                      >
                        <Phone className="w-3.5 h-3.5 text-gheeGold-400" />
                        <span>{isMr ? 'कॉल करा' : 'Call'}</span>
                      </a>

                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleWhatsAppClick}
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-cream-50 text-xs font-bold shadow-sm active:scale-95 transition-all"
                        title={`WhatsApp ${siteConfig.phone}`}
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-200" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </motion.div>
                </Floating>
              </Reveal>
            </div>

          </div>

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