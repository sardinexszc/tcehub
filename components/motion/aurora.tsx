/** Fixed, slowly drifting colour field behind every page. Pure CSS; stills under reduced motion. */
export function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-[20%] -top-[30%] h-[70vmax] w-[70vmax] animate-aurora rounded-full bg-[radial-gradient(circle,hsl(354_80%_45%/0.28),transparent_60%)] blur-3xl" />
      <div className="absolute -right-[25%] top-[10%] h-[65vmax] w-[65vmax] animate-aurora rounded-full bg-[radial-gradient(circle,hsl(222_90%_55%/0.22),transparent_60%)] blur-3xl [animation-delay:-8s]" />
      <div className="absolute -bottom-[35%] left-[20%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-[radial-gradient(circle,hsl(35_95%_55%/0.12),transparent_60%)] blur-3xl [animation-delay:-16s]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.025)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
    </div>
  );
}
