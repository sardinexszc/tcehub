import { notFound } from 'next/navigation';
import { galleries } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import { SEO } from '@/components/seo';
import { Reveal } from '@/components/motion/reveal';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ImageGallery } from '@/components/image-gallery';
export function generateStaticParams() {
  return galleries.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = galleries.find((g) => g.slug === slug);
  return g
    ? SEO(g.title, 'Explore this community photo album.', '/galleries/' + slug)
    : { title: 'Gallery not found' };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = galleries.find((g) => g.slug === slug);
  if (!g) notFound();
  return (
    <div className="container-shell pb-8 pt-4">
      <Breadcrumbs
        items={[{ label: 'Galleries', href: '/galleries' }, { label: g.title }]}
      />
      <Reveal as="header" className="mb-10">
        <p className="eyebrow">{g.tags.join(' · ')}</p>
        <h1 className="page-title mt-3">{g.title}</h1>
        <p className="glass mt-5 inline-flex rounded-full px-4 py-2 text-sm text-muted">
          {g.images.length} photos · {formatDate(g.date)} · Select a photo to
          enlarge
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <ImageGallery images={g.images} title={g.title} masonry />
      </Reveal>
    </div>
  );
}
