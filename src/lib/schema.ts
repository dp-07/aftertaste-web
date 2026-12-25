/**
 * Structured data (JSON-LD) builders. Every object is data about the site
 * itself; nothing here is a rating, review or claim the site cannot back up
 * (decisions.md 2026-12-06: no aggregateRating, no review, no Person).
 */
import { site } from '../config/site';

export type FaqSegment = string | { text: string; href: string };
export interface FaqItem {
  q: string;
  /** The answer: plain text, with links as { text, href } segments. */
  a: FaqSegment[];
}

const logo = new URL('/icons/icon-512.png', site.url).href;
export const organizationId = `${site.url}/#organization`;

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  url: site.url,
  logo,
  email: site.contactEmail,
});

/** Home only. No aggregateRating or review: there are none. */
export const softwareApplicationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: site.name,
  description: site.description,
  url: site.url,
  image: logo,
  operatingSystem: 'Android',
  applicationCategory: 'LifestyleApplication',
  inLanguage: 'en-IN',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  author: { '@type': 'Organization', name: site.name, url: site.url },
});

/** The answer as the visitor reads it, links reduced to their text. */
export const faqAnswerText = (item: FaqItem) => item.a.map((s) => (typeof s === 'string' ? s : s.text)).join('');

/** FAQPage built from the same items the page shows, so the two never drift. */
export const faqPageLd = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item) },
  })),
});
