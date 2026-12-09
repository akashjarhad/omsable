'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, ShieldCheck, Heart, Sparkles, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Reveal, Stagger, StaggerItem, Floating } from '@/components/common/motion';

interface AboutFarmPreviewProps {
  locale: 'mr' | 'en';
}

export function AboutFarmPreview({ locale }: AboutFarmPreviewProps) {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const isMr = locale === 'mr';
  const farmName = isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn;

  return (
    <section className="py-20 lg:py-28 bg-cream-50 border-b border-cream-300 relative overflow-hidden">
      
      {/* Decorative background touches */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-gheeGold-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Staggered Photorealistic Collage */}
          <Reveal direction="right" duration={0.8} className="lg:col-span-6 relative">
            <div className="relative">
              
              {/* Primary Main Photo (Photorealistic Maharashtrian Gotha) */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-gheeGold-400/90 shadow-2xl ring-brass aspect-[4/3] bg-cream-200">
                <Image
                  src="/images/farm/hero-dairy-farm.jpg"
                  alt={isMr ? 'त्रिमूर्ती डेअरी फार्म - गोठा व गोधन' : 'Trimurti Dairy Farm cattle and rural landscape'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-farmGreen-950/70 via-transparent to-transparent pointer-events-none" />

                {/* Floating Farm Origin Pill */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-cream-50/95 backdrop-blur-md border border-cream-300 shadow-lg">
                  <div className="flex items-center gap-2 text-earthBrown-700 font-bold text-xs">
                    <MapPin className="w-3.5 h-3.5 text-earthBrown-600" />
                    <span>{isMr ? 'महाराष्ट्र ग्रामीण परिसर' : 'Rural Maharashtra, India'}</span>
                  </div>
                  <div className="text-sm font-extrabold text-farmGreen-950 mt-0.5">
                    {isMr ? 'पारंपरिक गोठा व मुक्तसंचार संगोपन' : 'Compassionate Open Shelter Cattle Care'}
                  </div>
                </div>
              </div>

              {/* Staggered Secondary Floating Photo (Pure Desi Cow Ghee & Bilona) */}
              <Floating amount={14} duration={5} className="hidden sm:block absolute -bottom-8 -right-6 w-52 h-52 rounded-3xl overflow-hidden border-4 border-cream-50 shadow-2xl bg-cream-100">
                <Image
                  src="/images/products/pure-desi-cow-ghee.jpg"
                  alt="Pure Desi Cow Ghee"
                  fill
                  sizes="200px"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-cream-50 text-[11px] font-extrabold leading-tight">
                  {isMr ? 'अस्सल बिलोना साजूक तूप' : 'Authentic Bilona Ghee'}
                </div>
              </Floating>

              {/* Experience Badge */}
              <Floating amount={8} duration={4.5} delay={0.4} className="absolute -top-4 -left-4 px-4 py-2 rounded-2xl bg-farmGreen-900 text-cream-50 text-xs font-black shadow-elevated border-2 border-gheeGold-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gheeGold-400" />
                <span>{isMr ? '१००% शुद्धतेचा वसा' : 'Pure Dairy Heritage'}</span>
              </Floating>

            </div>
          </Reveal>

          {/* Right Column: Story & Farm Narrative */}
          <Reveal direction="left" delay={0.1} className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-gheeGold-100 text-earthBrown-800 border border-gheeGold-300 mb-3">
                <Heart className="w-3.5 h-3.5 text-earthBrown-600" />
                <span>{isMr ? 'आमची गोष्ट व परंपरा' : 'Our Story & Philosophy'}</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-farmGreen-950 tracking-tight leading-tight">
                {isMr ? (
                  <>
                    शुद्धतेची परंपरा, आपल्या <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">हक्काच्या गोठ्यातून</span>
                  </>
                ) : (
                  <>
                    Authentic Heritage from <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">Our Trusted Farm</span>
                  </>
                )}
              </h2>

              <p className="mt-3 text-base sm:text-lg font-bold text-earthBrown-700 font-sans">
                {isMr
                  ? `${farmName} — अस्सल गावरान चव आणि शुद्धतेचे प्रतीक.`
                  : `${farmName} — Dedicated to honest, unadulterated dairy craftsmanship.`}
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-farmGreen-900 leading-relaxed font-sans font-medium">
              <p>
                {isMr
                  ? 'आमच्या शेतात देशी गायी व उच्च प्रतीच्या म्हशींचे प्रेमपूर्वक संगोपन केले जाते. हिरवा पौष्टिक चारा, स्वच्छ पाणी आणि मुक्तसंचार यामुळे दुधाची गुणवत्ता आणि चव अद्वितीय राहते.'
                  : 'We care for our cows and buffaloes with holistic, open-paddock farming. Fed on natural green fodder, freshwater, and clean open shelters, our cattle yield rich, wholesome milk with superior natural fat.'}
              </p>
              <p>
                {isMr
                  ? 'आम्ही दुधात पाण्याचा एक थेंबही मिसळत नाही, कोणतीही पावडर किंवा केमिकल वापरत नाही. जे आम्ही स्वतः पितो, तेच विश्वासाने आपल्यापर्यंत पोहोचवतो.'
                  : 'We never add thickeners, vegetable oils, or milk powders. What we consume with pride in our own household is what we deliver to your family.'}
              </p>
            </div>

            {/* Farm Values List */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold text-farmGreen-950">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-cream-100/90 border border-cream-300 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{isMr ? 'दररोज ताजे धारोष्ण दूध' : 'Twice daily fresh milking'}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-cream-100/90 border border-cream-300 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{isMr ? 'पारंपरिक लाकडी बिलोना मंथन' : 'Traditional wooden Bilona'}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-cream-100/90 border border-cream-300 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{isMr ? 'कोणतीही रासायनिक भेसळ नाही' : 'Zero chemicals or preservatives'}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-cream-100/90 border border-cream-300 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{isMr ? 'थेट शेतकरी - ग्राहक विश्वास' : 'Direct from farm to doorstep'}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-black text-sm shadow-md transition-all active:scale-95 border border-gheeGold-400"
              >
                <span>{isMr ? 'आमच्या गोठ्याविषयी अधिक जाणून घ्या' : 'Learn More About Our Farm'}</span>
                <ArrowRight className="w-4 h-4 text-gheeGold-400" />
              </Link>
            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
}