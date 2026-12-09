import fs from 'fs';
import path from 'path';
import { SiteConfig } from '@/types';
import defaultProfile from '@/data/site-profile.json';

/**
 * Server-side persistence for the editable farm profile.
 *
 * The admin edits these business details (name, contact, address, hours,
 * social, FSSAI). They are stored in src/data/site-profile.json, which is also
 * the build-time source for `siteConfig`, so edits propagate across the site.
 */

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'site-profile.json');

/** Fields the admin is allowed to edit. The rest stay as-is. */
export type EditableProfile = Pick<
  SiteConfig,
  | 'farmNameEn'
  | 'farmNameMr'
  | 'sloganEn'
  | 'sloganMr'
  | 'ownerNameEn'
  | 'ownerNameMr'
  | 'phone'
  | 'whatsapp'
  | 'email'
  | 'addressEn'
  | 'addressMr'
  | 'locationStateEn'
  | 'locationStateMr'
  | 'googleMapsUrl'
  | 'businessHoursEn'
  | 'businessHoursMr'
> & {
  social: SiteConfig['social'];
  registration: Pick<SiteConfig['registration'], 'fssaiLicenseNumber' | 'noticeEn' | 'noticeMr'>;
};

const EDITABLE_STRING_FIELDS: (keyof EditableProfile)[] = [
  'farmNameEn',
  'farmNameMr',
  'sloganEn',
  'sloganMr',
  'ownerNameEn',
  'ownerNameMr',
  'phone',
  'whatsapp',
  'email',
  'addressEn',
  'addressMr',
  'locationStateEn',
  'locationStateMr',
  'googleMapsUrl',
  'businessHoursEn',
  'businessHoursMr',
];

/**
 * Only allow safe web URLs (http/https) or an empty string. This neutralizes
 * javascript:, data:, and other schemes before a value can reach an <iframe
 * src> (Google Maps) or an <a href> (social links) on the public site.
 */
function sanitizeUrl(raw: unknown, previous: string): string {
  if (typeof raw !== 'string') return previous;
  const value = raw.trim();
  if (value === '') return '';
  if (/^https?:\/\//i.test(value)) return value;
  // Reject anything else (e.g. "javascript:...", "data:...", protocol-relative)
  return previous;
}

function readRawProfile(): SiteConfig {
  try {
    if (fs.existsSync(dataFilePath)) {
      const content = fs.readFileSync(dataFilePath, 'utf8');
      return { ...(defaultProfile as SiteConfig), ...(JSON.parse(content) as Partial<SiteConfig>) };
    }
  } catch (error) {
    console.error('Failed to read site-profile.json:', error);
  }
  return defaultProfile as SiteConfig;
}

export function getSiteProfile(): SiteConfig {
  return readRawProfile();
}

/**
 * Apply a partial, sanitized update to the farm profile and persist it.
 * Only known editable fields are accepted; unknown keys are ignored.
 */
export function updateSiteProfile(patch: Partial<EditableProfile>): SiteConfig {
  const current = readRawProfile();
  const next: SiteConfig = { ...current };

  for (const field of EDITABLE_STRING_FIELDS) {
    if (field === 'googleMapsUrl') continue; // handled as a URL below
    const value = (patch as Record<string, unknown>)[field];
    if (typeof value === 'string') {
      (next as unknown as Record<string, unknown>)[field] = value.trim();
    }
  }

  // URL-typed field: only safe http/https values are accepted.
  next.googleMapsUrl = sanitizeUrl((patch as Record<string, unknown>).googleMapsUrl, current.googleMapsUrl);

  if (patch.social && typeof patch.social === 'object') {
    next.social = {
      instagram: sanitizeUrl(patch.social.instagram, current.social.instagram),
      facebook: sanitizeUrl(patch.social.facebook, current.social.facebook),
      youtube: sanitizeUrl(patch.social.youtube, current.social.youtube),
    };
  }

  if (patch.registration && typeof patch.registration === 'object') {
    next.registration = {
      ...current.registration,
      fssaiLicenseNumber:
        typeof patch.registration.fssaiLicenseNumber === 'string'
          ? patch.registration.fssaiLicenseNumber.trim()
          : current.registration.fssaiLicenseNumber,
      noticeEn:
        typeof patch.registration.noticeEn === 'string'
          ? patch.registration.noticeEn.trim()
          : current.registration.noticeEn,
      noticeMr:
        typeof patch.registration.noticeMr === 'string'
          ? patch.registration.noticeMr.trim()
          : current.registration.noticeMr,
    };
  }

  fs.writeFileSync(dataFilePath, JSON.stringify(next, null, 2), 'utf8');
  return next;
}
