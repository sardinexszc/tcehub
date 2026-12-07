'use client';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight } from 'lucide-react';
import { navigation, secondaryNavigation } from '@/lib/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={22} aria-hidden="true" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fade-in bg-background/60 backdrop-blur-sm" />
        <Dialog.Content className="glass-strong fixed bottom-3 right-3 top-3 z-50 flex w-[min(360px,calc(100vw-1.5rem))] animate-sheet-in flex-col rounded-3xl">
          <div className="flex h-16 items-center justify-between px-5">
            <Dialog.Title className="display text-2xl uppercase">
              TCE<span className="text-accent-soft">Hub</span>
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close navigation">
                <X size={20} aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Site navigation
          </Dialog.Description>
          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-3"
          >
            {[...navigation, ...secondaryNavigation].map(([label, href], i) => {
              const active = path.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  style={{ animationDelay: `${i * 35}ms` }}
                  className={cn(
                    'flex animate-fade-in items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold [animation-fill-mode:both]',
                    active
                      ? 'bg-white/10 text-foreground'
                      : 'text-foreground/80 hover:bg-white/[0.06]',
                  )}
                >
                  {label}
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className="text-muted"
                  />
                </Link>
              );
            })}
          </nav>
          <div className="p-4">
            <Button asChild className="w-full">
              <Link href="/contact#submit-shop" onClick={() => setOpen(false)}>
                Submit a shop
              </Link>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
