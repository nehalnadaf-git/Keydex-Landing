import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SeoContentTemplate } from '@/components/SeoContentTemplate';
import { FEATURE_PAGES, getSeoPage } from '@/data/seo-pages';
import { buildPageMetadata, LAST_VERIFIED_DATE } from '@/lib/site';

export function generateStaticParams() {
  return FEATURE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage('features', slug);
  if (!page) return {};
  return buildPageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/features/${page.slug}`,
    type: 'article',
    publishedTime: LAST_VERIFIED_DATE,
    modifiedTime: LAST_VERIFIED_DATE,
  });
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSeoPage('features', slug);
  if (!page) notFound();
  return <SeoContentTemplate page={page} />;
}
