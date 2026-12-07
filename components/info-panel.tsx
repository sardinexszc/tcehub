/** Glass key/value panel used in detail-page sidebars. */
export function InfoPanel({
  title,
  rows,
  children,
}: {
  title?: string;
  rows: [string, React.ReactNode][];
  children?: React.ReactNode;
}) {
  return (
    <div className="glass rounded-3xl p-5 md:p-6">
      {title && <h2 className="mb-2 text-lg font-semibold">{title}</h2>}
      <dl className="divide-y divide-white/10 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[84px_1fr] gap-3 py-3">
            <dt className="text-muted">{k}</dt>
            <dd className="break-words">{v}</dd>
          </div>
        ))}
      </dl>
      {children && <div className="mt-4 grid gap-2">{children}</div>}
    </div>
  );
}
