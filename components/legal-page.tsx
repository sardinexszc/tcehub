import { PageHeader } from '@/components/page-header';
import { TableOfContents } from '@/components/table-of-contents';
import { Reveal } from '@/components/motion/reveal';
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { id: string; title: string; body: string }[];
}) {
  return (
    <div className="container-shell pb-12 pt-10 md:pt-14">
      <PageHeader title={title} description={`Last updated ${updated}`} />
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit lg:sticky lg:top-24">
          <TableOfContents sections={sections} title="On this page" />
        </aside>
        <Reveal className="max-w-2xl">
          <p className="glass mb-10 rounded-2xl border-l-2 border-l-accent px-5 py-4 text-sm leading-6 text-muted">
            Draft for the preview site. Have it reviewed before launch.
          </p>
          <div className="space-y-10">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="mb-3 text-2xl font-bold">{s.title}</h2>
                <p className="whitespace-pre-line leading-8 text-foreground/80">
                  {s.body}
                </p>
              </section>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
