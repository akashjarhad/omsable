'use client';

import React from 'react';
import { Phone, AlertCircle, X, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface ContactPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: 'phone' | 'whatsapp';
}

export function ContactPromptModal({ isOpen, onClose, type = 'phone' }: ContactPromptModalProps) {
  const t = useTranslations('common');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-cream-50 border-2 border-gheeGold-400 rounded-2xl p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-farmGreen-700 hover:bg-cream-200 transition-colors"
          aria-label={t('close')}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gheeGold-100 border border-gheeGold-300 flex items-center justify-center text-earthBrown-700 flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-earthBrown-600" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-farmGreen-950">
              {t('contactNotConfiguredTitle')}
            </h3>
            <p className="mt-2 text-sm text-farmGreen-800 leading-relaxed">
              {t('contactNotConfiguredDesc')}
            </p>
          </div>
        </div>

        <div className="mt-5 p-3.5 bg-cream-200/80 rounded-xl border border-cream-300 text-xs text-earthBrown-800 font-mono">
          File: <span className="font-bold">src/config/site.ts</span><br/>
          Field: <span className="text-farmGreen-800 font-bold">{type === 'phone' ? 'phone: "+91 98XXXXXXXX"' : 'whatsapp: "+91 98XXXXXXXX"'}</span>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 font-medium hover:bg-farmGreen-900 transition-colors shadow-sm"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
}
