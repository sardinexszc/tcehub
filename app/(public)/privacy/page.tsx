import { SEO } from '@/components/seo';
import { LegalPage } from '@/components/legal-page';
export const metadata = SEO(
  'Privacy',
  'What TCEHub collects and how it is used.',
  '/privacy',
);
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      updated="December 2026"
      sections={[
        {
          id: 'what',
          title: 'What we collect',
          body: 'Only what you send us. When you use the contact form we receive your name, email address, and message. Browsing the site does not require an account.',
        },
        {
          id: 'use',
          title: 'How we use it',
          body: 'To review shop recommendations, reply to your message, and correct listings. We don’t sell your details or use them for advertising.',
        },
        {
          id: 'shops',
          title: 'Shop information',
          body: 'Shop listings contain business details (name, address, services) that are already public. A shop can ask for its listing to be corrected or removed at any time.',
        },
        {
          id: 'retention',
          title: 'How long we keep it',
          body: 'Messages are kept while they’re useful for maintaining the directory, then deleted. You can ask us to delete your messages sooner.',
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: 'Under the Philippine Data Privacy Act of 2012, you can ask what we hold about you, have it corrected, or have it deleted. Use the contact form to make a request.',
        },
      ]}
    />
  );
}
