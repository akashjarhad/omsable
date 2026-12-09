import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  verifyCredentials,
  createSessionToken,
  sessionCookieOptions,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from '@/lib/auth';

export const runtime = 'nodejs';

/**
 * Lightweight in-memory brute-force throttle. Keyed by client IP, it allows a
 * burst of attempts then locks the key for a cooldown window. This is best for
 * a single-node deployment; behind multiple instances use a shared store.
 */
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const attempts = new Map<string, { count: number; firstAt: number }>();

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function tooManyAttempts(ip: string): boolean {
  const entry = attempts.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > WINDOW_MS) {
    attempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now - entry.firstAt > WINDOW_MS) {
    attempts.set(ip, { count: 1, firstAt: now });
  } else {
    entry.count += 1;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = clientIp(req);

    if (tooManyAttempts(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many login attempts. Please try again later.' },
        { status: 429 }
      );
    }

    const { id, password } = await req.json();

    if (typeof id !== 'string' || typeof password !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Admin ID and password are required.' },
        { status: 400 }
      );
    }

    if (!verifyCredentials(id, password)) {
      recordFailure(ip);
      return NextResponse.json(
        { success: false, error: 'Invalid admin ID or password.' },
        { status: 401 }
      );
    }

    // Successful login clears the failure counter for this IP.
    attempts.delete(ip);

    const token = createSessionToken(id.trim());
    (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(SESSION_MAX_AGE));

    return NextResponse.json({ success: true, adminId: id.trim() });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
