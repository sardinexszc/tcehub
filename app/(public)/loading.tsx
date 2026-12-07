export default function Loading() {
  return (
    <div className="container-shell pb-12 pt-10 md:pt-14" aria-busy="true">
      <span className="sr-only" role="status">
        Loading…
      </span>
      <div className="skeleton h-4 w-32 rounded-full" />
      <div className="skeleton mt-4 h-14 w-2/3 max-w-xl rounded-2xl" />
      <div className="skeleton mt-4 h-5 w-1/2 max-w-md rounded-full" />
      <div className="content-grid mt-12">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="glass overflow-hidden rounded-2xl">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-5">
              <div className="skeleton h-3 w-1/3 rounded-full" />
              <div className="skeleton h-5 w-3/4 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
