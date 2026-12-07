import { MapPin } from 'lucide-react';
export function MapPlaceholder({
  label = 'Map coming soon',
  address,
}: {
  label?: string;
  address?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="glass relative flex min-h-60 items-end overflow-hidden rounded-3xl p-4"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="absolute -inset-4 animate-ping rounded-full bg-accent/30" />
        <MapPin size={30} className="relative fill-accent text-white" />
      </span>
      <p className="glass-chip relative rounded-xl px-3 py-2 text-[13px]">
        <span className="font-semibold">{label}</span>
        {address && <span className="block text-muted">{address}</span>}
      </p>
    </div>
  );
}
