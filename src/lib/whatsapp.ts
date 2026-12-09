import { siteConfig, isContactConfigured } from '@/config/site';
import { WholesaleInquiryData } from '@/types';

/**
 * Clean and format Indian phone number for wa.me URL
 * Defaults to country code 91 if 10-digit number is passed.
 */
export function formatWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

/**
 * Format phone for tel: links
 */
export function formatTelLink(phone: string): string {
  const cleaned = phone.trim().replace(/\s+/g, '');
  return `tel:${cleaned}`;
}

/**
 * Check if the farm's phone is ready for calls
 */
export function isPhoneActive(): boolean {
  return isContactConfigured(siteConfig.phone);
}

/**
 * Check if the farm's WhatsApp is ready for inquiries
 */
export function isWhatsAppActive(): boolean {
  return isContactConfigured(siteConfig.whatsapp);
}

/**
 * Generates direct product inquiry message for WhatsApp
 */
export function generateProductInquiryMessage(
  productName: string,
  locale: 'mr' | 'en' = 'mr'
): string {
  if (locale === 'mr') {
    return `नमस्कार, मला तुमच्या फार्मच्या "${productName}" या उत्पादनाविषयी माहिती हवी आहे आणि ऑर्डर करायची आहे. कृपया उपलब्ध पॅकिंग आणि दर सांगा.`;
  }
  return `Hello, I am interested in inquiring about "${productName}" from your dairy farm. Please share packing sizes, pricing, and availability details.`;
}

/**
 * Generates wholesale inquiry message for WhatsApp
 */
export function generateWholesaleMessage(
  data: WholesaleInquiryData,
  locale: 'mr' | 'en' = 'mr'
): string {
  if (locale === 'mr') {
    return `*घाऊक / व्यावसायिक दुग्धजन्य चौकशी (Wholesale Inquiry)*\n` +
      `--------------------------------\n` +
      `🏢 व्यवसायाचे नाव: ${data.businessName}\n` +
      `👤 संपर्क व्यक्ती: ${data.contactPerson}\n` +
      `📞 संपर्क क्रमांक: ${data.phoneNumber}\n` +
      `🏷️ व्यवसायाचा प्रकार: ${data.businessCategory}\n` +
      `🥛 आवश्यक उत्पादन: ${data.requiredProduct}\n` +
      `📦 प्रमाण / प्रमाण: ${data.quantity} ${data.unit}\n` +
      `📍 डिलिव्हरी ठिकाण: ${data.deliveryLocation}\n` +
      `🔄 खरेदी वारंवारता: ${data.purchaseFrequency}\n` +
      (data.additionalRequirements ? `📝 इतर तपशील: ${data.additionalRequirements}\n` : '') +
      `--------------------------------\n` +
      `कृपया घाऊक दर आणि पुरवठ्याची माहिती द्या. धन्यवाद!`;
  }

  return `*Wholesale / Bulk Dairy Inquiry*\n` +
    `--------------------------------\n` +
    `🏢 Business Name: ${data.businessName}\n` +
    `👤 Contact Person: ${data.contactPerson}\n` +
    `📞 Phone Number: ${data.phoneNumber}\n` +
    `🏷️ Business Category: ${data.businessCategory}\n` +
    `🥛 Required Product: ${data.requiredProduct}\n` +
    `📦 Required Quantity: ${data.quantity} ${data.unit}\n` +
    `📍 Delivery Location: ${data.deliveryLocation}\n` +
    `🔄 Purchase Frequency: ${data.purchaseFrequency}\n` +
    (data.additionalRequirements ? `📝 Additional Notes: ${data.additionalRequirements}\n` : '') +
    `--------------------------------\n` +
    `Please share your wholesale rate card and supply terms. Thank you!`;
}

/**
 * Builds the complete wa.me URL
 * Returns null if WhatsApp number is not yet configured.
 */
export function getWhatsAppUrl(messageText: string): string | null {
  if (!isWhatsAppActive()) {
    return null;
  }
  const formattedNumber = formatWhatsAppNumber(siteConfig.whatsapp);
  return `https://wa.me/${formattedNumber}?text=${encodeURIComponent(messageText)}`;
}

/**
 * Builds the tel: URL
 * Returns null if Phone number is not yet configured.
 */
export function getPhoneCallUrl(): string | null {
  if (!isPhoneActive()) {
    return null;
  }
  return formatTelLink(siteConfig.phone);
}
