import Link from 'next/link';
import { navigation, secondaryNavigation } from '@/lib/navigation';
import { Logo } from '@/components/logo';
const columns = [
  ['Explore', navigation],
  [
    'TCEHub',
    [...secondaryNavigation, ['Submit a shop', '/contact#submit-shop']],
  ],
  [
    'Legal',
    [
      ['Privacy', '/privacy'],
      ['Terms of use', '/terms'],
    ],
  ],
] as const;
export function Footer() {
  return (
    <footer className="container-shell mt-20 pb-6">
      <div className="theme-dark rounded-3xl border border-ink/10 bg-background shadow-[0_30px_80px_-40px_rgb(20_24_40/0.5)]">
        <div className="grid gap-10 p-8 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:p-10">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
              An independent directory and community site for Toyota Camry
              owners in the Philippines. Not affiliated with Toyota Motor
              Corporation.
            </p>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <h2 className="meta mb-4">{title}</h2>
              <ul className="grid gap-2.5 text-sm">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      className="text-foreground/80 transition-colors hover:text-accent-soft"
                      href={href}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-ink/10 px-8 py-5 text-xs text-muted md:px-10">
          <span>© {new Date().getFullYear()} TCEHub</span>
          <span>
            Early preview: listings, events, and stories are examples until
            members add their own.
          </span>
        </div>
      </div>
    </footer>
  );
}
