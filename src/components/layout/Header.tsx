'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { FarmLogo } from './FarmLogo';
import { siteConfig } from '@/config/site';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from './ContactPromptModal';

interface HeaderProps {
  locale: 'mr' | 'en';
}

export function Header({ locale }: HeaderProps) {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

  // Switch locale while preserving subpath
  const switchLocale = (newLocale: 'mr' | 'en') => {
    if (newLocale === locale) return;
    const segments = pathname.split('/');
    if (segments[1] === 'mr' || segments[1] === 'en') {
      segments[1] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    const newPath = segments.join('/') || `/${newLocale}`;
    router.push(newPath);
  };

  const navLinks = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/products`, label: t('products') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/wholesale`, label: t('wholesale'), highlight: true },
    { href: `/${locale}/gallery`, label: t('gallery') },
    { href: `/${locale}/our-process`, label: t('process') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  const handleCallClick = (e: React.MouseEvent) => {
    if (!isPhoneActive()) {
      e.preventDefault();
      setModalType('phone');
      setModalOpen(true);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    if (!isWhatsAppActive()) {
      e.preventDefault();
      setModalType('whatsapp');
      setModalOpen(true);
    }
  };

  const callUrl = getPhoneCallUrl() || `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`;
  const whatsAppUrl = getWhatsAppUrl(
    locale === 'mr'
      ? `नमस्कार, मला ${siteConfig.farmNameMr}विषयी व ताज्या उत्पादनांविषयी माहिती हवी आहे.`
      : `Hello, I would like to inquire about fresh dairy products from ${siteConfig.farmNameEn}.`
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-cream-50/98 backdrop-blur-md border-b border-cream-300 shadow-sm">
        {/* Top traditional accent bar */}
        <div className="h-1 bg-gradient-to-r from-farmGreen-800 via-gheeGold-500 to-earthBrown-700" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link href={`/${locale}`} className="focus:outline-none focus:ring-2 focus:ring-farmGreen-700 rounded-lg p-0.5 flex-shrink-0">
              <FarmLogo locale={locale} />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== `/${locale}` && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                      isActive
                        ? 'bg-farmGreen-800 text-cream-50 shadow-sm'
                        : link.highlight
                        ? 'text-earthBrown-800 bg-gheeGold-100 hover:bg-gheeGold-200'
                        : 'text-farmGreen-900 hover:bg-cream-200 hover:text-farmGreen-950'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Language Switcher, Direct Call & WhatsApp Buttons */}
            <div className="hidden md:flex items-center gap-2">
              {/* Language Switcher */}
              <div className="flex items-center rounded-xl p-1 bg-cream-200 border border-cream-300 shadow-inner">
                <button
                  type="button"
                  onClick={() => switchLocale('mr')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                    locale === 'mr'
                      ? 'bg-farmGreen-800 text-cream-50 shadow-sm'
                      : 'text-farmGreen-900 hover:text-farmGreen-950'
                  }`}
                  aria-label="Switch to Marathi"
                >
                  मराठी
                </button>
                <button
                  type="button"
                  onClick={() => switchLocale('en')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                    locale === 'en'
                      ? 'bg-farmGreen-800 text-cream-50 shadow-sm'
                      : 'text-farmGreen-900 hover:text-farmGreen-950'
                  }`}
                  aria-label="Switch to English"
                >
                  EN
                </button>
              </div>

              {/* Call Now Button - Native Phone Dialer */}
              <a
                href={callUrl}
                onClick={handleCallClick}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 hover:bg-farmGreen-900 text-xs sm:text-sm font-extrabold shadow-sm transition-all active:scale-95 border border-gheeGold-400"
                title={`Call ${siteConfig.phone}`}
              >
                <Phone className="w-4 h-4 text-gheeGold-400" />
                <span>{locale === 'mr' ? 'कॉल करा' : 'Call Now'}</span>
              </a>

              {/* WhatsApp Button - Direct WhatsApp Chat */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 text-xs sm:text-sm font-extrabold shadow-sm transition-all active:scale-95 border border-emerald-400"
                title={`WhatsApp ${siteConfig.phone}`}
              >
                <MessageCircle className="w-4 h-4 text-emerald-200" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-1.5 md:hidden">
              {/* Quick Mobile Call Icon (redirects to dialer) */}
              <a
                href={callUrl}
                onClick={handleCallClick}
                className="p-2.5 rounded-xl bg-farmGreen-800 text-cream-50 shadow-sm active:scale-95 flex items-center justify-center border border-gheeGold-400"
                aria-label="Call Now"
                title={`Call ${siteConfig.phone}`}
              >
                <Phone className="w-4 h-4 text-gheeGold-400" />
              </a>

              {/* Quick Mobile WhatsApp Icon (redirects to WhatsApp) */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="p-2.5 rounded-xl bg-emerald-700 text-white shadow-sm active:scale-95 flex items-center justify-center border border-emerald-400"
                aria-label="WhatsApp"
                title={`WhatsApp ${siteConfig.phone}`}
              >
                <MessageCircle className="w-4 h-4 text-emerald-200" />
              </a>

              {/* Mobile Language Switcher Pill */}
              <button
                onClick={() => switchLocale(locale === 'mr' ? 'en' : 'mr')}
                className="px-2.5 py-1.5 rounded-xl bg-cream-200 border border-cream-300 text-xs font-bold text-farmGreen-900"
                aria-label="Switch Language"
              >
                {locale === 'mr' ? 'मराठी' : 'EN'}
              </button>

              {/* Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-farmGreen-900 hover:bg-cream-200 transition-colors focus:outline-none focus:ring-2 focus:ring-farmGreen-700"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-cream-50 border-b border-cream-300 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== `/${locale}` && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-farmGreen-800 text-cream-50'
                        : link.highlight
                        ? 'text-earthBrown-800 bg-gheeGold-50 font-bold'
                        : 'text-farmGreen-900 hover:bg-cream-200'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 pt-5 border-t border-cream-300 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-sm font-semibold text-farmGreen-900">{tCommon('language')}:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { switchLocale('mr'); setMobileMenuOpen(false); }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold ${
                      locale === 'mr' ? 'bg-farmGreen-800 text-cream-50' : 'bg-cream-200 text-farmGreen-900'
                    }`}
                  >
                    मराठी
                  </button>
                  <button
                    onClick={() => { switchLocale('en'); setMobileMenuOpen(false); }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold ${
                      locale === 'en' ? 'bg-farmGreen-800 text-cream-50' : 'bg-cream-200 text-farmGreen-900'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              {/* Call Now & WhatsApp Options Side-by-Side in Mobile Drawer */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={callUrl}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleCallClick(e);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-farmGreen-800 text-cream-50 font-black text-sm shadow-md active:scale-95 border border-gheeGold-400"
                >
                  <Phone className="w-4 h-4 text-gheeGold-400" />
                  <span>{locale === 'mr' ? 'कॉल करा' : 'Call Now'}</span>
                </a>

                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleWhatsAppClick(e);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700 text-white font-black text-sm shadow-md active:scale-95 border border-emerald-400"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Unconfigured Contact Notice Modal */}
      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}