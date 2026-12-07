import Link from 'next/link';
import { Button } from '@/components/ui/button';
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="container-shell grid min-h-[100svh] place-items-center py-24"
    >
      <div className="glass-strong w-full max-w-xl rounded-3xl p-8 text-center md:p-12">
        <p className="display text-gradient text-8xl md:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold">Wrong turn</h1>
        <p className="mx-auto my-6 max-w-sm text-muted">
          The link may be out of date, or the listing may have been removed.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/shops">Browse shops</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/search">Search the site</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
