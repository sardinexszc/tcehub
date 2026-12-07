import { SearchX } from 'lucide-react';
export function EmptyState({
  title = 'No results',
  description = 'Try a different search or clear the filters.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="glass col-span-full flex flex-col items-center rounded-3xl px-6 py-16 text-center">
      <SearchX size={28} aria-hidden="true" className="text-muted" />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </div>
  );
}
