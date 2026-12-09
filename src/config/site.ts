import { SiteConfig } from '@/types';
import profileData from '@/data/site-profile.json';

/**
 * CENTRAL SITE CONFIGURATION
 *
 * These farm details (name, contact numbers, address, hours, social, FSSAI)
 * are sourced from src/data/site-profile.json, which the Admin → Profile panel
 * edits at runtime. Any saved change reflects across the entire website.
 *
 * To change values directly, edit site-profile.json (or use the admin panel).
 *
 * NOTE: If phone or WhatsApp numbers are left blank ("") or as placeholders,
 * contact buttons will gracefully indicate that numbers are pending owner configuration.
 */
export const siteConfig: SiteConfig = profileData as SiteConfig;

/**
 * Helper to check whether phone/WhatsApp is configured with a valid actionable number
 */
export function isContactConfigured(number: string | undefined | null): boolean {
  if (!number) return false;
  const cleaned = number.replace(/[\s\-\(\)\+]/g, '');
  // Must have at least 10 digits and not be all zeroes or placeholder
  return cleaned.length >= 10 && !cleaned.includes('XXXXXXXX') && !/^0+$/.test(cleaned);
}
