import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ShieldCheck, AlertCircle, FileText } from 'lucide-react';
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
    title: isMr ? 'गोपनीयता धोरण (Privacy Policy)' : 'Privacy Policy',
    description: isMr
      ? 'आमच्या वेबसाइटचे गोपनीयता धोरण आणि डेटा वापर माहिती.'
      : 'Privacy Policy and direct communication terms for our dairy farm website.',
  };
}

export default async function PrivacyPage(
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
  const farmName = isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn;

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cream-200 text-farmGreen-900 border border-cream-300">
            <FileText className="w-3.5 h-3.5 text-farmGreen-700" />
            <span>{isMr ? 'कायदेशीर व पारदर्शकता' : 'Legal & Transparency'}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-farmGreen-950 tracking-tight">
            {isMr ? 'गोपनीयता धोरण (Privacy Policy)' : 'Privacy Policy'}
          </h1>
          <p className="text-xs sm:text-sm text-farmGreen-800">
            {isMr ? 'अंतिम अद्यतन: नोव्हेंबर २०२६' : 'Last Updated: November 2026'}
          </p>
        </div>

        {/* Draft Notice Banner */}
        <div className="p-4 rounded-2xl bg-gheeGold-50 border-2 border-gheeGold-300 flex items-start gap-3 shadow-soft">
          <AlertCircle className="w-5 h-5 text-earthBrown-700 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-earthBrown-900 leading-relaxed font-sans">
            <strong>{isMr ? 'महत्त्वाची नोंद (Draft Notice):' : 'Important Note (Draft Notice):'}</strong>{' '}
            {isMr
              ? 'हे गोपनीयता धोरण मसुदा स्वरूपात तयार करण्यात आले असून फार्म मालकांनी प्रत्यक्ष व्यवसाय सुरू करण्यापूर्वी याचे पुनरावलोकन करणे आवश्यक आहे.'
              : 'This privacy policy is provided as a transparent draft template for owner review before commercial deployment.'}
          </div>
        </div>

        {/* Policy Content Sections */}
        <div className="bg-cream-50 rounded-3xl p-6 sm:p-10 border border-cream-300 shadow-soft space-y-8 font-sans text-farmGreen-900 text-sm sm:text-base leading-relaxed">
          
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-farmGreen-950 border-b border-cream-200 pb-2">
              {isMr ? '१. थेट संवाद आणि डेटा वापर' : '1. Direct Customer Inquiries & Communication'}
            </h2>
            <p>
              {isMr
                ? `आमची वेबसाइट (${siteConfig.websiteDomain}) कोणत्याही वापरकर्त्याचे लॉगिन, पासवर्ड, क्रेडिट कार्ड तपशील किंवा बँकिंग माहिती विचारत नाही किंवा साठवून ठेवत नाही. ग्राहक आणि घाऊक विक्रेते थेट फोन कॉल किंवा व्हॉट्सॲप (WhatsApp) याद्वारे ${farmName} च्या मालकांशी स्वतःच्या मर्जीने संपर्क साधतात.`
                : `Our website (${siteConfig.websiteDomain}) does not require, collect, or store user accounts, passwords, credit card numbers, or online banking information. All inquiries and orders are carried out directly between the customer and ${farmName} via standard telecommunications or WhatsApp.`}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-farmGreen-950 border-b border-cream-200 pb-2">
              {isMr ? '२. कोणताही डेटाबेस किंवा ऑनलाइन साठवणूक नाही' : '2. No Database or Server Storage'}
            </h2>
            <p>
              {isMr
                ? 'घाऊक चौकशी फॉर्मवर आपण भरलेली माहिती कोणत्याही सर्व्हरवर सेव्ह केली जात नाही. "व्हॉट्सॲपवर पाठवा" बटण दाबल्यावर ती केवळ तुमच्या स्वतःच्या व्हॉट्सॲप ॲपमध्ये पूर्व-लिखित संदेशाच्या स्वरूपात उघडली जाते. आपण तो संदेश पाठवायचा की नाही हे पूर्णपणे आपल्या नियंत्रणात असते.'
                : 'Information entered into our Wholesale Inquiry Form is not stored on any web server or database. Clicking the submit button simply formats a message on your own device and opens it in WhatsApp for you to review and send.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-farmGreen-950 border-b border-cream-200 pb-2">
              {isMr ? '३. तृतीय पक्ष सेवा व दुवे' : '3. Third-Party Services (Google Maps, WhatsApp)'}
            </h2>
            <p>
              {isMr
                ? 'आमची वेबसाइट Google Maps (स्थान दर्शवण्यासाठी) आणि WhatsApp (थेट चॅटसाठी) या बाह्य सेवांचे दुवे वापरू शकते. या सेवा वापरताना संबंधित कंपन्यांचे स्वतःचे गोपनीयता धोरण लागू राहील.'
                : 'We may embed Google Maps to provide directions to our farm, and provide deep links to WhatsApp. Use of these third-party platforms is subject to their respective privacy terms.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-farmGreen-950 border-b border-cream-200 pb-2">
              {isMr ? '४. संपर्क व शंका निवारण' : '4. Privacy Inquiries'}
            </h2>
            <p>
              {isMr
                ? `या धोरणाविषयी अथवा आपल्या डेटाविषयी काही शंका असल्यास आपण फार्म व्यवस्थापनाशी संपर्क साधू शकता. ईमेल: ${siteConfig.email} किंवा दिलेल्या फार्म पत्त्यावर संपर्क साधावा.`
                : `For questions regarding this draft policy or how your direct communications are handled, please contact farm management at ${siteConfig.email} or using the official contact address.`}
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
