'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Milk, ShieldCheck, HeartHandshake, Truck, Sparkles, Award, CheckCircle2, Clock } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Reveal, Stagger, StaggerItem, Counter } from '@/components/common/motion';

interface WhyChooseFarmProps {
  locale: 'mr' | 'en';
}

export function WhyChooseFarm({ locale }: WhyChooseFarmProps) {
  const t = useTranslations('home');
  const isMr = locale === 'mr';

  const practices = [
    {
      icon: Milk,
      badge: isMr ? '१००% अस्सल' : '100% Pure',
      title: isMr ? 'थेट एकाच गोठ्यातून संकलन' : 'Single-Origin Farm Fresh',
      desc: isMr
        ? 'आमच्या स्वतःच्या गोठ्यातील निरोगी देशी गायी व म्हशींचे दूध. कोणत्याही बाहेरील दुधाची भेसळ नाही.'
        : 'Sourced exclusively from healthy cattle in our own farm with zero pooling or third-party adulteration.',
      highlight: isMr ? 'भेसळमुक्त हमी' : 'Pure Single Source',
    },
    {
      icon: Sparkles,
      badge: isMr ? 'पारंपरिक पद्धत' : 'Vedic Bilona',
      title: isMr ? 'लाकडी रवीचे बिलोना तूप' : 'Traditional Bilona Churning',
      desc: isMr
        ? 'दह्याची साय लाकडी रवीने घुसळून काढलेले अस्सल लोणी आणि मंद आचेवर कढवलेले सुवासिक दाणेदार साजूक तूप.'
        : 'Whole curd churned with wooden bilona to harvest pure white butter, slow-simmered into aromatic golden ghee.',
      highlight: isMr ? 'सुवासिक व दाणेदार' : 'Aromatic & Granular',
    },
    {
      icon: Clock,
      badge: isMr ? 'सकाळ-संध्याकाळ' : 'Twice Daily',
      title: isMr ? 'ताजी सकाळ-संध्याकाळ धार' : 'Morning & Evening Fresh Milking',
      desc: isMr
        ? 'दररोज सकाळ आणि संध्याकाळच्या ताज्या दुधाचे तात्काळ संकलन व त्वरित ग्राहकांपर्यंत वितरण.'
        : 'Freshly milked every morning and evening, instantly chilled to 4°C to seal peak taste and nutrition.',
      highlight: isMr ? '२ तासांत वितरण' : 'Fast Delivery',
    },
    {
      icon: HeartHandshake,
      badge: isMr ? 'थेट शेतकरी' : 'Direct Farm',
      title: isMr ? 'मध्यस्थांशिवाय थेट शेतकरी' : 'Direct Farmer Relationship',
      desc: isMr
        ? 'कोणताही मधला दलाल किंवा एजंट नाही. थेट शेतातून आपल्या स्वयंपाकघरापर्यंत शुद्धतेची खात्रीशीर परंपरा.'
        : 'No middlemen or cold storage hoarders. You speak directly with the dairy farm owner for honest pricing.',
      highlight: isMr ? 'थेट फोन व व्हॉट्सॲप' : 'Direct Owner Access',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-cream-50 via-cream-100 to-cream-50 relative overflow-hidden border-b border-cream-300">
      
      {/* Background Decorative Rings */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-gheeGold-300/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-farmGreen-300/10 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-rural-texture opacity-25 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-cream-50 text-farmGreen-900 border-2 border-gheeGold-400 shadow-sm mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{isMr ? 'शुद्धतेची ४ सुवर्ण सूत्रे' : 'Our 4 Pillars of Pure Dairy'}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-farmGreen-950 tracking-tight leading-tight">
            {isMr ? (
              <>
                {siteConfig.farmNameMr}च का <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">निवडावे?</span>
              </>
            ) : (
              <>
                Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">{siteConfig.farmNameEn}?</span>
              </>
            )}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-farmGreen-800 font-sans leading-relaxed font-medium">
            {isMr
              ? 'आम्ही केवळ दूध विकत नाही, तर आपल्या कुटुंबाच्या आरोग्यासाठी पारंपरिक अस्सल शुद्धतेची खात्री देतो.'
              : 'Rooted in traditional Maharashtrian dairy values with strict hygiene, honest pricing, and single-source cattle care.'}
          </p>
        </Reveal>

        {/* 4 Feature Cards */}
        <Stagger stagger={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {practices.map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem
                key={idx}
                className="group relative bg-cream-50 rounded-3xl p-7 border-2 border-cream-300 hover:border-gheeGold-400 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-2"
              >
                {/* Top Card Bar */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cream-100 to-gheeGold-100 border-2 border-gheeGold-400/80 flex items-center justify-center text-earthBrown-700 group-hover:scale-110 transition-transform shadow-inner">
                      <Icon className="w-7 h-7 text-earthBrown-700" />
                    </div>
                    <span className="text-xs font-bold text-farmGreen-900 bg-cream-200/90 px-3 py-1 rounded-full border border-cream-300">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-black text-farmGreen-950 mb-3 group-hover:text-farmGreen-800 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-farmGreen-900/85 leading-relaxed font-sans font-medium">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Highlight Tag */}
                <div className="mt-6 pt-4 border-t border-cream-200 flex items-center justify-between text-xs font-bold text-earthBrown-700">
                  <span className="flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {item.highlight}
                  </span>
                  <span className="text-gheeGold-600 text-sm">★</span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Animated Proof Stats Strip */}
        <Stagger stagger={0.12} className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: 100, suffix: '%', label: isMr ? 'शुद्ध व भेसळमुक्त' : 'Pure & Unadulterated' },
            { value: 2, suffix: 'x', label: isMr ? 'दररोज ताजी धार' : 'Fresh Milking Daily' },
            { value: 15, suffix: '+', label: isMr ? 'वर्षांचा अनुभव' : 'Years of Heritage' },
            { value: 500, suffix: '+', label: isMr ? 'समाधानी कुटुंबे' : 'Families Served' },
          ].map((stat, i) => (
            <StaggerItem
              key={i}
              className="rounded-3xl bg-cream-50 border-2 border-cream-300 p-5 text-center shadow-sm hover:shadow-elevated hover:border-gheeGold-400 transition-all"
            >
              <div className="font-heading text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-earthBrown-700 via-gheeGold-600 to-farmGreen-800">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-bold text-farmGreen-900">
                {stat.label}
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Farmer Trust Banner */}
        <Reveal className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-farmGreen-900 via-farmGreen-950 to-farmGreen-900 text-cream-50 border-2 border-gheeGold-400 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-14 h-14 rounded-2xl bg-gheeGold-500/20 border border-gheeGold-400 flex items-center justify-center text-2xl flex-shrink-0">
              🐄
            </div>
            <div>
              <div className="font-heading text-xl sm:text-2xl font-black text-cream-50">
                {isMr ? 'शुद्धतेची १००% पारदर्शकता' : '100% Pure Transparency Guarantee'}
              </div>
              <div className="text-xs sm:text-sm text-cream-200/90 font-sans mt-0.5">
                {isMr
                  ? `आमच्या फार्मला प्रत्यक्ष भेट द्या किंवा थेट कॉल करा: ${siteConfig.phone}`
                  : `Visit our cowshed anytime or connect directly with the owner at ${siteConfig.phone}`}
              </div>
            </div>
          </div>

          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gheeGold-500 hover:bg-gheeGold-600 text-farmGreen-950 font-black text-sm shadow-md transition-all active:scale-95 flex-shrink-0"
          >
            <span>{isMr ? 'फार्म मालकांशी बोला' : 'Speak with Farm Owner'}</span>
          </a>
        </Reveal>

      </div>
    </section>
  );
}