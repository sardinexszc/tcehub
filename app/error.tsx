'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main
      id="main-content"
      className="container-shell grid min-h-[100svh] place-items-center py-24"
    >
      <div className="glass-strong w-full max-w-xl rounded-3xl p-8 text-center md:p-12">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display text-gradient mt-3 text-5xl md:text-6xl">
          Engine stalled
        </h1>
        <p className="mx-auto my-6 max-w-sm text-muted">
          This page hit an error while loading. Try again, or head back home.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => retry()} className="group">
            <RotateCcw
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:-rotate-90"
            />
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Go to the home page</Link>
          </Button>
        </div>
        {error.digest && (
          <p className="mt-6 font-mono text-xs text-muted">
            Ref: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
}
