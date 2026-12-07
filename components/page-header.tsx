import { Reveal } from '@/components/motion/reveal';
export function PageHeader({
  title,
  kicker,
  description,
  aside,
}: {
  title: React.ReactNode;
  kicker?: string;
  description?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="relative mb-10 grid gap-6 pb-2 pt-6 md:mb-14 md:grid-cols-[1.5fr_1fr] md:items-end md:pt-10">
      <Reveal>
        {kicker && <p className="eyebrow mb-4">{kicker}</p>}
        <h1 className="page-title">{title}</h1>
      </Reveal>
      {(description || aside) && (
        <Reveal delay={0.1} className="md:justify-self-end">
          {description && (
            <p className="max-w-md text-[15px] leading-7 text-muted">
              {description}
            </p>
          )}
          {aside}
        </Reveal>
      )}
    </header>
  );
}
