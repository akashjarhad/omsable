'use client';

import React from 'react';
import { siteConfig } from '@/config/site';

interface FarmLogoProps {
  locale?: string;
  className?: string;
  variant?: 'full' | 'icon' | 'white';
}

export function FarmLogo({ locale = 'mr', className = '', variant = 'full' }: FarmLogoProps) {
  const farmName = locale === 'mr' ? siteConfig.farmNameMr : siteConfig.farmNameEn;
  const isWhite = variant === 'white';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Decorative Rural Dairy Emblem SVG */}
      <div className="relative flex-shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 border-gheeGold-500/70 shadow-sm bg-gradient-to-br from-cream-100 to-cream-200">
        <svg
          viewBox="0 0 100 100"
          className="w-8 h-8 md:w-9 md:h-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sun rays / morning sunrise in background */}
          <circle cx="50" cy="46" r="28" fill="#F5E3B7" fillOpacity="0.8" />
          <path d="M50 12 L50 20 M74 22 L68 28 M84 46 L76 46 M26 22 L32 28 M16 46 L24 46" stroke="#D79B42" strokeWidth="2.5" strokeLinecap="round" />

          {/* Rolling green hills of Maharashtra */}
          <path
            d="M10 75 Q32 55 50 68 Q68 55 90 75 L90 85 L10 85 Z"
            fill="#31513B"
          />
          <path
            d="M20 78 Q45 62 65 72 Q80 65 90 80 L90 85 L20 85 Z"
            fill="#3D654A"
          />

          {/* Traditional Milk Pot / Kalash / Handi */}
          <ellipse cx="50" cy="50" rx="14" ry="11" fill="#D79B42" stroke="#8B5130" strokeWidth="2" />
          <path d="M43 41 L57 41 L59 45 L41 45 Z" fill="#C07F28" stroke="#8B5130" strokeWidth="1.5" />
          <ellipse cx="50" cy="41" rx="7" ry="2.5" fill="#FAF6ED" stroke="#8B5130" strokeWidth="1.5" />
          {/* Milk droplet / cream overflow */}
          <path d="M49 41 C49 45 47 48 48 51 C49 53 51 53 52 51 C53 48 51 45 51 41 Z" fill="#FFFFFF" />

          {/* Wheat / Grass stalk flourish */}
          <path d="M26 68 Q29 52 35 44" stroke="#D79B42" strokeWidth="2" strokeLinecap="round" />
          <path d="M74 68 Q71 52 65 44" stroke="#D79B42" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {variant !== 'icon' && (
        <div className="flex flex-col">
          <span
            className={`font-heading text-lg md:text-xl font-bold tracking-tight leading-tight ${
              isWhite ? 'text-cream-50' : 'text-farmGreen-900'
            }`}
          >
            {farmName}
          </span>
          <span
            className={`text-[10px] md:text-xs font-medium tracking-wider uppercase ${
              isWhite ? 'text-gheeGold-300' : 'text-earthBrown-600'
            }`}
          >
            {locale === 'mr' ? 'अस्सल पारंपरिक दुग्धालय' : 'Pure Traditional Dairy Farm'}
          </span>
        </div>
      )}
    </div>
  );
}
