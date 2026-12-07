import { SEO } from '@/components/seo';
import { LegalPage } from '@/components/legal-page';
export const metadata = SEO(
  'Terms of use',
  'The ground rules for using TCEHub.',
  '/terms',
);
export default function Terms() {
  return (
    <LegalPage
      title="Terms of use"
      updated="December 2026"
      sections={[
        {
          id: 'about',
          title: 'About TCEHub',
          body: 'TCEHub is an independent community project for Camry owners. It is not affiliated with or endorsed by Toyota Motor Corporation or Toyota Motor Philippines.',
        },
        {
          id: 'listings',
          title: 'Shop listings',
          body: 'Listings are based on owner recommendations. We don’t inspect shops, and a listing is not a guarantee of workmanship or price. Agree on the work and the cost with the shop before you hand over your keys.',
        },
        {
          id: 'advice',
          title: 'Guides and journals',
          body: 'Guides and journals are general information written by owners. Specifications vary by market and model year. Check your car’s own documents, and use a qualified mechanic for safety-critical work.',
        },
        {
          id: 'events',
          title: 'Events',
          body: 'Meets are organised by members. Drive safely and legally to and from every event, and follow the venue’s rules. Track days are run under the circuit’s own terms.',
        },
        {
          id: 'content',
          title: 'What you send us',
          body: 'By sending a recommendation, story, or photo, you confirm you have the right to share it and allow us to publish it on TCEHub with credit.',
        },
      ]}
    />
  );
}
