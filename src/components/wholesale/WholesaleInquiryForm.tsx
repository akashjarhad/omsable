'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Phone, MessageCircle, Send, CheckCircle, AlertCircle, Building2, User, MapPin, Package, RotateCcw } from 'lucide-react';
import { WholesaleInquiryData } from '@/types';
import { isWhatsAppActive, generateWholesaleMessage, getWhatsAppUrl, isPhoneActive, getPhoneCallUrl } from '@/lib/whatsapp';
import { ContactPromptModal } from '@/components/layout/ContactPromptModal';

interface WholesaleInquiryFormProps {
  locale: 'mr' | 'en';
}

export function WholesaleInquiryForm({ locale }: WholesaleInquiryFormProps) {
  const t = useTranslations('wholesale');
  const tCommon = useTranslations('common');

  const [formData, setFormData] = useState<WholesaleInquiryData>({
    businessName: '',
    contactPerson: '',
    phoneNumber: '',
    businessCategory: 'grocery',
    requiredProduct: 'milkCow',
    quantity: '',
    unit: 'litres',
    deliveryLocation: '',
    purchaseFrequency: 'daily',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'phone' | 'whatsapp'>('whatsapp');
  const [submittedPreview, setSubmittedPreview] = useState<string | null>(null);

  const phoneActive = isPhoneActive();
  const whatsAppActive = isWhatsAppActive();

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.businessName.trim()) {
      newErrors.businessName = t('errorRequired');
    }
    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = t('errorRequired');
    }
    const cleanPhone = formData.phoneNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phoneNumber = t('errorPhone');
    }
    if (!formData.quantity.trim()) {
      newErrors.quantity = t('errorRequired');
    }
    if (!formData.deliveryLocation.trim()) {
      newErrors.deliveryLocation = t('errorRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Check if WhatsApp is configured
    if (!whatsAppActive) {
      setModalType('whatsapp');
      setModalOpen(true);
      return;
    }

    // Map localized options for human readable message
    const categoryLabels: Record<string, string> = {
      grocery: t('fieldCategoryOptions.grocery'),
      restaurant: t('fieldCategoryOptions.restaurant'),
      sweets: t('fieldCategoryOptions.sweets'),
      catering: t('fieldCategoryOptions.catering'),
      reseller: t('fieldCategoryOptions.reseller'),
      other: t('fieldCategoryOptions.other'),
    };

    const productLabels: Record<string, string> = {
      milkCow: t('fieldProductOptions.milkCow'),
      milkBuffalo: t('fieldProductOptions.milkBuffalo'),
      ghee: t('fieldProductOptions.ghee'),
      paneer: t('fieldProductOptions.paneer'),
      curd: t('fieldProductOptions.curd'),
      butter: t('fieldProductOptions.butter'),
      khoya: t('fieldProductOptions.khoya'),
      multiple: t('fieldProductOptions.multiple'),
    };

    const unitLabels: Record<string, string> = {
      litres: t('unitLitre'),
      kg: t('unitKg'),
      packets: t('unitPackets'),
    };

    const frequencyLabels: Record<string, string> = {
      daily: t('freqDaily'),
      weekly: t('freqWeekly'),
      bulk: t('freqBulk'),
      trial: t('freqTrial'),
    };

    const formattedData: WholesaleInquiryData = {
      businessName: formData.businessName,
      contactPerson: formData.contactPerson,
      phoneNumber: formData.phoneNumber,
      businessCategory: categoryLabels[formData.businessCategory] || formData.businessCategory,
      requiredProduct: productLabels[formData.requiredProduct] || formData.requiredProduct,
      quantity: formData.quantity,
      unit: unitLabels[formData.unit] || formData.unit,
      deliveryLocation: formData.deliveryLocation,
      purchaseFrequency: frequencyLabels[formData.purchaseFrequency] || formData.purchaseFrequency,
      additionalRequirements: formData.additionalRequirements,
    };

    const msg = generateWholesaleMessage(formattedData, locale);
    const url = getWhatsAppUrl(msg);

    if (url) {
      setSubmittedPreview(msg);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCallOwner = (e: React.MouseEvent) => {
    if (!phoneActive) {
      e.preventDefault();
      setModalType('phone');
      setModalOpen(true);
    }
  };

  const phoneUrl = getPhoneCallUrl() || '#';

  return (
    <>
      <div className="bg-cream-50 border-2 border-gheeGold-400 rounded-3xl p-6 md:p-10 shadow-elevated">
        
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-farmGreen-950">
                {t('formTitle')}
              </h2>
              <p className="mt-2 text-sm text-farmGreen-800 leading-relaxed max-w-2xl">
                {t('formSubtitle')}
              </p>
            </div>

            {/* Direct Phone button for immediate discussion */}
            <a
              href={phoneUrl}
              onClick={handleCallOwner}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 hover:bg-farmGreen-900 text-sm font-semibold shadow-sm transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 text-gheeGold-400" />
              <span>{tCommon('callOwner')}</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Row 1: Business Name & Contact Person */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldBusinessName')} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder={t('fieldBusinessNamePlaceholder')}
                  className={`w-full px-4 py-3 rounded-xl bg-cream-100 border ${
                    errors.businessName ? 'border-red-500' : 'border-cream-300'
                  } focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm`}
                />
                <Building2 className="w-4 h-4 text-farmGreen-700/50 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
              {errors.businessName && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.businessName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldContactPerson')} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  placeholder={t('fieldContactPersonPlaceholder')}
                  className={`w-full px-4 py-3 rounded-xl bg-cream-100 border ${
                    errors.contactPerson ? 'border-red-500' : 'border-cream-300'
                  } focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm`}
                />
                <User className="w-4 h-4 text-farmGreen-700/50 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
              {errors.contactPerson && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.contactPerson}</p>
              )}
            </div>
          </div>

          {/* Row 2: Phone Number & Business Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldPhone')} *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder={t('fieldPhonePlaceholder')}
                  className={`w-full px-4 py-3 rounded-xl bg-cream-100 border ${
                    errors.phoneNumber ? 'border-red-500' : 'border-cream-300'
                  } focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm`}
                />
                <Phone className="w-4 h-4 text-farmGreen-700/50 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
              {errors.phoneNumber && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.phoneNumber}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldCategory')} *
              </label>
              <select
                value={formData.businessCategory}
                onChange={(e) => setFormData({ ...formData, businessCategory: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 text-sm"
              >
                <option value="grocery">{t('fieldCategoryOptions.grocery')}</option>
                <option value="restaurant">{t('fieldCategoryOptions.restaurant')}</option>
                <option value="sweets">{t('fieldCategoryOptions.sweets')}</option>
                <option value="catering">{t('fieldCategoryOptions.catering')}</option>
                <option value="reseller">{t('fieldCategoryOptions.reseller')}</option>
                <option value="other">{t('fieldCategoryOptions.other')}</option>
              </select>
            </div>
          </div>

          {/* Row 3: Product Required, Quantity & Unit */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-1">
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldProduct')} *
              </label>
              <select
                value={formData.requiredProduct}
                onChange={(e) => setFormData({ ...formData, requiredProduct: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 text-sm"
              >
                <option value="milkCow">{t('fieldProductOptions.milkCow')}</option>
                <option value="milkBuffalo">{t('fieldProductOptions.milkBuffalo')}</option>
                <option value="ghee">{t('fieldProductOptions.ghee')}</option>
                <option value="paneer">{t('fieldProductOptions.paneer')}</option>
                <option value="curd">{t('fieldProductOptions.curd')}</option>
                <option value="butter">{t('fieldProductOptions.butter')}</option>
                <option value="khoya">{t('fieldProductOptions.khoya')}</option>
                <option value="multiple">{t('fieldProductOptions.multiple')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldQuantity')} *
              </label>
              <input
                type="text"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder={t('fieldQuantityPlaceholder')}
                className={`w-full px-4 py-3 rounded-xl bg-cream-100 border ${
                  errors.quantity ? 'border-red-500' : 'border-cream-300'
                } focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm`}
              />
              {errors.quantity && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.quantity}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldUnit')} *
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 text-sm"
              >
                <option value="litres">{t('unitLitre')}</option>
                <option value="kg">{t('unitKg')}</option>
                <option value="packets">{t('unitPackets')}</option>
              </select>
            </div>
          </div>

          {/* Row 4: Delivery Location & Frequency */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldLocation')} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.deliveryLocation}
                  onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                  placeholder={t('fieldLocationPlaceholder')}
                  className={`w-full px-4 py-3 rounded-xl bg-cream-100 border ${
                    errors.deliveryLocation ? 'border-red-500' : 'border-cream-300'
                  } focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm`}
                />
                <MapPin className="w-4 h-4 text-farmGreen-700/50 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
              {errors.deliveryLocation && (
                <p className="mt-1 text-xs text-red-600 font-medium">{errors.deliveryLocation}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {t('fieldFrequency')} *
              </label>
              <select
                value={formData.purchaseFrequency}
                onChange={(e) => setFormData({ ...formData, purchaseFrequency: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 text-sm"
              >
                <option value="daily">{t('freqDaily')}</option>
                <option value="weekly">{t('freqWeekly')}</option>
                <option value="bulk">{t('freqBulk')}</option>
                <option value="trial">{t('freqTrial')}</option>
              </select>
            </div>
          </div>

          {/* Row 5: Notes */}
          <div>
            <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
              {t('fieldNotes')}
            </label>
            <textarea
              rows={3}
              value={formData.additionalRequirements}
              onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
              placeholder={t('fieldNotesPlaceholder')}
              className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950 placeholder:text-farmGreen-800/40 text-sm"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-cream-50 font-bold text-base shadow-elevated transition-all active:scale-[0.99]"
            >
              <MessageCircle className="w-5 h-5 text-emerald-200" />
              <span>{t('submitButton')}</span>
            </button>
            
            <p className="mt-3 text-center text-xs text-farmGreen-800/70">
              {t('formNote')}
            </p>
          </div>

          {/* Message Preview Box if submitted */}
          {submittedPreview && (
            <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>{locale === 'mr' ? 'व्हॉट्सॲप संदेश तयार झाला आहे:' : 'WhatsApp Message Generated:'}</span>
              </div>
              <pre className="text-xs text-farmGreen-900 bg-white p-3 rounded-lg border border-emerald-100 whitespace-pre-wrap font-sans">
                {submittedPreview}
              </pre>
            </div>
          )}

        </form>

      </div>

      <ContactPromptModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
      />
    </>
  );
}
