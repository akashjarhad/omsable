'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { isPhoneActive, isWhatsAppActive, getPhoneCallUrl, getWhatsAppUrl } from '@/lib/whatsapp';
import { siteConfig } from '@/config/site';
import { ContactPromptModal } from './ContactPromptModal';

interface MobileStickyContactBarProps {
  locale: 'mr' | 'en';
}

export function MobileStickyContactBar({ locale }: MobileStickyContactBarProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('phone');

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
      ? `नमस्कार, मला ${siteConfig.farmNameMr}विषयी व उत्पादनांविषयी माहिती हवी आहे.`
      : `Hello, I would like to inquire about products from ${siteConfig.farmNameEn}.`
  ) || `https://wa.me/919359595924`;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-cream-50/98 backdrop-blur-md border-t-2 border-gheeGold-400 p-2.5 px-4 shadow-elevated">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {/* Direct Mobile Dialer Call */}
          <a
            href={phoneUrl}
            onClick={handlePhoneClick}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 text-sm font-extrabold shadow-md active:scale-95 transition-transform border border-gheeGold-400"
            title={`Call ${siteConfig.phone}`}
          >
            <Phone className="w-4 h-4 text-gheeGold-400 flex-shrink-0" />
            <span className="truncate">{locale === 'mr' ? 'थेट फोन करा' : 'Call Owner'}</span>
          </a>

          {/* Direct WhatsApp Chat */}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-md active:scale-95 transition-transform border border-emerald-400"
            title={`WhatsApp ${siteConfig.phone}`}
          >
            <MessageCircle className="w-4 h-4 text-emerald-200 flex-shrink-0" />
            <span className="truncate">WhatsApp</span>
          </a>
        </div>
      </div>

      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}