export type ProductCategory = 'milk' | 'ghee' | 'paneer' | 'curd' | 'butter' | 'other';

export const DAIRY_CATEGORIES: { id: ProductCategory; labelEn: string; labelMr: string }[] = [
  { id: 'milk', labelEn: 'Fresh Milk (दूध)', labelMr: 'ताजे दूध' },
  { id: 'ghee', labelEn: 'Desi Ghee (तूप)', labelMr: 'साजूक तूप' },
  { id: 'paneer', labelEn: 'Malai Paneer (पनीर)', labelMr: 'मलाई पनीर' },
  { id: 'curd', labelEn: 'Traditional Dahi / Curd (दही)', labelMr: 'पारंपरिक दही' },
  { id: 'butter', labelEn: 'White Butter / Loni (लोणी)', labelMr: 'पांढरे लोणी' },
  { id: 'other', labelEn: 'Other Dairy (Taak, Khoya, Mawa)', labelMr: 'इतर दुग्धजन्य (ताक, खवा)' },
];

export interface Product {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  shortDescriptionEn: string;
  shortDescriptionMr: string;
  descriptionEn: string;
  descriptionMr: string;
  category: ProductCategory;
  images: string[];
  packSizes: string[];
  price?: number | null;
  priceUnit?: string;
  available: boolean;
  featured: boolean;
  storageInformationEn?: string;
  storageInformationMr?: string;
  featuresEn?: string[];
  featuresMr?: string[];
}

export interface SiteConfig {
  farmNameEn: string;
  farmNameMr: string;
  sloganEn: string;
  sloganMr: string;
  ownerNameEn: string;
  ownerNameMr: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressEn: string;
  addressMr: string;
  locationStateEn: string;
  locationStateMr: string;
  googleMapsUrl: string;
  businessHoursEn: string;
  businessHoursMr: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  registration: {
    fssaiLicenseNumber: string;
    certificateImage?: string;
    noticeEn: string;
    noticeMr: string;
  };
  websiteDomain: string;
}

export interface WholesaleInquiryData {
  businessName: string;
  contactPerson: string;
  phoneNumber: string;
  businessCategory: string;
  requiredProduct: string;
  quantity: string;
  unit: string;
  deliveryLocation: string;
  purchaseFrequency: string;
  additionalRequirements?: string;
}

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleMr: string;
  category: 'farm' | 'animals' | 'products' | 'process' | 'activities';
  image: string;
  altEn: string;
  altMr: string;
}
