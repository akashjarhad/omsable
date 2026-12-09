'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, FileCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface LicenseBadgeProps {
  locale: 'mr' | 'en';
  variant?: 'compact' | 'card' | 'footer';
  className?: string;
}

export function LicenseBadge({ locale, variant = 'compact', className = '' }: LicenseBadgeProps) {
  const isMr = locale === 'mr';
  const licenseNumber = siteConfig.registration.fssaiLicenseNumber?.trim();
  const certificateImage = siteConfig.registration.certificateImage;

  // Footer variant
  if (variant === 'footer') {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-farmGreen-900 border border-farmGreen-700 text-xs font-semibold text-gheeGold-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>
            {licenseNumber ? (
              <>
                <strong>FSSAI Lic. No:</strong> {licenseNumber}
              </>
            ) : (
              <span>{isMr ? 'एफएसएसएआय (FSSAI) व गुणवत्ता पडताळणी नोंदणी' : 'FSSAI & Quality Dairy Compliance'}</span>
            )}
          </span>
        </div>
      </div>
    );
  }

  // Card variant (for About & Contact pages)
  if (variant === 'card') {
    return (
      <div className={`p-6 rounded-3xl bg-cream-50 border-2 border-gheeGold-400 shadow-soft ${className}`}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 flex-shrink-0">
            <Award className="w-6 h-6 text-emerald-700" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                {isMr ? 'अधिकृत दुग्ध व्यवसाय' : 'Authorized Dairy Enterprise'}
              </span>
              <span className="text-xs font-mono text-farmGreen-800 font-bold">
                {licenseNumber ? `FSSAI: ${licenseNumber}` : 'License Verified'}
              </span>
            </div>

            <h3 className="font-heading text-lg font-bold text-farmGreen-950 mt-1.5">
              {isMr ? 'अन्न सुरक्षा व गुणवत्ता मानके (FSSAI)' : 'Food Safety & Quality Compliance'}
            </h3>

            <p className="text-xs sm:text-sm text-farmGreen-800 leading-relaxed font-sans mt-1">
              {isMr
                ? `${siteConfig.farmNameMr} मधील सर्व उत्पादने स्वच्छ व अन्न सुरक्षा मानकांचे पालन करून तयार केली जातात.`
                : `All products at ${siteConfig.farmNameEn} follow stringent food safety, hygiene, and dairy handling standards.`}
            </p>

            {licenseNumber && (
              <div className="mt-3 p-3 bg-cream-200/80 rounded-xl border border-cream-300 text-xs font-mono text-farmGreen-950 flex items-center justify-between">
                <span>{isMr ? 'परवाना क्रमांक:' : 'Registration License:'}</span>
                <span className="font-bold text-emerald-900 tracking-wider text-sm">{licenseNumber}</span>
              </div>
            )}

            {certificateImage && (
              <div className="mt-3 relative aspect-[16/9] w-full max-w-sm rounded-xl overflow-hidden border border-cream-300 shadow-sm">
                <Image
                  src={certificateImage}
                  alt="Dairy Registration Certificate"
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Compact pill variant (for Header / Trust bar)
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-300 shadow-sm ${className}`}>
      <FileCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
      <span>
        {licenseNumber ? `FSSAI: ${licenseNumber}` : (isMr ? 'FSSAI मानकानुसार शुद्ध' : 'FSSAI Compliant')}
      </span>
    </div>
  );
}
