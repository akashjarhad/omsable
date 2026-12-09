import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Building2, CheckCircle2, Truck, ShieldCheck, Clock, Award } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { WholesaleInquiryForm } from '@/components/wholesale/WholesaleInquiryForm';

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
    title: isMr ? 'घाऊक व व्यावसायिक दुग्ध पुरवठा' : 'Wholesale & Bulk Dairy Supply',
    description: isMr
      ? 'हॉटेल्स, रेस्टॉरंट्स, मिठाईवाले आणि केटरर्ससाठी ताजे दूध, साजूक तूप, मलाई पनीर आणि खवा यांचा थेट शेतातून खात्रीशीर पुरवठा.'
      : 'Wholesale and bulk dairy supply for hotels, restaurants, confectioners, and retail stores directly from the farm at fair farm-gate pricing.',
  };
}

export default async function WholesalePage(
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

  const targetAudiences = [
    isMr ? 'किराणा व स्थानिक डेअरी दुकाने' : 'Grocery & Neighborhood Dairy Retailers',
    isMr ? 'हॉटेल्स आणि रेस्टॉरंट्स (HoReCa)' : 'Hotels, Restaurants & Cafes',
    isMr ? 'मिठाई उत्पादक (हलवाई) व स्वीट मार्ट' : 'Sweet Marts & Confectioners (Halwais)',
    isMr ? 'कॅटरिंग आणि लग्न समारंभ आयोजक' : 'Wedding, Event & Party Caterers',
    isMr ? 'सोसायटी व मोठ्या वसाहतींमधील ग्रुप खरेदीदार' : 'Housing Societies & Bulk Community Buyers',
    isMr ? 'स्थानिक वितरक व घाऊक व्यापारी' : 'Local Wholesalers & Regional Distributors',
  ];

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gheeGold-100 text-earthBrown-800 border border-gheeGold-300 mb-3">
            <Building2 className="w-3.5 h-3.5 text-gheeGold-600" />
            <span>{isMr ? 'व्यावसायिक व घाऊक भागीदारी' : 'Commercial & Bulk Dairy Supply'}</span>
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-farmGreen-950 tracking-tight leading-tight">
            {isMr ? 'हॉटेल्स, मिठाईवाले व विक्रेत्यांसाठी थेट पुरवठा' : 'Bulk Dairy Supply for Retailers & HoReCa'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-farmGreen-800 font-sans leading-relaxed">
            {isMr
              ? 'नियमित, दर्जेदार आणि वाजवी घाऊक दरात थेट फार्मवरून दुग्ध उत्पादनांचा खात्रीशीर पुरवठा. थेट फार्म मालकांशी बोला आणि दीर्घकालीन करार करा.'
              : 'Direct single-source farm supply of fresh milk, pure ghee, malai paneer, and khoya at transparent farm-gate wholesale rates.'}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <div className="w-12 h-12 rounded-xl bg-farmGreen-100 flex items-center justify-center text-farmGreen-800 mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
              {isMr ? 'नियमित व वेळेवर डिलिव्हरी' : 'Guaranteed Morning Schedules'}
            </h3>
            <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
              {isMr
                ? 'सकाळच्या वेळी ठरलेल्या वेळेवर ताजी उत्पादने पोहोचवण्याची बांधिलकी. तुमचा व्यवसाय कधीही तुटवड्यामुळे थांबणार नाही.'
                : 'Punctual morning delivery ensures your kitchen, restaurant, or retail store is fully stocked before opening hours.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <div className="w-12 h-12 rounded-xl bg-gheeGold-100 flex items-center justify-center text-earthBrown-700 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
              {isMr ? 'स्थिर व भेसळमुक्त दर्जा' : 'Consistent Density & Purity'}
            </h3>
            <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
              {isMr
                ? 'दूध, पनीर आणि तुपाचा फॅट व दर्जा वर्षभर स्थिर राहतो, ज्यामुळे तुमच्या खाद्यपदार्थांची चव नेहमी एकसारखी उत्कृष्ट राहते.'
                : 'Consistent fat and SNF profiles mean your tea, gravies, and traditional sweets taste identical every single day.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <div className="w-12 h-12 rounded-xl bg-cream-300 flex items-center justify-center text-farmGreen-900 mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-farmGreen-950 mb-2">
              {isMr ? 'थेट शेतकरी दर फायदा' : 'Direct Farm-Gate Pricing'}
            </h3>
            <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans">
              {isMr
                ? 'कोणतेही मधले दलाल किंवा कमिशन नसल्यामुळे थेट फार्म मालकांशी वाजवी व परवडणाऱ्या दरावर करार करता येतो.'
                : 'No brokers, aggregators, or commissions. Direct commercial discussions with the farm owner for long-term win-win pricing.'}
            </p>
          </div>
        </div>

        {/* Target Partners List */}
        <div className="bg-cream-200/70 rounded-3xl p-8 border border-cream-300">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-farmGreen-950 mb-6 text-center">
            {isMr ? 'आमचे व्यावसायिक भागीदार कोण असू शकतात?' : 'Who We Partner With'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {targetAudiences.map((audience, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-cream-50 border border-cream-300">
                <CheckCircle2 className="w-4 h-4 text-farmGreen-700 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-farmGreen-900">
                  {audience}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wholesale Inquiry Form */}
        <div className="max-w-4xl mx-auto">
          <WholesaleInquiryForm locale={locale} />
        </div>

      </div>
    </div>
  );
}
