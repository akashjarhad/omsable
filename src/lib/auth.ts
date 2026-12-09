import crypto from 'crypto';
import { cookies } from 'next/headers';

/**
 * Admin authentication utilities.
 *
 * Security model:
 *  - Credentials (id + password) live in environment variables, never in the
 *    client bundle. Safe dev defaults are used only when env vars are absent.
 *  - On login we issue a signed session token (HMAC-SHA256) stored in an
 *    HTTP-only cookie. The browser cannot read or forge it.
 *  - Every admin data route verifies the cookie server-side before acting.
 */

export const SESSION_COOKIE = 'dairy_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function getAdminId(): string {
  return process.env.ADMIN_ID || 'admin';
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'dairy@2026';
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length > 0) return secret;
  // Fail closed in production: refuse to sign/verify sessions with a known,
  // source-committed default (which would make session cookies forgeable).
  // Only admin auth paths hit this; the public site is unaffected.
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'ADMIN_SESSION_SECRET is not configured. Set it as a Worker secret ' +
        '(wrangler secret put ADMIN_SESSION_SECRET) before using the admin panel.'
    );
  }
  // Stable dev-only fallback so local sessions survive reloads.
  return 'dev-insecure-dairy-session-secret-change-me';
}

/** Constant-time string comparison that avoids leaking length via early exit. */
function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Validate a submitted id/password pair against the configured credentials. */
export function verifyCredentials(id: string, password: string): boolean {
  if (!id || !password) return false;
  // Evaluate both comparisons regardless, to keep timing uniform.
  const idOk = safeEqual(id.trim(), getAdminId());
  const pwOk = safeEqual(password, getAdminPassword());
  return idOk && pwOk;
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function sign(data: string): string {
  return base64url(crypto.createHmac('sha256', getSessionSecret()).update(data).digest());
}

/** Create a signed, expiring session token for the given admin id. */
export function createSessionToken(adminId: string): string {
  const payload = {
    sub: adminId,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const body = base64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

/** Verify a session token's signature and expiry. Returns the admin id or null. */
export function verifySessionToken(token: string | undefined | null): string | null {
  if (!token || !token.includes('.')) return null;
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;

  // Re-derive the signature and compare in constant time.
  const expected = sign(body);
  if (
    expected.length !== signature.length ||
    !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
    if (typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}

/** Options for the session cookie, shared by set and clear. */
export function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  };
}

export const SESSION_MAX_AGE = SESSION_TTL_SECONDS;

/**
 * Guard for admin route handlers. Reads the session cookie and verifies it.
 * Returns true only for an authenticated admin.
 *
 * In Next.js 15 `cookies()` is async, so this guard is async and callers must
 * await it.
 */
export async function isAuthenticatedRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token) !== null;
}
