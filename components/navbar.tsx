'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Search } from 'lucide-react';
import { navigation } from '@/lib/navigation';
import { MobileNav } from '@/components/mobile-nav';
import { CommandPalette } from '@/components/command-palette';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));
  const active = navigation.find(([, href]) => path.startsWith(href))?.[1];
  const pill = hovered ?? active;
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          // Over the home page's dark photo hero, use light text until scrolled.
          path === '/' && !scrolled && 'theme-dark',
          'mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-3 transition-all duration-500 ease-out sm:px-4',
          scrolled
            ? 'glass-strong h-14'
            : 'h-16 border border-transparent bg-transparent',
        )}
      >
        <Logo />
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center lg:flex"
        >
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={active === href ? 'page' : undefined}
              onMouseEnter={() => setHovered(href)}
              className={cn(
                'relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors',
                active === href
                  ? 'text-foreground'
                  : 'text-foreground/70 hover:text-foreground',
              )}
            >
              {pill === href && (
                <motion.span
                  layoutId="nav-pill"
                  className={cn(
                    'absolute inset-0 -z-10 rounded-full border',
                    active === href && !hovered
                      ? 'border-ink/15 bg-ink/[0.08]'
                      : 'border-ink/10 bg-ink/[0.05]',
                  )}
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              {label}
              {active === href && (
                <span className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-accent-soft to-transparent" />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.05] pl-3 pr-2 text-[13px] text-muted transition-colors hover:border-ink/25 hover:text-foreground"
          >
            <Search size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-md border border-ink/15 px-1.5 text-[11px] md:inline">
              ⌘K
            </kbd>
          </button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/contact#submit-shop">Submit a shop</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
