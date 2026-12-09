import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getAllProducts, getProductBySlug } from '@/lib/products-store';
import { locales } from '@/i18n/request';
import { ProductDetail } from '@/components/products/ProductDetail';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const allProds = await getAllProducts();
  const params: { locale: string; slug: string }[] = [];
  locales.forEach((locale) => {
    allProds.forEach((product) => {
      params.push({ locale, slug: product.slug });
    });
  });
  return params;
}

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string; slug: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;

  const {
    locale,
    slug
  } = params;

  const product = await getProductBySlug(slug);
  if (!product) return {};

  const isMr = locale === 'mr';
  const name = isMr ? product.nameMr : product.nameEn;
  const desc = isMr ? product.shortDescriptionMr : product.shortDescriptionEn;

  return {
    title: name,
    description: desc,
    openGraph: {
      title: `${name} | ${isMr ? siteConfig.farmNameMr : siteConfig.farmNameEn}`,
      description: desc,
      images: [
        {
          url: product.images[0],
          width: 800,
          height: 600,
          alt: name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage(
  props: {
    params: Promise<{ locale: 'mr' | 'en'; slug: string }>;
  }
) {
  const params = await props.params;

  const {
    locale,
    slug
  } = params;

  setRequestLocale(locale);

  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
    return null;
  }

  const currentCategory = product.category;
  const currentId = product.id;

  const relatedProducts = (await getAllProducts())
    .filter((p) => p.category === currentCategory && p.id !== currentId)
    .slice(0, 3);

  return (
    <ProductDetail
      product={product}
      relatedProducts={relatedProducts}
      locale={locale}
    />
  );
}
