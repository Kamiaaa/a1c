/* Client-safe types and defaults for the Offers page (no mongoose here). */

export const OFFER_ICONS = ['router', 'globe', 'bolt', 'gift', 'support', 'shield'] as const;
export type OfferIcon = (typeof OFFER_ICONS)[number];

export interface OfferFeature {
  title: string;
  description: string;
  icon: OfferIcon;
}

export interface OfferPageContent {
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  cardsHeading: string;
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  lead: string;
  image: string;
  imageAlt: string;
  features: OfferFeature[];
}

export interface OfferDTO {
  id: string;
  name: string;
  badge: string;
  speed: string;
  price: number | null;
  billingNote: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
}

/** Shown until the content is saved once from the dashboard. */
export const DEFAULT_OFFER_PAGE: OfferPageContent = {
  heroTitle: 'Offers & Deals',
  heroDescription:
    'Save more on BTRC-licensed fiber broadband across Dhaka with seasonal discounts, free installation, and annual bundle perks.',
  heroImage: '/img/bg-hero.jpg',
  cardsHeading: 'Current Offers',
  eyebrow: 'Why Switch With A1C',
  titleStart: 'More Speed,',
  titleAccent: 'Zero',
  titleEnd: 'Hidden Surprises',
  lead: 'Every promotional package runs on our BTRC-approved fiber backbone with transparent billing and direct BDIX peering. Terms, ONU/router eligibility, and area coverage may vary by building.',
  image: '/img/about-long.png',
  imageAlt: 'Woman using a laptop and VR headset in a modern pod chair',
  features: [
    {
      title: 'Zero Installation Fee',
      description: 'Sign up for qualifying monthly or annual fiber plans and get complimentary setup across covered zones in Dhaka.',
      icon: 'router',
    },
    {
      title: 'BDIX & Low Latency',
      description: 'Direct local peering for smooth 4K streaming, competitive gaming, and fast cloud backups without peak-hour congestion.',
      icon: 'globe',
    },
  ],
};
