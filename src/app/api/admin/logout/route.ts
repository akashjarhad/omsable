import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { sessionCookieOptions, SESSION_COOKIE } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST() {
  // Overwrite the cookie with an immediately-expired one.
  (await cookies()).set(SESSION_COOKIE, '', sessionCookieOptions(0));
  return NextResponse.json({ success: true });
}
