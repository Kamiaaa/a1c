import connectDB from '@/lib/db';
import { str } from '@/lib/api';
import { Offer, type IOffer } from '@/models/Offer';
import { OfferPage, type IOfferPage } from '@/models/OfferPage';
import { DEFAULT_OFFER_PAGE, OFFER_ICONS, type OfferDTO, type OfferFeature, type OfferPageContent } from '@/lib/offerContent';

export function toOfferDTO(o: IOffer): OfferDTO {
  return {
    id: o._id.toString(),
    name: o.name,
    badge: o.badge ?? '',
    speed: o.speed ?? '',
    price: o.price ?? null,
    billingNote: o.billingNote ?? '',
    description: o.description ?? '',
    highlights: [...o.highlights],
    ctaLabel: o.ctaLabel,
    ctaHref: o.ctaHref,
    isFeatured: o.isFeatured,
    isActive: o.isActive,
    order: o.order,
  };
}

/** Plain object (safe to pass to components). Missing document -> defaults. */
export function toPageContent(p: IOfferPage | null): OfferPageContent {
  const d = DEFAULT_OFFER_PAGE;
  if (!p) return d;
  return {
    heroTitle: p.heroTitle || d.heroTitle,
    heroDescription: p.heroDescription,
    heroImage: p.heroImage || d.heroImage,
    cardsHeading: p.cardsHeading || d.cardsHeading,
    eyebrow: p.eyebrow,
    titleStart: p.titleStart,
    titleAccent: p.titleAccent,
    titleEnd: p.titleEnd,
    lead: p.lead,
    image: p.image || d.image,
    imageAlt: p.imageAlt || d.imageAlt,
    features: p.features.map((f) => ({ title: f.title, description: f.description, icon: f.icon })),
  };
}

/** Data for the public page. Never throws, so a database problem still leaves a working page. */
export async function getOffersPage(): Promise<{ content: OfferPageContent; offers: OfferDTO[] }> {
  try {
    await connectDB();
    const [page, offers] = await Promise.all([
      OfferPage.findOne({ key: 'offers' }),
      Offer.find({ isActive: true }).sort({ order: 1, createdAt: 1 }),
    ]);
    return { content: toPageContent(page), offers: offers.map(toOfferDTO) };
  } catch (e) {
    console.error('[offers] could not load', e);
    return { content: DEFAULT_OFFER_PAGE, offers: [] };
  }
}

/* ---------------------------- validation --------------------------- */

/** Only relative links, #anchors and http(s)/tel/mailto - blocks javascript: and friends. */
const isSafeHref = (v: string) => /^(\/(?!\/)|#|https?:\/\/|tel:|mailto:)/i.test(v);

export function parseOffer(body: Record<string, unknown>) {
  const name = str(body.name, 80);
  if (name.length < 2) return { error: 'Offer name is required' } as const;

  const rawPrice = body.price === '' || body.price == null ? null : Number(body.price);
  if (rawPrice !== null && (!Number.isFinite(rawPrice) || rawPrice < 0)) return { error: 'Price must be 0 or more' } as const;

  const ctaHref = str(body.ctaHref, 300) || '/contact';
  if (!isSafeHref(ctaHref)) return { error: 'Button link must start with /, #, http(s)://, tel: or mailto:' } as const;

  const order = Number(body.order);

  return {
    data: {
      name,
      badge: str(body.badge, 30),
      speed: str(body.speed, 40),
      price: rawPrice,
      billingNote: str(body.billingNote, 40),
      description: str(body.description, 300),
      highlights: (Array.isArray(body.highlights) ? body.highlights : [])
        .map((h) => str(h, 80))
        .filter(Boolean)
        .slice(0, 10),
      ctaLabel: str(body.ctaLabel, 30) || 'Get Offer',
      ctaHref,
      isFeatured: body.isFeatured === true,
      isActive: body.isActive !== false,
      order: Number.isFinite(order) ? order : 0,
    },
  } as const;
}

/** Text fields and features of the page (images are handled by the route). */
export function parsePageForm(form: FormData) {
  const get = (key: string, max: number) => str(form.get(key), max);

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get('features') ?? '[]'));
  } catch {
    return { error: 'Invalid features' } as const;
  }
  if (!Array.isArray(raw)) return { error: 'Invalid features' } as const;

  const features: OfferFeature[] = raw.slice(0, 6).map((f) => ({
    title: str(f?.title, 60),
    description: str(f?.description, 240),
    icon: OFFER_ICONS.includes(f?.icon) ? f.icon : 'router',
  }));
  if (features.some((f) => !f.title)) return { error: 'Every feature needs a title' } as const;

  const heroTitle = get('heroTitle', 80);
  if (!heroTitle) return { error: 'Banner title is required' } as const;

  return {
    data: {
      heroTitle,
      heroDescription: get('heroDescription', 240),
      cardsHeading: get('cardsHeading', 80),
      eyebrow: get('eyebrow', 60),
      titleStart: get('titleStart', 60),
      titleAccent: get('titleAccent', 30),
      titleEnd: get('titleEnd', 60),
      lead: get('lead', 500),
      imageAlt: get('imageAlt', 160),
      features,
    },
  } as const;
}
