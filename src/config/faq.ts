/**
 * The /support "Good to know" questions. One list feeds the visible accordion
 * and the page's FAQPage JSON-LD (src/lib/schema.ts), so they cannot drift.
 * Sources per answer are in sync/feature-map.json (platforms-and-status,
 * faq-free-and-tip, faq-sign-in, diary-sharing, menu-booking, account-delete).
 */
import type { FaqItem } from '../lib/schema';

export const supportFaq: FaqItem[] = [
  {
    q: 'Can I use it now?',
    a: ['It’s in private beta. ', { text: 'Join the list', href: '/#join' }, ' and we’ll invite you as we open up.'],
  },
  {
    q: 'When can I get it?',
    a: [
      'We’re letting people in a few at a time while we finish cooking. Android comes first and iOS comes later. ',
      { text: 'Save your seat', href: '/#join' },
      ' and we’ll tell you first.',
    ],
  },
  {
    q: 'Is Aftertaste free?',
    a: ['Yes, it is free to use. A Play Store version is planned, with an optional in-app tip. It unlocks nothing.'],
  },
  {
    q: 'Is there an iPhone app?',
    a: ['Not yet. Aftertaste is for Android first, and iOS is coming later. Both are still cooking.'],
  },
  {
    q: 'How do I sign in?',
    a: ['With your Google account. There is no password to remember and no other way to sign in.'],
  },
  {
    q: 'Can my friends see my diary?',
    a: [
      'Only if you switch on sharing, and even then never your notes, favourites or Want to try list. ',
      { text: 'See exactly what is shared', href: '#what-friends-see' },
      '.',
    ],
  },
  {
    q: 'Who can see my booking details?',
    a: [
      'Only you. The phone number, booking link and QR you save for a place stay private, even when your diary is shared.',
    ],
  },
  {
    q: 'How do I delete my account?',
    a: [
      'In the app: Profile, Settings, Danger zone, Delete account, then type “Delete my account” to confirm. ',
      { text: 'Other ways and what gets deleted', href: '#delete-account' },
      '.',
    ],
  },
];
