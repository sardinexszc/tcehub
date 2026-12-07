import Image from 'next/image';
/**
 * Cover for a card or page header. Shows the photo when there is one that
 * actually matches the content; otherwise a typographic panel built from a
 * label (a generation code or a shop's initials), so no card ever shows a
 * photo of the wrong car.
 */
export function CoverArt({
  src,
  alt,
  label,
  sub,
  sizes,
  priority = false,
  zoom = true,
}: {
  src?: string;
  alt: string;
  label: string;
  sub?: string;
  sizes: string;
  priority?: boolean;
  zoom?: boolean;
}) {
  if (src)
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${zoom ? 'transition-transform duration-700 ease-out group-hover:scale-105' : ''}`}
      />
    );
  // A stable hue shift per label so neighbouring placeholders differ.
  const seed = [...label].reduce((n, c) => n + c.charCodeAt(0), 0);
  const x = 20 + (seed % 60);
  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 overflow-hidden bg-[hsl(230_18%_9%)]"
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${zoom ? 'transition-transform duration-700 ease-out group-hover:scale-105' : ''}`}
        style={{
          backgroundImage: `radial-gradient(120% 90% at ${x}% 0%, hsl(352 80% 45% / 0.38), transparent 60%), radial-gradient(90% 80% at ${100 - x}% 100%, hsl(220 70% 45% / 0.22), transparent 65%), linear-gradient(hsl(0 0% 100% / 0.05) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.05) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
        }}
      />
      <span
        aria-hidden="true"
        className="display absolute -bottom-[0.12em] right-3 select-none text-[clamp(4.5rem,11vw,8.5rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_hsl(0_0%_100%/0.22)]"
      >
        {label}
      </span>
      {sub && (
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
        >
          {sub}
        </span>
      )}
    </div>
  );
}
/** Up to two initials from a name, ignoring "&" and "Co.". */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w) && w !== 'Co.')
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
