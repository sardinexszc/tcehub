export function articleSections(content: string) {
  return content
    .split('## ')
    .filter(Boolean)
    .map((s, i) => {
      const [title, ...body] = s.trim().split('\n');
      return { id: `section-${i + 1}`, title, body: body.join('\n') };
    });
}
export function ArticleContent({ content }: { content: string }) {
  return (
    <div className="space-y-10">
      {articleSections(content).map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-28">
          <h2 className="mb-3 flex items-baseline gap-3 text-2xl font-bold tracking-[-0.01em]">
            <span className="text-sm font-semibold tabular-nums text-accent-soft">
              {String(i + 1).padStart(2, '0')}
            </span>
            {s.title}
          </h2>
          <p className="whitespace-pre-line text-[17px] leading-8 text-foreground/85">
            {s.body}
          </p>
        </section>
      ))}
    </div>
  );
}
