'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { FarmLogo } from './FarmLogo';
import { LicenseBadge } from '@/components/common/LicenseBadge';
import { siteConfig } from '@/config/site';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from './ContactPromptModal';

interface FooterProps {
  locale: 'mr' | 'en';
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

  const farmName = locale === 'mr' ? siteConfig.farmNameMr : siteConfig.farmNameEn;
  const address = locale === 'mr' ? siteConfig.addressMr : siteConfig.addressEn;
  const businessHours = locale === 'mr' ? siteConfig.businessHoursMr : siteConfig.businessHoursEn;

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

  const phoneUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;
  const whatsAppUrl = getWhatsAppUrl(
    locale === 'mr' 
      ? 'नमस्कार, मला आपल्या डेअरी उत्पादनांविषयी माहिती हवी आहे.' 
      : 'Hello, I would like to inquire about your dairy products.'
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <footer className="bg-farmGreen-950 text-cream-100 border-t-4 border-gheeGold-500 pt-16 pb-28 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-farmGreen-800/80">
            
            {/* Column 1: Farm Brand & Ethos */}
            <div className="space-y-4">
              <FarmLogo locale={locale} variant="white" />
              <p className="text-sm text-cream-200/80 leading-relaxed font-sans pt-2">
                {t('tagline')}
              </p>
              <div className="pt-2 space-y-2">
                <LicenseBadge locale={locale} variant="footer" />
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-heading text-base font-bold text-cream-50 uppercase tracking-wider mb-4 border-b border-gheeGold-600/40 pb-2">
                {t('quickLinks')}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href={`/${locale}`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('home')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('products')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/about`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('about')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/wholesale`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors flex items-center gap-1 font-semibold text-gheeGold-300">
                    {tNav('wholesale')}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/gallery`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('gallery')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/our-process`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('process')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/contact`} className="text-cream-200/80 hover:text-gheeGold-400 transition-colors">
                    {tNav('contact')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Products Category Quick Access */}
            <div>
              <h3 className="font-heading text-base font-bold text-cream-50 uppercase tracking-wider mb-4 border-b border-gheeGold-600/40 pb-2">
                {t('productsList')}
              </h3>
              <ul className="space-y-2.5 text-sm text-cream-200/80">
                <li>
                  <Link href={`/${locale}/products?category=ghee`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryGhee')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products?category=milk`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryMilk')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products?category=paneer`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryPaneer')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products?category=curd`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryCurd')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products?category=butter`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryButter')}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/products?category=other`} className="hover:text-gheeGold-400 transition-colors">
                    {tCommon('categoryOther')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact & Direct Inquiries */}
            <div>
              <h3 className="font-heading text-base font-bold text-cream-50 uppercase tracking-wider mb-4 border-b border-gheeGold-600/40 pb-2">
                {t('contactInfo')}
              </h3>
              <ul className="space-y-3.5 text-sm text-cream-200/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gheeGold-400 mt-1 flex-shrink-0" />
                  <span>{address}</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-gheeGold-400 flex-shrink-0" />
                  <span>{businessHours}</span>
                </li>

                {/* Phone Link */}
                <li className="pt-2">
                  <a
                    href={phoneUrl}
                    onClick={handlePhoneClick}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                      phoneActive
                        ? 'bg-farmGreen-900 border border-farmGreen-700 text-cream-50 hover:bg-farmGreen-800'
                        : 'bg-farmGreen-900/50 border border-farmGreen-800 text-cream-300/60 hover:text-cream-200'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-gheeGold-400" />
                    <span>{phoneActive ? siteConfig.phone : `${tCommon('callOwner')} (Unset)`}</span>
                  </a>
                </li>

                {/* WhatsApp Link */}
                <li>
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                      whatsAppActive
                        ? 'bg-emerald-950 border border-emerald-800 text-emerald-100 hover:bg-emerald-900'
                        : 'bg-farmGreen-900/50 border border-farmGreen-800 text-cream-300/60 hover:text-cream-200'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>{whatsAppActive ? 'WhatsApp Chat' : `${tCommon('whatsAppInquiry')} (Unset)`}</span>
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar: Copyright, Privacy Policy, Farm State */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-300/60">
            <p>
              &copy; {new Date().getFullYear()} {farmName}. {t('allRightsReserved')}
            </p>

            <div className="flex items-center gap-4">
              <Link href={`/${locale}/privacy`} className="hover:text-gheeGold-300 transition-colors underline-offset-4 hover:underline">
                {tNav('privacy')}
              </Link>
              <span>•</span>
              <Link href={`/${locale}/admin`} className="hover:text-gheeGold-300 transition-colors underline-offset-4 hover:underline flex items-center gap-1">
                <span>🔐</span>
                <span>{locale === 'mr' ? 'ॲडमिन पॅनल' : 'Admin Panel'}</span>
              </Link>
              <span>•</span>
              <span>{locale === 'mr' ? 'महाराष्ट्र, भारत' : 'Maharashtra, India'}</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Contact Notice Modal */}
      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}
