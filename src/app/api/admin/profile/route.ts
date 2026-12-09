import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticatedRequest } from '@/lib/auth';
import { getSiteProfile, updateSiteProfile } from '@/lib/profile-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json(
    { success: false, error: 'Unauthorized. Please sign in as admin.' },
    { status: 401 }
  );
}

export async function GET() {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    return NextResponse.json({ success: true, profile: await getSiteProfile() });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    const body = await req.json();

    if (typeof body !== 'object' || body === null) {
      return NextResponse.json({ success: false, error: 'Invalid profile payload.' }, { status: 400 });
    }

    if (body.farmNameEn !== undefined && !String(body.farmNameEn).trim()) {
      return NextResponse.json(
        { success: false, error: 'English farm name cannot be empty.' },
        { status: 400 }
      );
    }
    if (body.farmNameMr !== undefined && !String(body.farmNameMr).trim()) {
      return NextResponse.json(
        { success: false, error: 'Marathi farm name cannot be empty.' },
        { status: 400 }
      );
    }

    const updated = await updateSiteProfile(body);
    return NextResponse.json({ success: true, profile: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
