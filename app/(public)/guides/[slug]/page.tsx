import { notFound } from 'next/navigation';
import { guides } from '@/lib/mock-data';
import { SEO } from '@/components/seo';
import { Stagger, StaggerItem } from '@/components/motion/reveal';
import { ArticlePage } from '@/components/article-page';
import { SectionHeading } from '@/components/section-heading';
import { GuideCard } from '@/components/content-cards';

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = guides.find((i) => i.slug === slug);
  return item
    ? SEO(item.title, item.excerpt, '/guides/' + slug)
    : { title: 'Article not found' };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = guides.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <ArticlePage
      title={item.title}
      cover={item.coverImage}
      excerpt={item.excerpt}
      byline="TCEHub Editorial"
      tags={[item.generation, item.category]}
      content={item.content}
      kind="Guides"
      toc={true}
    >
      <section className="section-space mt-10">
        <SectionHeading title="More guides" href="/guides" />
        <Stagger className="content-grid">
          {guides
            .filter((i) => i.id !== item.id)
            .slice(0, 3)
            .map((i) => (
              <StaggerItem key={i.id}>
                <GuideCard guide={i} />
              </StaggerItem>
            ))}
        </Stagger>
      </section>
    </ArticlePage>
  );
}
