import { Suspense } from 'react';
import { SEO } from '@/components/seo';
import { PageHeader } from '@/components/page-header';
import {
  SearchResults,
  SearchResultsFromURL,
} from '@/components/search/search-results';
export const metadata = {
  ...SEO(
    'Search',
    'Search shops, generations, journals, events, and guides.',
    '/search',
  ),
  robots: { index: false },
};
export default function SearchPage() {
  return (
    <div className="container-shell max-w-4xl pb-12 pt-10 md:pt-14">
      <PageHeader
        title="Search"
        description="Everything on TCEHub in one place. Tip: press ⌘K or / anywhere to search without leaving the page."
      />
      <Suspense fallback={<SearchResults />}>
        <SearchResultsFromURL />
      </Suspense>
    </div>
  );
}
