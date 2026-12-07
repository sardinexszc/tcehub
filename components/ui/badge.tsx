import { cn } from '@/lib/utils';
export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-ink/15 bg-ink/[0.06] px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.06em] text-foreground/90 backdrop-blur-md',
        className,
      )}
      {...props}
    />
  );
}
