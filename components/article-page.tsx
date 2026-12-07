import { altFor } from '@/lib/photos';
import { CoverArt } from '@/components/cover-art';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ArticleContent, articleSections } from '@/components/article-content';
import { ReadingProgress } from '@/components/reading-progress';
import { TableOfContents } from '@/components/table-of-contents';
import { Reveal } from '@/components/motion/reveal';
export function ArticlePage({
  title,
  cover,
  excerpt,
  byline,
  date,
  tags,
  content,
  kind,
  toc = false,
  children,
}: {
  title: string;
  cover?: string;
  excerpt?: string;
  byline: string;
  date?: string;
  tags: string[];
  content: string;
  kind: string;
  toc?: boolean;
  children?: React.ReactNode;
}) {
  const sections = articleSections(content).map(({ id, title }) => ({
    id,
    title,
  }));
  const minutes = Math.max(1, Math.round(content.split(/\s+/).length / 200));
  return (
    <article className="container-shell pb-8 pt-4">
      <ReadingProgress />
      <Breadcrumbs
        items={[
          { label: kind, href: `/${kind.toLowerCase()}` },
          { label: title },
        ]}
      />
      <Reveal className="theme-dark relative overflow-hidden rounded-3xl border border-ink/10 bg-background">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
          <CoverArt
            src={cover}
            alt={cover ? altFor(cover, title) : title}
            label={tags[0] ?? ''}
            sizes="100vw"
            priority
            zoom={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        <header className="absolute inset-x-0 bottom-0 max-w-4xl p-5 md:p-10">
          <p className="eyebrow">{tags.join(' · ')}</p>
          <h1 className="display text-gradient mt-3 text-4xl md:text-6xl">
            {title}
          </h1>
        </header>
      </Reveal>
      <div
        className={`mt-10 grid gap-10 ${toc ? 'lg:grid-cols-[260px_1fr]' : ''}`}
      >
        {toc && (
          <aside className="h-fit lg:sticky lg:top-24">
            <TableOfContents sections={sections} />
          </aside>
        )}
        <Reveal className="max-w-2xl">
          {excerpt && (
            <p className="text-xl leading-8 text-foreground/90 md:text-2xl md:leading-9">
              {excerpt}
            </p>
          )}
          <p className="glass mt-6 inline-flex flex-wrap items-center gap-x-2 rounded-full px-4 py-2 text-sm">
            By <span className="font-semibold">{byline}</span>
            {date && <span className="text-muted">· {date}</span>}
            <span className="text-muted">· {minutes} min read</span>
          </p>
          <div className="mt-10">
            <ArticleContent content={content} />
          </div>
          {cover && (
            <p className="mt-10 text-xs text-muted">
              Photos by TCEHub members.
            </p>
          )}
        </Reveal>
      </div>
      {children}
    </article>
  );
}
