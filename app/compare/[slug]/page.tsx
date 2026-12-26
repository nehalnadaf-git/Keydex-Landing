import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComparePageTemplate } from '@/components/ComparePageTemplate';
import { COMPETITOR_COMPARISONS, getCompetitorBySlug } from '@/data/competitors';
import { buildPageMetadata, LAST_VERIFIED_DATE } from '@/lib/site';

export function generateStaticParams() {
  return COMPETITOR_COMPARISONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getCompetitorBySlug(slug);
  if (!data) return {};
  return buildPageMetadata({
    title: data.title,
    description: data.metaDescription,
    path: `/compare/${data.slug}`,
    type: 'article',
    publishedTime: LAST_VERIFIED_DATE,
    modifiedTime: LAST_VERIFIED_DATE,
  });
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getCompetitorBySlug(slug);
  if (!data) notFound();
  return <ComparePageTemplate data={data} />;
}
