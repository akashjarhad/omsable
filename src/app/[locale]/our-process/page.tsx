import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Milk, ThermometerSnowflake, Sparkles, PackageCheck, Truck, ShieldCheck, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;

  const {
    locale
  } = params;

  const isMr = locale === 'mr';
  return {
    title: isMr ? 'आमची दुग्ध उत्पादन प्रक्रिया' : 'Our Dairy Production Process',
    description: isMr
      ? 'गोठ्यातील धार काढण्यापासून ते आपल्या घरापर्यंत ताजेपणा कसा जपला जातो, याची पारदर्शक ओळख.'
      : 'Learn how we collect fresh milk, perform traditional Bilona churning, and safeguard dairy freshness with hygiene.',
  };
}

export default async function ProcessPage(
  props: {
    params: Promise<{ locale: 'mr' | 'en' }>;
  }
) {
  const params = await props.params;

  const {
    locale
  } = params;

  setRequestLocale(locale);
  const isMr = locale === 'mr';

  const steps = [
    {
      num: '01',
      icon: Milk,
      title: isMr ? 'स्वच्छ व नैसर्गिक दूध संकलन' : 'Gentle & Hygienic Milking',
      desc: isMr
        ? 'दररोज सकाळी आणि संध्याकाळी जनावरांची कास कोमट पाण्याने स्वच्छ धुवून धार काढली जाते. स्वच्छता व जनावरांच्या आरोग्याला सर्वोच्च प्राधान्य दिले जाते.'
        : 'Twice daily at dawn and dusk, cattle udders are gently cleansed with clean warm water before milking. Animal welfare and hygienic milk buckets are maintained rigorously.',
      image: '/images/products/fresh-cow-milk.jpg',
    },
    {
      num: '02',
      icon: ThermometerSnowflake,
      title: isMr ? 'तातडीने ४°C वर चिल्लिंग' : 'Instant Chilling at 4°C',
      desc: isMr
        ? 'दूध निघाल्यावर काही मिनिटांच्या आत बल्क मिल्क कुलर (BMC) मध्ये ४ अंश सेल्सिअसवर थंड केले जाते, ज्यामुळे जिवाणूंची वाढ थांबून दुधाचा नैसर्गिक ताजेपणा आणि गोडवा टिकून राहतो.'
        : 'Directly after milking, milk is passed through stainless steel chillers to bring temperature down to 4°C within minutes, naturally preventing souring without artificial preservatives.',
      image: '/images/farm/hero-dairy-farm.jpg',
    },
    {
      num: '03',
      icon: Sparkles,
      title: isMr ? 'पारंपरिक विरजण व बिलोना घुसळण' : 'Traditional Curdling & Bilona Churning',
      desc: isMr
        ? 'तुपासाठी दुधाचे दही लावून मातीच्या किंवा स्टेनलेस स्टीलच्या पात्रात लाकडी रवीने घुसळले जाते. वेगळे केलेले लोणी मंद आचेवर पितळी कढईत कढवून दाणेदार साजूक तूप तयार होते.'
        : 'Whole milk is naturally cultured into curd and churned with two-way wooden churners. White makkhan is separated and slowly clarified on low heat in brass pans for golden granular ghee.',
      image: '/images/products/pure-desi-cow-ghee.jpg',
    },
    {
      num: '04',
      icon: PackageCheck,
      title: isMr ? 'ताजे पनीर व खवा निर्मिती' : 'Fresh Paneer & Khoya Preparation',
      desc: isMr
        ? 'पनीर तयार करताना शुद्ध दुधाचा वापर करून नैसर्गिक पद्धतीने फाडले जाते. कोणताही मैदा किंवा स्टार्च न मिसळता मऊ मलाई पनीर तयार होते. खवा मंद आचेवर दूध आटवून बनवला जातो.'
        : 'Fresh paneer is prepared daily by gently coagulating hot whole milk without cornstarch or animal rennet. Pure khoya is slowly reduced in open pans for maximum sweetness and aroma.',
      image: '/images/products/fresh-malai-paneer.jpg',
    },
    {
      num: '05',
      icon: Truck,
      title: isMr ? 'स्वच्छ पॅकिंग व थेट डिलिव्हरी' : 'Clean Packaging & Direct Supply',
      desc: isMr
        ? 'अन्न-दर्जाच्या (Food Grade) स्वच्छ बरण्या, कॅन व पाऊचमध्ये पॅकिंग करून थेट ग्राहकांना आणि व्यावसायिकांना वेळेत वितरण केले जाते.'
        : 'Sealed into food-grade hygienic containers, glass jars for ghee, and sanitized stainless-steel cans for wholesale buyers, dispatched promptly for maximum freshness.',
      image: '/images/products/authentic-white-butter.jpg',
    },
  ];

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider block mb-2">
            {isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight">
            {isMr ? 'आमची दुग्ध उत्पादन प्रक्रिया' : 'Our Dairy Production Process'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-farmGreen-800 font-sans leading-relaxed">
            {isMr
              ? 'गोठ्यातील धार काढण्यापासून ते आपल्या घरापर्यंत ताजेपणा कसा जपला जातो, याची पारदर्शक ओळख.'
              : 'From gentle dawn milking to temperature-controlled storage, explore our verified traditional practices.'}
          </p>
        </div>

        {/* Verified Notice */}
        <div className="max-w-2xl mx-auto p-4 bg-cream-50 border border-farmGreen-300 rounded-2xl flex items-center gap-3 text-xs sm:text-sm text-farmGreen-900 shadow-soft">
          <ShieldCheck className="w-5 h-5 text-farmGreen-700 flex-shrink-0" />
          <span>
            {isMr
              ? 'आम्ही केवळ फार्मवर प्रत्यक्ष अमलात येणाऱ्या उत्पादन पद्धतींची माहिती प्रकाशित करतो.'
              : 'We publish strictly verified production procedures actually practiced on our farm.'}
          </span>
        </div>

        {/* Step-by-Step Timeline / Cards */}
        <div className="space-y-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isEven = idx % 2 === 1;

            return (
              <div
                key={step.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-cream-50 rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-soft"
              >
                {/* Image Column */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-cream-300 shadow-inner bg-cream-200">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-farmGreen-950/80 text-gheeGold-400 font-mono font-bold text-sm backdrop-blur-sm">
                      {step.num}
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-7 space-y-4 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gheeGold-100 flex items-center justify-center text-earthBrown-700">
                      <Icon className="w-5 h-5 text-earthBrown-600" />
                    </div>
                    <span className="text-xs font-bold text-earthBrown-700 uppercase tracking-wider">
                      {isMr ? `टप्पा ${step.num}` : `Stage ${step.num}`}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-farmGreen-950">
                    {step.title}
                  </h3>

                  <p className="text-sm sm:text-base text-farmGreen-900/90 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
