import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { locales, Locale } from '@/i18n/request';
import { siteConfig } from '@/config/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyContactBar } from '@/components/layout/MobileStickyContactBar';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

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
  const title = isMr
    ? `${siteConfig.farmNameMr} | ${siteConfig.sloganMr}`
    : `${siteConfig.farmNameEn} | ${siteConfig.sloganEn}`;
  const description = isMr
    ? 'महाराष्ट्रातील अस्सल पारंपरिक दुग्धालय. साजूक बिलोना तूप, ताजे धारोष्ण दूध, मलाई पनीर, पांढरे लोणी आणि घाऊक दुग्ध पुरवठा थेट शेतातून.'
    : 'Traditional Maharashtrian dairy farm offering pure Bilona Desi cow ghee, fresh unadulterated milk, malai paneer, and wholesale dairy supply directly from the farm.';

  return {
    title: {
      template: `%s | ${isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}`,
      default: title,
    },
    description,
    keywords: [
      'Dairy Farm Maharashtra',
      'Desi Cow Ghee',
      'Bilona Ghee',
      'Fresh Milk Supply Pune Satara',
      'Malai Paneer Wholesale',
      'अस्सल देशी गायीचे तूप',
      'ताजे दूध',
      'घाऊक डेअरी पुरवठा'
    ],
    metadataBase: new URL(siteConfig.websiteDomain),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'mr': '/mr',
        'en': '/en',
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn,
      locale: isMr ? 'mr_IN' : 'en_IN',
      type: 'website',
      images: [
        {
          url: '/images/farm/hero-dairy-farm.jpg',
          width: 1200,
          height: 630,
          alt: isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn,
        },
      ],
    },
  };
}

export default async function LocaleLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }
) {
  const params = await props.params;

  const {
    locale
  } = params;

  const {
    children
  } = props;

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="flex flex-col min-h-screen bg-cream-100 text-farmGreen-950 antialiased selection:bg-gheeGold-200 selection:text-farmGreen-900">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header locale={locale as 'mr' | 'en'} />
          <main className="flex-grow pb-16 md:pb-0">
            {children}
          </main>
          <Footer locale={locale as 'mr' | 'en'} />
          <MobileStickyContactBar locale={locale as 'mr' | 'en'} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
