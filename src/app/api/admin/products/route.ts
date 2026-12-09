import { NextRequest, NextResponse } from 'next/server';
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  toggleProductAvailability,
} from '@/lib/products-store';
import { isAuthenticatedRequest } from '@/lib/auth';
import { ProductCategory } from '@/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Valid strictly dairy categories
const VALID_DAIRY_CATEGORIES: ProductCategory[] = ['milk', 'ghee', 'paneer', 'curd', 'butter', 'other'];

function unauthorized() {
  return NextResponse.json(
    { success: false, error: 'Unauthorized. Please sign in as admin.' },
    { status: 401 }
  );
}

export async function GET() {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    const products = await getAllProducts();
    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    const body = await req.json();

    // Validate that category is strictly authentic dairy
    if (!VALID_DAIRY_CATEGORIES.includes(body.category)) {
      return NextResponse.json(
        { success: false, error: 'Only authentic dairy products (Milk, Ghee, Paneer, Curd, Butter, Buttermilk, Khoya) are allowed.' },
        { status: 400 }
      );
    }

    if (!body.nameEn?.trim() || !body.nameMr?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Product name in English and Marathi are required.' },
        { status: 400 }
      );
    }

    // Default local photorealistic image if none provided
    const defaultImages: Record<ProductCategory, string> = {
      milk: '/images/products/fresh-cow-milk.jpg',
      ghee: '/images/products/pure-desi-cow-ghee.jpg',
      paneer: '/images/products/fresh-malai-paneer.jpg',
      curd: '/images/products/traditional-farm-curd.jpg',
      butter: '/images/products/authentic-white-butter.jpg',
      other: '/images/products/pure-dairy-khoya.jpg',
    };

    const newProduct = await addProduct({
      nameEn: body.nameEn.trim(),
      nameMr: body.nameMr.trim(),
      shortDescriptionEn: body.shortDescriptionEn?.trim() || body.nameEn,
      shortDescriptionMr: body.shortDescriptionMr?.trim() || body.nameMr,
      descriptionEn: body.descriptionEn?.trim() || body.shortDescriptionEn || body.nameEn,
      descriptionMr: body.descriptionMr?.trim() || body.shortDescriptionMr || body.nameMr,
      category: body.category,
      images: Array.isArray(body.images) && body.images.length > 0 && body.images[0].trim() !== ''
        ? body.images
        : [defaultImages[body.category as ProductCategory]],
      packSizes: Array.isArray(body.packSizes) && body.packSizes.length > 0
        ? body.packSizes
        : ['500 ml / g', '1 Litre / kg'],
      price: body.price !== undefined && body.price !== null && body.price !== '' ? Number(body.price) : null,
      priceUnit: body.priceUnit?.trim() || 'per pack',
      available: body.available !== undefined ? Boolean(body.available) : true,
      featured: body.featured !== undefined ? Boolean(body.featured) : false,
      storageInformationEn: body.storageInformationEn?.trim() || 'Store in refrigeration or airtight container.',
      storageInformationMr: body.storageInformationMr?.trim() || 'कोरड्या व थंड जागेत अथवा फ्रिजमध्ये ठेवावे.',
      featuresEn: Array.isArray(body.featuresEn) ? body.featuresEn : ['100% Pure Farm-Fresh Dairy'],
      featuresMr: Array.isArray(body.featuresMr) ? body.featuresMr : ['१००% शुद्ध शेतीतून थेट दुग्ध उत्पादन'],
    });

    return NextResponse.json({ success: true, product: newProduct });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    const body = await req.json();
    const { id, action, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Product ID is required.' }, { status: 400 });
    }

    if (action === 'toggle-availability') {
      const toggled = await toggleProductAvailability(id);
      if (!toggled) {
        return NextResponse.json({ success: false, error: 'Product not found.' }, { status: 404 });
      }
      return NextResponse.json({ success: true, product: toggled });
    }

    if (updates.category && !VALID_DAIRY_CATEGORIES.includes(updates.category)) {
      return NextResponse.json(
        { success: false, error: 'Only authentic dairy categories are permitted.' },
        { status: 400 }
      );
    }

    if (updates.price !== undefined) {
      updates.price = updates.price !== null && updates.price !== '' ? Number(updates.price) : null;
    }

    const updated = await updateProduct(id, updates);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAuthenticatedRequest())) return unauthorized();
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Product ID is required.' }, { status: 400 });
    }

    const deleted = await deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Product not found or delete failed.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Dairy product removed successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
